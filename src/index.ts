interface Env {
    ASSETS: {
        fetch: (request: Request) => Promise<Response>;
    };
}

const LEGACY_REDIRECTS: Record<string, string> = {
    '/extension/architecture': '/extension/',
    '/extension/usage': '/extension/',
    '/features/security': '/misc/zero-knowledge',
    '/features/experience': '/features/',
    '/vault': '/deploy/features',
    '/vault/': '/deploy/features',
    '/vault/efficiency': '/deploy/features',
    '/deploy/edgeone': '/deploy/',
    '/security/passkey': '/deploy/features',
    '/security/lock': '/deploy/features',
    '/security/offline-mode': '/deploy/features',
    '/security/ghost-mode': '/deploy/features',
    '/security/session': '/deploy/features',
    '/pwa': '/deploy/features',
    '/pwa/': '/deploy/features',
    '/settings/pwa': '/deploy/features',
    '/settings/appearance': '/deploy/features',
    '/tools': '/tools/ranking',
    '/tools/': '/tools/ranking',
    '/tools/utils': '/tools/ranking',
    '/misc/e2ee': '/misc/zero-knowledge',
};

const REDIRECT_STATUSES = new Set([301, 302, 307, 308]);

/**
 * 将历史 /en/ 前缀、.html/.md 后缀、/index 片段与遗留映射合并解析为最终规范路径，确保单跳 301。
 */
function resolveCanonicalCandidate(pathname: string): string {
    let stripped = pathname;
    if (stripped === '/en' || stripped.startsWith('/en/')) {
        stripped = stripped.replace(/^\/en(\/|$)/, '/') || '/';
    }

    const isCn = stripped === '/cn' || stripped.startsWith('/cn/');
    let subPath = isCn ? (stripped.replace(/^\/cn(?=\/|$)/, '') || '/') : stripped;

    subPath = subPath.replace(/\.(html|md)$/, '');
    if (subPath === '/index') {
        subPath = '/';
    } else if (subPath.endsWith('/index')) {
        subPath = subPath.slice(0, -5);
    }
    if (!subPath.startsWith('/')) {
        subPath = '/' + subPath;
    }

    const legacyTarget = LEGACY_REDIRECTS[subPath] ?? LEGACY_REDIRECTS[subPath.replace(/\/$/, '')];
    if (legacyTarget) {
        subPath = legacyTarget;
    }

    if (isCn) {
        return subPath === '/' ? '/cn/' : `/cn${subPath}`;
    }
    return subPath;
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const url = new URL(request.url);

        // 确保 xml 路径（如 sitemap.xml / sitemap-index.xml）隐式指向真实资产并附带正确 Content-Type
        if (url.pathname.endsWith('.xml')) {
            const targetPath = (url.pathname === '/sitemap-index.xml') ? '/sitemap.xml' : url.pathname;
            const targetUrl = new URL(targetPath, request.url);
            const xmlResp = await env.ASSETS.fetch(new Request(targetUrl, request));

            if (xmlResp.ok) {
                const xmlText = await xmlResp.text();
                return new Response(xmlText, {
                    status: 200,
                    headers: {
                        'Content-Type': 'application/xml; charset=utf-8',
                        'Cache-Control': 'public, max-age=3600'
                    }
                });
            }
        }

        const isPageLike =
            (request.method === 'GET' || request.method === 'HEAD') &&
            (!/\.[a-z0-9]+$/i.test(url.pathname) || /\.(html|md)$/i.test(url.pathname));

        if (!isPageLike) {
            return await env.ASSETS.fetch(request);
        }

        const candidatePath = resolveCanonicalCandidate(url.pathname);
        const targetUrl = new URL(candidatePath + url.search, url.origin);
        const assetRequest = candidatePath === url.pathname
            ? request
            : new Request(targetUrl.toString(), { method: request.method, headers: request.headers, redirect: 'manual' });

        const assetResp = await env.ASSETS.fetch(assetRequest);

        // 合并静态资产层的规范化跳转（通常为 307），统一输出单跳 301
        if (REDIRECT_STATUSES.has(assetResp.status)) {
            const loc = assetResp.headers.get('Location');
            if (loc) {
                const resolved = new URL(loc, url.origin);
                if (resolved.pathname !== url.pathname) {
                    return Response.redirect(new URL(resolved.pathname + url.search, url.origin).toString(), 301);
                }
            }
        }

        if (candidatePath !== url.pathname && assetResp.ok) {
            return Response.redirect(targetUrl.toString(), 301);
        }

        return assetResp;
    },
};
