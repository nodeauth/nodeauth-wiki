import { defineConfig } from 'vitepress'
import { generateLlmsFiles } from './llms'

// 简体中文配置 (路径前置 /cn/)
const zhThemeConfig = {
    logo: { src: '/logo.svg', alt: 'NodeAuth Logo' },
    siteTitle: 'NodeAuth Wiki',
    nav: [
        { text: '🏠 首页', link: '/cn/' },
        { text: '🚀 认识 NodeAuth', link: '/cn/features/' },
        { text: '📱 移动客户端', link: '/cn/app/' },
        { text: '🧩 浏览器插件', link: '/cn/extension/' },
        { text: '🛠️ 自建服务端', link: '/cn/deploy/' }
    ],

    sidebar: [
        {
            text: '🚀 认识 NodeAuth',
            items: [
                { text: '产品总览与各端下载', link: '/cn/features/' },
                { text: 'Pro 授权与设备管理', link: '/cn/guide/license' },
                { text: '常见使用场景指南', link: '/cn/features/scenarios' }
            ]
        },
        {
            text: '📱 移动客户端 (App)',
            items: [
                { text: '安装与下载渠道', link: '/cn/app/' },
                { text: '三种同步模式怎么选', link: '/cn/app/sync-modes' },
                { text: '账号管理与多协议支持', link: '/cn/app/vault' },
                { text: '云盘同步与定时备份', link: '/cn/app/sync-backup' },
                { text: 'iOS 系统级自动填充', link: '/cn/app/autofill' },
                { text: '安全锁与隐私防护', link: '/cn/app/security' },
                { text: '实用工具与常见问题', link: '/cn/app/tools' }
            ]
        },
        {
            text: '🧩 浏览器插件',
            items: [
                { text: '安装、激活与使用指南', link: '/cn/extension/' },
                { text: '权限说明与隐私政策', link: '/cn/extension/privacy' }
            ]
        },
        {
            text: '🛠️ 自建服务端 (BYOS)',
            items: [
                { text: '部署方案总览', link: '/cn/deploy/' },
                { text: 'Cloudflare Worker 部署', link: '/cn/deploy/cf-worker' },
                { text: 'Docker 私有化部署', link: '/cn/deploy/docker' },
                { text: 'GitHub Action 自动化部署', link: '/cn/deploy/github-action' },
                { text: '环境变量全量配置指南', link: '/cn/deploy/env' },
                { text: '初始化、多端配对与自检', link: '/cn/deploy/setup' },
                { text: '更新与维护指南', link: '/cn/deploy/update' },
                { text: 'BYOS 专属功能与设置', link: '/cn/deploy/features' }
            ]
        },
        {
            text: '📥 数据迁移与备份恢复',
            items: [
                { text: '全平台数据导入 (App/BYOS)', link: '/cn/data/import' },
                { text: '数据手动导出 (App/BYOS)', link: '/cn/data/export' },
                { text: '云端自动备份与还原', link: '/cn/data/backup' },
                { text: '应急恢复与防丢指南', link: '/cn/recovery/' }
            ]
        },
        {
            text: '🧰 安全原理与实用工具',
            items: [
                { text: '为什么云端看不到你的密钥', link: '/cn/misc/zero-knowledge' },
                { text: '离线功能边界说明', link: '/cn/misc/offline-limits' },
                { text: '2FA 工具箱与对比参考', link: '/cn/tools/ranking' },
                { text: '联系我们与开源仓库', link: '/cn/misc/contacts' }
            ]
        }
    ],

    outline: { label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '最后更新于' },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',

    socialLinks: [
        { icon: 'github', link: 'https://github.com/nextmatrixllc/nodeauth' }
    ]
}

