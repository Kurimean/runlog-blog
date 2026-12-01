// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// 绑定自定义域名 arale.org 后，将 site 改为 'https://arale.org' 并删除 base 一行即可
export default defineConfig({
  site: 'https://kurimean.github.io',
  base: '/runlog-blog',
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
