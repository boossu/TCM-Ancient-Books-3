import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 第 3 仓（中醫笈成等去重新增），base 固定为 /TCM-Ancient-Books-3。
export default defineConfig({
  site: 'https://boossu.github.io',
  base: '/TCM-Ancient-Books-3',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