// 英文配置 (主语言，根路径 /)
const enThemeConfig = {
    logo: { src: '/logo.svg', alt: 'NodeAuth Logo' },
    siteTitle: 'NodeAuth Wiki',
    nav: [
        { text: '🏠 Home', link: '/' },
        { text: '🚀 Overview', link: '/features/' },
        { text: '📱 Mobile App', link: '/app/' },
        { text: '🧩 Extension', link: '/extension/' },
        { text: '🛠️ Self-Host (BYOS)', link: '/deploy/' }
    ],
    sidebar: [
        {
            text: '🚀 Overview & License',
            items: [
                { text: 'Product Overview & Downloads', link: '/features/' },
                { text: 'Pro License & Device Management', link: '/guide/license' },
                { text: 'Recommended Scenarios', link: '/features/scenarios' }
            ]
        },
        {
            text: '📱 Mobile App',
            items: [
                { text: 'Installation & Channels', link: '/app/' },
                { text: 'Three Sync Modes', link: '/app/sync-modes' },
                { text: 'Accounts & Protocols', link: '/app/vault' },
                { text: 'Cloud Sync & Backups', link: '/app/sync-backup' },
                { text: 'iOS System Autofill', link: '/app/autofill' },
                { text: 'Security Lock & Privacy', link: '/app/security' },
                { text: 'Utilities & FAQ', link: '/app/tools' }
            ]
        },
        {
            text: '🧩 Browser Extension',
            items: [
                { text: 'Install, Activate & Usage', link: '/extension/' },
                { text: 'Permissions & Privacy Policy', link: '/extension/privacy' }
            ]
        },
        {
            text: '🛠️ Self-Hosted Server (BYOS)',
            items: [
                { text: 'Deployment Overview', link: '/deploy/' },
                { text: 'Cloudflare Worker', link: '/deploy/cf-worker' },
                { text: 'Docker On-Premise', link: '/deploy/docker' },
                { text: 'GitHub Action', link: '/deploy/github-action' },
                { text: 'Environment Variables', link: '/deploy/env' },
                { text: 'Initial Setup & Pairing', link: '/deploy/setup' },
                { text: 'Update Guide', link: '/deploy/update' },
                { text: 'BYOS Features & Settings', link: '/deploy/features' }
            ]
        },
        {
            text: '📥 Migration, Backup & Recovery',
            items: [
                { text: 'Universal Import (App/BYOS)', link: '/data/import' },
                { text: 'Manual Export (App/BYOS)', link: '/data/export' },
                { text: 'Cloud Backup & Restore', link: '/data/backup' },
                { text: 'Disaster Recovery', link: '/recovery/' }
            ]
        },
        {
            text: '🧰 Security & Tools',
            items: [
                { text: 'Why Cloud Drives Cannot Read Keys', link: '/misc/zero-knowledge' },
                { text: 'Offline Mode Limits', link: '/misc/offline-limits' },
                { text: '2FA Toolbox & App Comparison', link: '/tools/ranking' },
                { text: 'Contact & Repositories', link: '/misc/contacts' }
            ]
        }
    ],
    outline: { label: 'On this page' },
    docFooter: { prev: 'Previous page', next: 'Next page' },
    lastUpdated: { text: 'Last updated' },
    darkModeSwitchLabel: 'Appearance',
    lightModeSwitchTitle: 'Switch to light theme',
    darkModeSwitchTitle: 'Switch to dark theme',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Return to top',

    socialLinks: [
        { icon: 'github', link: 'https://github.com/nextmatrixllc/nodeauth' }
    ]
}

