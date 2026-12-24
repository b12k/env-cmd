import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/',
  description: 'Executes a command using the environment variables in an env file',
  root: 'docs',
  siteOrigin: 'https://env-cmd.b12k.com',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/env-cmd', icon: 'github', mode: 'link' }] },
  title: 'env-cmd',
});
