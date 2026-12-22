// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'EVO Docs',
  tagline: 'EVO 战绩记录器 × EVO CUP 社区 · 文档中心',
  // favicon 不用 config 键（会被 i18n 加 locale 前缀，dev 下 /zh-Hans/img/ 落到
  // SPA fallback 返回 HTML），全部由下方 headTags 的绝对路径接管

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  onBrokenLinks: 'throw',

  // Internationalization: 简体中文默认（根路径 /），English 挂 /en/ 前缀
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': {
        label: '简体中文',
        htmlLang: 'zh-CN',
      },
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        // Blog removed: no blog/ directory, no /blog routes
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'EVO DOCS',
        logo: {
          alt: 'EVO Logo',
          src: '/img/evo-logo.png',
        },
        items: [
          {to: '/docs/evo/overview', label: 'EVO 程序', position: 'left'},
          {to: '/docs/evo-cup/overview', label: 'EVO CUP 社区', position: 'left'},
          {
            type: 'localeDropdown',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '文档',
            items: [
              {label: 'EVO 战绩记录器', to: '/docs/evo/overview'},
              {label: 'EVO CUP 社区', to: '/docs/evo-cup/overview'},
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} EVO · Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),

  // 钉死 favicon：绝对路径 + version 破缓存，覆盖 i18n 的 locale 前缀行为，
  // 所有页面（含 /zh-Hans/）统一用 /img/ 下的 EVO 图标，不再回退浏览器缓存的默认恐龙
  headTags: [
    { tagName: "link", attributes: { rel: "icon", type: "image/png", href: "/img/evo-logo.png?v=2" } },
    { tagName: "link", attributes: { rel: "shortcut icon", href: "/favicon.ico?v=2" } },
    { tagName: "link", attributes: { rel: "apple-touch-icon", href: "/img/evo-logo.png?v=2" } },
  ],
};

export default config;