export default defineConfig({
    title: "NodeAuth Wiki",
    description: "NodeAuth is a private, cross-platform two-factor authentication (2FA) authenticator across Mobile App, Browser Extension, and Self-Hosted Server.",
    vite: {
        build: {
            target: 'es2022'
        },
        esbuild: {
            target: 'es2022'
        },
        optimizeDeps: {
            esbuildOptions: {
                target: 'es2022'
            }
        }
    },
    rewrites: {
        'en/(.*)': '(.*)'
    },
    lastUpdated: true,
    cleanUrls: true,
    sitemap: {
        hostname: 'https://wiki.nodeauth.io',
        transformItems: (items) => {
            // 移除 VitePress 自动生成的多语言 xhtml:link 节点
            // 避免与 transformHead 钩子中更完善的 Hreflang 声明（包含 x-default）发生冲突和冗余
            return items.map(item => {
                delete item.links;
                return item;
            });
        }
    },
    buildEnd(siteConfig) {
        generateLlmsFiles(siteConfig, 'https://wiki.nodeauth.io')
    },
    head: [
        ['link', { rel: 'icon', href: '/favicon.svg' }],
        ['style', {}, `:root { --vp-c-brand-1: #3451B2; --vp-c-brand-2: #254099; --vp-c-brand-3: #3b82f6; --vp-c-brand-next: #3451B2; } .VPDoc .content { padding-bottom: 0 !important; }`]
    ],
    themeConfig: {
        search: {
            provider: 'local',
            options: {
                locales: {
                    root: {
                        translations: {
                            button: { buttonText: 'Search Docs', buttonAriaLabel: 'Search Docs' },
                            modal: {
                                noResultsText: 'No results for',
                                resetButtonTitle: 'Reset search',
                                footer: { selectText: 'to select', navigateText: 'to navigate', closeText: 'to close' }
                            }
                        }
                    },
                    cn: {
                        translations: {
                            button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
                            modal: {
                                noResultsText: '无法找到相关结果',
                                resetButtonTitle: '清除查询条件',
                                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
                            }
                        }
                    }
                }
            }
        }
    },
    locales: {
        root: {
            label: 'English',
            lang: 'en',
            title: 'NodeAuth Official Docs',
            titleTemplate: ':title | NodeAuth 2FA Authenticator',
            themeConfig: enThemeConfig
        },
        cn: {
            label: '简体中文',
            lang: 'zh-CN',
            link: '/cn/',
            title: 'NodeAuth 官方文档',
            titleTemplate: ':title | NodeAuth 2FA 身份验证器',
            themeConfig: zhThemeConfig
        }
    },

    async transformPageData(pageData) {
        if (pageData.frontmatter.description) return

        const fs = await import('node:fs')
        const path = await import('node:path')

        try {
            const docPath = path.resolve(process.cwd(), 'docs', pageData.relativePath)
            const content = fs.readFileSync(docPath, 'utf-8')

            const mainContent = content.replace(/^---[\s\S]+?---\n*/, '')

            const plainText = mainContent
                .replace(/<style[\s\S]*?<\/style>/gi, '') // 移除样式块
                .replace(/<script[\s\S]*?<\/script>/gi, '') // 移除脚本块
                .replace(/```[\s\S]*?```/g, '') // 移除代码块
                .replace(/<[^>]*>/g, '') // 移除剩余 HTML 标签
                .replace(/^\|.*\|$/gm, '') // 移除表格行
                .replace(/^#+\s+.*/gm, '') // 移除标题
                .replace(/!\[.*?\]\(.*?\)/g, '') // 移除图片
                .replace(/\[(.*?)\]\(.*?\)/g, '$1') // 移除链接文字
                .replace(/[\\`*_~#]/g, '') // 移除格式符号
                .replace(/\s+/g, ' ') // 合并空格
                .trim()

            const desc = plainText.slice(0, 150) + (plainText.length > 150 ? '...' : '')
            if (desc && desc.length > 20) {
                pageData.description = desc
            }
        } catch (e) {
            // 失败时自动使用顶层的默认 description
        }
    },

    async transformHead({ pageData }) {
        const { relativePath } = pageData
        const head: any[] = []
        const hostname = 'https://wiki.nodeauth.io'

        const cleanPath = relativePath.replace(/\.md$/, '').replace(/index$/, '')

        let enPath: string, zhPath: string, canonicalPath: string;

        if (relativePath.startsWith('en/')) {
            // 英文文档：已经被 rewrite 为根路径
            enPath = cleanPath.slice(3); // 去掉 'en/'
            zhPath = enPath ? `cn/${enPath}` : 'cn/';
            canonicalPath = enPath;
        } else if (relativePath.startsWith('cn/')) {
            // 中文文档：路径为 cn/xxx
            zhPath = cleanPath;
            const purePath = cleanPath.slice(3); // 去掉 'cn/'
            enPath = purePath;
            canonicalPath = zhPath;
        } else {
            enPath = cleanPath;
            zhPath = cleanPath ? `cn/${cleanPath}` : 'cn/';
            canonicalPath = cleanPath;
        }

        // 添加 Canonical 标签
        head.push(['link', { rel: 'canonical', href: `${hostname}/${canonicalPath}` }])

        // 添加 Hreflang 标签
        head.push(['link', { rel: 'alternate', hreflang: 'en', href: `${hostname}/${enPath}` }])
        head.push(['link', { rel: 'alternate', hreflang: 'zh-CN', href: `${hostname}/${zhPath}` }])
        // x-default 统一指向英文根路径
        head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: `${hostname}/${enPath}` }])

        // 添加 Open Graph 和 Twitter Cards (社交媒体分享优化)
        const isZh = relativePath.startsWith('cn/')
        const isHome = canonicalPath === '' || canonicalPath === 'cn/'
        const pageUrl = `${hostname}/${canonicalPath}`
        const stripEmoji = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim()
        const siteName = 'NodeAuth Wiki'
        const cleanPageTitle = stripEmoji(pageData.title || '') || (isZh ? 'NodeAuth 官方文档' : 'NodeAuth Official Docs')
        const resolvedDesc = pageData.description || (isZh
            ? 'NodeAuth 是跨平台二步验证（2FA）身份验证器，涵盖手机客户端、浏览器插件与自建服务端。'
            : 'NodeAuth is a private, cross-platform 2FA authenticator across Mobile App, Browser Extension, and Self-Hosted Server.')

        head.push(['meta', { property: 'og:url', content: pageUrl }])
        head.push(['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }])
        head.push(['meta', { property: 'og:locale', content: isZh ? 'zh_CN' : 'en_US' }])
        head.push(['meta', { property: 'og:title', content: cleanPageTitle }])
        head.push(['meta', { property: 'og:description', content: resolvedDesc }])
        head.push(['meta', { property: 'og:site_name', content: siteName }])
        head.push(['meta', { property: 'og:image', content: `${hostname}/og-cover.png` }])
        head.push(['meta', { property: 'og:image:width', content: '1200' }])
        head.push(['meta', { property: 'og:image:height', content: '630' }])
        head.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }])
        head.push(['meta', { name: 'twitter:title', content: cleanPageTitle }])
        head.push(['meta', { name: 'twitter:description', content: resolvedDesc }])
        head.push(['meta', { name: 'twitter:image', content: `${hostname}/og-cover.png` }])

        // 添加 Schema.org JSON-LD 结构化数据（对照 Google Search Central 与 GEO 实体规范）
        const orgPublisher = {
            '@type': 'Organization',
            '@id': 'https://nextmatrix.app/#organization',
            name: 'NextMatrix LLC',
            url: 'https://nextmatrix.app/',
            sameAs: ['https://github.com/nextmatrixllc']
        }
        const websiteId = isZh ? `${hostname}/cn/#website` : `${hostname}/#website`

        const sectionMap: Record<string, { zh: string; en: string; path: string }> = {
            features: { zh: '认识 NodeAuth', en: 'Overview & License', path: '/features/' },
            guide: { zh: '认识 NodeAuth', en: 'Overview & License', path: '/features/' },
            app: { zh: '移动客户端', en: 'Mobile App', path: '/app/' },
            extension: { zh: '浏览器插件', en: 'Browser Extension', path: '/extension/' },
            deploy: { zh: '自建服务端', en: 'Self-Hosted Server', path: '/deploy/' },
            data: { zh: '数据迁移与备份', en: 'Migration & Backup', path: '/data/import' },
            recovery: { zh: '数据迁移与备份', en: 'Migration & Backup', path: '/data/import' },
            misc: { zh: '安全原理与工具', en: 'Security & Tools', path: '/misc/zero-knowledge' },
            tools: { zh: '安全原理与工具', en: 'Security & Tools', path: '/misc/zero-knowledge' }
        }

        let jsonLd: Record<string, any>

        if (isHome) {
            const softwareApp = {
                '@type': 'SoftwareApplication',
                '@id': 'https://nodeauth.io/#software',
                name: 'NodeAuth',
                applicationCategory: 'SecurityApplication',
                operatingSystem: 'iOS, Android, Chrome, Safari, Edge, Firefox, Web',
                inLanguage: isZh ? 'zh-CN' : 'en',
                description: resolvedDesc,
                url: 'https://nodeauth.io/',
                image: `${hostname}/og-cover.png`,
                screenshot: `${hostname}/og-cover.png`,
                sameAs: [
                    'https://github.com/nextmatrixllc/nodeauth',
                    'https://github.com/nodeauth/nodeauth-byos',
                    'https://apps.apple.com/app/id6820337516',
                    'https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth',
                    'https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd',
                    'https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd',
                    'https://addons.mozilla.org/en-US/firefox/addon/nodeauth/'
                ],
                offers: {
                    '@type': 'Offer',
                    price: '0',
                    priceCurrency: 'USD'
                },
                publisher: orgPublisher
            }
            const graph: Record<string, any>[] = [
                {
                    '@type': 'WebSite',
                    '@id': websiteId,
                    name: isZh ? 'NodeAuth 官方文档' : siteName,
                    alternateName: ['NodeAuth', 'NodeAuth Docs', 'NodeAuth 2FA Docs'],
                    url: pageUrl,
                    inLanguage: isZh ? 'zh-CN' : 'en',
                    publisher: orgPublisher
                },
                softwareApp
            ]
            jsonLd = { '@context': 'https://schema.org', '@graph': graph }
        } else {
            const topSegment = enPath.split('/')[0]
            const section = sectionMap[topSegment]
            const homeUrl = isZh ? `${hostname}/cn/` : `${hostname}/`
            const homeName = isZh ? '首页' : 'Home'
            const breadcrumbItems: Record<string, any>[] = [
                { '@type': 'ListItem', position: 1, name: homeName, item: homeUrl }
            ]
            if (section) {
                const sectionUrl = `${hostname}${isZh ? '/cn' : ''}${section.path}`
                if (sectionUrl !== pageUrl) {
                    breadcrumbItems.push({
                        '@type': 'ListItem',
                        position: 2,
                        name: isZh ? section.zh : section.en,
                        item: sectionUrl
                    })
                }
            }
            breadcrumbItems.push({
                '@type': 'ListItem',
                position: breadcrumbItems.length + 1,
                name: cleanPageTitle,
                item: pageUrl
            })

            const dateModified = pageData.lastUpdated
                ? new Date(pageData.lastUpdated).toISOString()
                : undefined
            const datePublished = pageData.frontmatter.date
                ? new Date(pageData.frontmatter.date).toISOString()
                : (dateModified || '2026-03-01T00:00:00.000Z')

            jsonLd = {
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'BreadcrumbList',
                        itemListElement: breadcrumbItems
                    },
                    {
                        '@type': 'TechArticle',
                        headline: cleanPageTitle,
                        description: resolvedDesc,
                        url: pageUrl,
                        image: `${hostname}/og-cover.png`,
                        inLanguage: isZh ? 'zh-CN' : 'en',
                        isPartOf: { '@id': websiteId },
                        about: { '@id': 'https://nodeauth.io/#software' },
                        datePublished,
                        ...(dateModified ? { dateModified } : {}),
                        author: orgPublisher,
                        publisher: orgPublisher
                    }
                ]
            }
        }
        head.push(['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)])

        return head
    }
})
