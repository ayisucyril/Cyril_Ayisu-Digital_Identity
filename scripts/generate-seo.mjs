import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { loadEnv } from 'vite'

const content = JSON.parse(await readFile(new URL('../src/data/content.json', import.meta.url), 'utf8'))
const root = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', root), 'utf8')
const env = loadEnv('production', process.cwd(), 'VITE_')
const rawDomain = env.VITE_SITE_URL?.trim().replace(/\/$/, '')
let domain = ''
if (rawDomain) {
  const parsed = new URL(rawDomain)
  if (!['http:', 'https:'].includes(parsed.protocol) || parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error('VITE_SITE_URL must be an absolute site origin, such as https://example.com')
  }
  domain = parsed.origin
}
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const routes = [
  ...content.projects.map(p => ({ path: '/projects/' + p.slug, title: p.name, description: p.description })),
  ...content.articles.map(a => ({ path: '/insights/' + a.slug, title: a.title, description: a.summary })),
]
function pageHtml(route) {
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(route.title)} | Cyril Ayisu</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(route.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(route.title)} | Cyril Ayisu$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(route.description)}$2`)
  if (domain) html = html.replace('</head>', `<link rel="canonical" href="${domain}${route.path}" />\n<meta property="og:url" content="${domain}${route.path}" />\n</head>`)
    .replace('content="/images/profile.jpg"', `content="${domain}/images/profile.jpg"`)
  return html
}
for (const route of routes) {
  const directory = new URL(route.path.slice(1) + '/', root)
  await mkdir(directory, { recursive: true })
  await writeFile(new URL('index.html', directory), pageHtml(route))
}
await writeFile(new URL('404.html', root), pageHtml({ title: 'Page not found', description: 'The requested page could not be found.', path: '/404' }))
if (domain) {
  const home = template.replace('</head>', `<link rel="canonical" href="${domain}/" />\n<meta property="og:url" content="${domain}/" />\n</head>`)
    .replace('content="/images/profile.jpg"', `content="${domain}/images/profile.jpg"`)
  await writeFile(new URL('index.html', root), home)
  const urls = ['/', ...routes.map(r => r.path)].map(path => `  <url><loc>${escape(domain + path)}</loc></url>`).join('\n')
  await writeFile(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  await writeFile(new URL('robots.txt', root), `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`)
} else {
  await writeFile(new URL('robots.txt', root), 'User-agent: *\nAllow: /\n')
}
