import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = (process.env.PUBLIC_SITE_URL || 'https://jsontosrt.com').replace(/\/$/, '');

export default defineConfig({
	site: siteUrl,
	output: 'static',
	trailingSlash: 'always',
	integrations: [
		sitemap({
			filter: (page) => !page.endsWith('/404/'),
			serialize(item) {
				item.lastmod = '2026-12-29T00:00:00.000Z';
				return item;
			},
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	build: {
		format: 'directory',
	},
});
