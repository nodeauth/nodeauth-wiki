import fs from 'node:fs'
import path from 'node:path'
import type { SiteConfig } from 'vitepress'

interface DocEntry {
    url: string
    title: string
    description: string
    body: string
}

function parseMarkdownEntry(raw: string, fallbackTitle: string): Omit<DocEntry, 'url'> {
    let frontmatter = ''
    let body = raw

    const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n*/)
    if (fmMatch) {
        frontmatter = fmMatch[1]
        body = raw.slice(fmMatch[0].length)
    }

    const extractFm = (key: string) => {
        const m = frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))
        return m ? m[1].trim().replace(/^["']|["']$/g, '') : ''
    }

    const h1Match = body.match(/^#\s+(.+)$/m)
    const rawTitle = extractFm('title') || (h1Match ? h1Match[1].trim() : '') || fallbackTitle
    const title = rawTitle
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
        .replace(/\s+/g, ' ')
        .trim()
    const description = extractFm('description')

    // 去除首页内联 <style> 标签，保留纯 Markdown 正文供 LLM 阅读
    const cleanBody = body.replace(/<style[\s\S]*?<\/style>/gi, '').trim()

    return { title: title || fallbackTitle, description, body: cleanBody }
}

function pageToUrl(hostname: string, page: string): string {
    const clean = page.replace(/^en\//, '').replace(/\.md$/, '').replace(/(^|\/)index$/, '$1')
    return clean ? `${hostname}/${clean}` : `${hostname}/`
}

function formatSectionList(items: DocEntry[]): string[] {
    return items.map((doc) =>
        doc.description
            ? `- [${doc.title}](${doc.url}): ${doc.description}`
            : `- [${doc.title}](${doc.url})`
    )
}

function formatFullCorpus(heading: string, docs: DocEntry[]): string {
    const chunks = docs.map((doc) => {
        const header = `## ${doc.title}\nSource: ${doc.url}`
        return `${header}\n\n${doc.body}`
    })
    return `# ${heading}\n\n${chunks.join('\n\n---\n\n')}\n`
}

export function generateLlmsFiles(siteConfig: SiteConfig, hostname: string) {
    const enDocs: DocEntry[] = []
    const cnDocs: DocEntry[] = []

    const sortedPages = [...siteConfig.pages].sort()
    for (const page of sortedPages) {
        const srcRel = siteConfig.rewrites.inv[page] || page
        const srcPath = path.resolve(siteConfig.srcDir, srcRel)
        if (!fs.existsSync(srcPath)) continue

        const raw = fs.readFileSync(srcPath, 'utf-8')
        const url = pageToUrl(hostname, page)
        const parsed = parseMarkdownEntry(raw, url)
        const entry: DocEntry = { url, ...parsed }

        if (page.startsWith('cn/')) {
            cnDocs.push(entry)
        } else {
            enDocs.push(entry)
        }
    }

    const llmsTxt = [
        '# NodeAuth Official Documentation (Wiki)',
        '',
        '> Official bilingual documentation for NodeAuth (https://nodeauth.io) by NextMatrix LLC (https://nextmatrix.app) — a cross-platform 2FA/TOTP authenticator across Mobile App, Browser Extension, and Self-Hosted BYOS Server.',
        '',
        `- English Docs Root: ${hostname}/`,
        `- Chinese Docs Root: ${hostname}/cn/`,
        `- Full English Corpus: ${hostname}/llms-full.txt`,
        `- Full Chinese Corpus: ${hostname}/cn/llms-full.txt`,
        `- Product Website: https://nodeauth.io/`,
        `- Interactive Demo: https://demo.nodeauth.io/`,
        `- License Portal: https://license.nextmatrix.app/`,
        '',
        '## English Documentation',
        '',
        ...formatSectionList(enDocs),
        '',
        '## 简体中文文档 (Chinese Documentation)',
        '',
        ...formatSectionList(cnDocs),
        ''
    ].join('\n')

    fs.writeFileSync(path.resolve(siteConfig.outDir, 'llms.txt'), llmsTxt, 'utf-8')
    fs.writeFileSync(
        path.resolve(siteConfig.outDir, 'llms-full.txt'),
        formatFullCorpus('NodeAuth Official Documentation (English Full Text)', enDocs),
        'utf-8'
    )

    const cnOutDir = path.resolve(siteConfig.outDir, 'cn')
    fs.mkdirSync(cnOutDir, { recursive: true })
    fs.writeFileSync(
        path.resolve(cnOutDir, 'llms-full.txt'),
        formatFullCorpus('NodeAuth 官方文档（简体中文全量文本）', cnDocs),
        'utf-8'
    )
}
