// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Draft case studies with a page of their own keep it in their gitignored folder as
 * src/content/projects/draft-<name>/page.astro. It is only added as a route under `astro dev`,
 * so production builds never contain the page or the media it imports.
 */
/** @returns {import('astro').AstroIntegration} */
function draftPages() {
  return {
    name: 'draft-pages',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command !== 'dev') return;
        const projects = new URL('./src/content/projects/', import.meta.url);
        for (const name of readdirSync(projects)) {
          const page = new URL(`${name}/page.astro`, projects);
          if (name.startsWith('draft-') && existsSync(page)) {
            injectRoute({ pattern: `/work/${name}`, entrypoint: fileURLToPath(page) });
          }
        }
      },
    },
  };
}

export default defineConfig({
  // TODO: replace with the final public domain once chosen (brief §14).
  // Canonical URLs, Open Graph URLs, the sitemap and robots.txt all derive from this.
  site: 'https://example.com',
  trailingSlash: 'always',
  integrations: [
    draftPages(),
    sitemap({
      // Stub pages are excluded until they have real content (Milestone 3).
      filter: (page) => !/\/resources\/$/.test(page),
    }),
  ],
});
