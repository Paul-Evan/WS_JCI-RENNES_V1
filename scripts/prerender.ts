import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { routeMeta, staticPaths } from '../src/config/routes';
import { createContentRepository, validateContent } from '../src/content/repository';
const repository = createContentRepository(false);
const errors = validateContent(repository.data);
if (errors.length) throw new Error(errors.join('\n'));
const dynamicMeta: Record<string, { title: string; description: string }> = {};
for (const [kind, base] of [
  ['actions', 'actions'],
  ['articles', 'actualites'],
  ['events', 'evenements'],
  ['members', 'bureau'],
] as const) {
  for (const item of repository.data[kind])
    dynamicMeta[`/${base}/${item.slug}`] = { title: item.title, description: item.summary };
}
const paths = [...staticPaths, ...Object.keys(dynamicMeta)];
const { render } = (await import(pathToFileURL(resolve('tmp/ssr/entry-server.js')).href)) as {
  render: (path: string) => Promise<string>;
};
const template = await readFile('dist/index.html', 'utf8');
const escape = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;
for (const path of [...paths, '/404']) {
  const meta = routeMeta[path] ||
    dynamicMeta[path] || {
      title: 'Page introuvable',
      description: 'Cette page n’existe pas ou son contenu n’a pas encore été publié.',
    };
  const body = await render(path);
  if (body.includes('<script') || body.includes('id="S:'))
    throw new Error(`Flux de prérendu incomplet : ${path}`);
  let html = template
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)} — JCE Rennes</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(meta.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(meta.title)} — JCE Rennes`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(meta.description)}`);
  if (siteUrl && path !== '/404')
    html = html.replace(
      '</head>',
      `<link rel="canonical" href="${escape(siteUrl + path)}"/><meta property="og:url" content="${escape(siteUrl + path)}"/></head>`,
    );
  const dir = path === '/' || path === '/404' ? 'dist' : `dist${path}`;
  await mkdir(dir, { recursive: true });
  await writeFile(path === '/404' ? 'dist/404.html' : `${dir}/index.html`, html);
}
await writeFile('dist/route-manifest.json', JSON.stringify(paths));
await writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${siteUrl ? paths.map((p) => `<url><loc>${escape(siteUrl + p)}</loc></url>`).join('') : ''}</urlset>`,
);
console.log(
  `Prérendu HTML : ${paths.length} pages + 404. Domaine ${siteUrl ? 'configuré' : 'absent : sitemap sans URL'}. Toujours noindex.`,
);
