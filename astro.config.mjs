import { resolve } from 'node:path';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { cpSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { locales, repo } from './src/site.mjs';

const edition = process.env.PUBLIC_EDITION || 'global';
if (!['global', 'chinese'].includes(edition)) throw new Error('Unknown website edition');
const chinese = edition === 'chinese';
const content = JSON.parse(readFileSync('./src/editions/' + edition + '/pages.json', 'utf8'));
const publicDir = chinese ? '.astro/public-cn' : '.astro/public';
rmSync(publicDir, { recursive: true, force: true });
mkdirSync(publicDir, { recursive: true });
if (chinese) {
  const icons = 'node_modules/bootstrap-icons/';
  for (const file of ['font/bootstrap-icons.min.css', 'font/fonts', 'LICENSE']) {
    cpSync(icons + file, publicDir + '/shared/icons/' + file, { recursive: true });
  }
  const font = 'node_modules/@fontsource-variable/inter/';
  cpSync(font + 'files/inter-latin-wght-normal.woff2', publicDir + '/shared/inter.woff2');
  cpSync(font + 'LICENSE', publicDir + '/shared/inter-license.txt');
}

// Serve the existing screenshots and shared design tokens.
for (const entry of ['assets', 'shared']) {
  cpSync(entry, publicDir + '/' + entry, { recursive: true });
}

const group = (label, hans, hant, items) => ({
  label, translations: { 'zh-CN': hans, 'zh-TW': hant },
  items: items.map(path => 'docs/' + path),
});

// Use the matching language for static downloads. The self-hosted edition uses Razor.
function localizeLinks(node, url) {
  if (node.type === 'link' && [repo + '/releases', repo + '/releases/latest'].includes(node.url)) {
    node.url = url;
  }
  node.children?.forEach(child => localizeLinks(child, url));
}

// Keep shared heading links stable when visitors change languages.
function headingAnchors() {
  return (tree, file) => {
    const locale = file.path?.replaceAll('\\', '/').match(/\/(en|zh-hans|zh-hant)\/docs\//)?.[1];
    localizeLinks(tree, content.localizedDownloads && locale && locale !== content.defaultLanguage ? '/' + locale + '/downloads/' : content.releasePage);
    for (const node of tree.children) {
      if (node.type !== 'heading') continue;
      const text = node.children.at(-1);
      const match = text?.value?.match(/ \{#([\w-]+)\}$/);
      if (!match) continue;
      text.value = text.value.slice(0, match.index);
      node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id: match[1] } };
    }
  };
}

export default defineConfig({
  markdown: { processor: unified({ remarkPlugins: [headingAnchors] }) },
  site: chinese ? (process.env.CHINESE_SITE || 'http://127.0.0.1:5288') : 'https://lenovolegiontoolkit-team.github.io',
  outDir: chinese ? './dist/chinese' : './dist/global',
  redirects: { ['/' + content.defaultLanguage + '/']: '/' },
  publicDir,
  vite: { resolve: { alias: { '@edition': resolve('./src/editions', edition) } } },
  integrations: [
    starlight({
      title: 'Lenovo Legion Toolkit',
      logo: { src: './assets/logo.png' },
      components: {
        SiteTitle: './src/SiteTitle.astro',
        Header: './src/DocsHeader.astro',
        Sidebar: './src/DocsSidebar.astro',
      },
      favicon: '/assets/logo.png',
      defaultLocale: content.defaultLanguage,
      locales,
      head: [{ tag: 'link', attrs: { rel: 'stylesheet', href: '/shared/tokens.css' } }, {
        tag: 'script',
        content: `try {
          if (localStorage.getItem('starlight-theme') === null) localStorage.setItem('starlight-theme', 'dark');
        } catch {}`,
      }],
      social: chinese ? [] : [{ icon: 'github', label: 'GitHub', href: repo }],
      customCss: ['./src/styles/docs.css'],
      sidebar: [
        'docs',
        group('Getting started', '快速入门', '快速入門', ['setup', 'compatibility']),
        group('Features', '功能指南', '功能指南', [
          'power', 'battery', 'graphics', 'lighting', 'monitoring', 'actions', 'macros', 'updates', 'cli'
        ]),
        group('Help', '帮助与支持', '說明與支援', ['faq', 'troubleshooting', 'logs']),
      ],
    }),
  ],
});
