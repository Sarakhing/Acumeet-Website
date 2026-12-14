import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const SITE = 'https://acumeet.ai';
/** Utility pages search engines don't need. */
const SKIP = new Set(['/get-started/sign-up']);

const strings = (node) =>
  typeof node === 'string' ? [node] : Object.values(node ?? {}).flatMap(strings);

/**
 * Writes sitemap.xml after a build: every page in src/constants/routes.js plus the Help Center
 * collections and articles, so it always matches the site. Blog posts aren't listed (they live in
 * WordPress and can change between builds); search engines find them through the blog page.
 */
export default function sitemap({ alias }) {
  let outDir;
  return {
    name: 'sitemap',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const server = await createServer({
        configFile: false,
        logLevel: 'error',
        resolve: { alias },
        server: { middlewareMode: true, watch: null, ws: false },
        optimizeDeps: { noDiscovery: true },
      });
      try {
        const { ROUTES } = await server.ssrLoadModule('/src/constants/routes.js');
        const help = await server.ssrLoadModule('/src/modules/15-support/help-center/data.js');
        const pages = new Set(
          [
            ...strings(ROUTES),
            ...help.COLLECTIONS.map((c) => help.collectionPath(c.slug)),
            ...help.ARTICLES.map(help.articlePath),
          ].filter((p) => p.startsWith('/') && !/[:#?]/.test(p) && !SKIP.has(p)),
        );
        const urls = [...pages]
          .sort()
          .map((p) => `  <url><loc>${SITE}${p}</loc></url>`)
          .join('\n');
        await writeFile(
          path.join(outDir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        );
      } finally {
        await server.close();
      }
    },
  };
}
