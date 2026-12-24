import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/env-cmd/',
  description: 'Executes a command using the environment variables in an env file',
  root: 'docs',
  siteOrigin: 'https://b12k.github.io',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/env-cmd', icon: 'github', mode: 'link' }] },
  title: 'env-cmd',
});
