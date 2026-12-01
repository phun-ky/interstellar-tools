/* eslint-disable @typescript-eslint/no-explicit-any */
import container from 'markdown-it-container';
import { defineConfig } from 'vitepress';
import {
  groupIconMdPlugin,
  groupIconVitePlugin
} from 'vitepress-plugin-group-icons';

// import path from 'node:path';
import { fileURLToPath } from 'node:url';

import typedocSidebar from '../api/typedoc-sidebar.json';

import darkTheme from './shiki/accessible-aa-dark-shiki.json' with { type: 'json' };
import lightTheme from './shiki/accessible-aa-light-shiki.json' with { type: 'json' };

// const here = fileURLToPath(new URL('.', import.meta.url));
// const root = path.resolve(here, '../../..');

const SITE_URL = 'https://phun-ky.net/interstellar-tools/';
const SITE_NAME = 'Interstellar Tools';
const DEFAULT_IMAGE = 'images/interstellar-tools-brand-og.png';
const DEFAULT_IMAGE_ALT =
  'Interstellar Tools: engineering the next spacefaring stack';
/** The public URL of a page, from its source path (cleanUrls on). */
const pageUrl = (relativePath: string) =>
  SITE_URL +
  relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');

interface ApiSidebarItemInterface {
  text?: string;
  items?: ApiSidebarItemInterface[];
}

/**
 * An API sidebar item whose name may break between its words: before each
 * capital that follows a lower-case letter or digit, so a name too long for
 * the sidebar, such as `specificAngularMomentumFromElements`, wraps at
 * `From`, not mid-word. VitePress renders sidebar text as HTML.
 */
const breakAtWords = <T extends ApiSidebarItemInterface>(item: T): T => ({
  ...item,
  ...(item.text && {
    text: item.text.replace(/([a-z\d])([A-Z])/g, '$1<wbr>$2')
  }),
  ...(item.items && { items: item.items.map(breakAtWords) })
});
const apiSidebar = typedocSidebar.map((item) => ({
  ...breakAtWords(item),
  collapsed: true
}));

export default defineConfig({
  base: '/interstellar-tools/',
  lang: 'en-GB',

  lastUpdated: true,
  cleanUrls: true,
  metaChunk: true,
  description:
    'Tested TypeScript building blocks for orbital mechanics: equations, constants, J2000 datasets and an MCP server.',
  title: SITE_NAME,
  // Mission Control is designed dark-first; the toggle switches to light
  appearance: 'dark',
  head: [
    ['meta', { name: 'theme-color', content: '#0b1016' }],
    // Add the theme's scope class before first paint, not after hydration
    ['script', {}, 'document.documentElement.classList.add("ph");'],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'en_GB' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  // Social cards for every page: title, description, URL and image. A page can
  // set its own `image` (path under docs/public) and `imageAlt` in frontmatter.
  transformHead: ({ pageData, title, description }) => {
    const url = pageUrl(pageData.relativePath);
    const image =
      SITE_URL +
      (pageData.frontmatter.image ?? DEFAULT_IMAGE).replace(/^\//, '');
    const imageAlt = pageData.frontmatter.imageAlt ?? DEFAULT_IMAGE_ALT;

    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: imageAlt }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: image }],
      ['meta', { name: 'twitter:image:alt', content: imageAlt }]
    ];
  },
  themeConfig: {
    search: {
      provider: 'local'
    },
    editLink: {
      pattern:
        'https://github.com/phun-ky/interstellar-tools/edit/main/docs/:path',
      text: 'Suggest changes to this page'
    },
    siteTitle: 'Interstellar Tools',
    logo: {
      src: '/logo/logo.svg',
      alt: 'Interstellar Tools logo'
    },
    nav: [
      { text: 'Guide', link: '/guide/introduction/' },
      {
        text: 'AI assistants',
        link: '/guide/mcp/',
        activeMatch: '/guide/mcp/'
      },
      { text: 'Learn', link: '/learn/', activeMatch: '/learn/' },
      { text: 'Reference', link: '/api/', activeMatch: '/api/' },
      { text: 'Sponsor', link: 'https://github.com/sponsors/phun-ky' },

      {
        text: 'Contributing',
        link: 'https://github.com/phun-ky/interstellar-tools/blob/main/CONTRIBUTING.md'
      }
    ],
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/phun-ky/interstellar-tools'
      },
      {
        icon: 'npm',
        link: 'https://www.npmjs.com/org/interstellar-tools'
      }
    ],
    footer: {
      message:
        'Released under the <a href="https://choosealicense.com/licenses/mit/" target="_blank" rel="nofollow noreferrer">MIT License</a>.',
      copyright:
        'Copyright © 2025-present <a href="https://phun-ky.net/">Alexander Vassbotn Røyne-Helgesen</a>'
    },
    sidebar: {
      '/learn/': [
        {
          text: 'Learn',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/learn/' },
            {
              text: 'Where is Earth today?',
              link: '/learn/where-is-earth-today'
            },
            {
              text: 'Choose a landing site on Mars',
              link: '/learn/choose-a-landing-site-on-mars'
            },
            {
              text: 'Where is the ISS?',
              link: '/learn/where-is-the-iss'
            },
            {
              text: 'How long is a day on Mars?',
              link: '/learn/days-on-other-worlds'
            }
          ]
        },
        {
          text: 'Apollo 11',
          collapsed: false,
          items: [
            { text: 'Mission overview', link: '/learn/apollo-11/' },
            {
              text: 'Why lunar orbit rendezvous?',
              link: '/learn/apollo-11/why-lunar-orbit-rendezvous'
            },
            {
              text: 'I. Leaving Earth',
              link: '/learn/apollo-11/leaving-earth'
            },
            {
              text: 'II. Coasting to the Moon',
              link: '/learn/apollo-11/coasting-to-the-moon'
            },
            {
              text: 'III. Down to the surface',
              link: '/learn/apollo-11/down-to-the-surface'
            },
            {
              text: 'IV. Lunar orbit rendezvous',
              link: '/learn/apollo-11/lunar-orbit-rendezvous'
            },
            {
              text: 'V. Coming home',
              link: '/learn/apollo-11/coming-home'
            }
          ]
        }
      ],
      '/guide/': [
        {
          text: 'Introduction',
          collapsed: false,
          items: [
            {
              text: 'About Interstellar Tools',
              link: '/guide/introduction/about'
            },
            { text: 'Getting started', link: '/guide/introduction/' }
          ]
        },
        {
          text: 'Usage',
          collapsed: false,
          items: [
            {
              text: 'Equations',
              collapsed: false,
              items: [
                {
                  text: 'Manoeuvres',
                  link: '/guide/usage/equations/manoeuvres'
                },
                {
                  text: 'Geodesy',
                  link: '/guide/usage/equations/geodesy'
                },
                {
                  text: 'Orbits in 3D',
                  link: '/guide/usage/equations/orbits-in-3d'
                },
                {
                  text: 'Galaxies in 3D',
                  link: '/guide/usage/equations/galaxies-in-3d'
                }
              ]
            },
            {
              text: 'Maps',
              link: '/guide/usage/maps',
              collapsed: false,
              items: [
                {
                  text: 'Elevation tiles',
                  link: '/guide/usage/maps/elevation-tiles'
                },
                { text: 'Contour lines', link: '/guide/usage/maps/contours' },
                {
                  text: 'Line of sight, shadows and profiles',
                  link: '/guide/usage/maps/line-of-sight'
                }
              ]
            },
            {
              text: 'Tracking',
              link: '/guide/usage/tracking',
              collapsed: false,
              items: [
                {
                  text: 'Satellites',
                  link: '/guide/usage/tracking/satellites'
                },
                { text: 'Probes', link: '/guide/usage/tracking/probes' },
                {
                  text: 'Lagrange points',
                  link: '/guide/usage/tracking/lagrange-points'
                }
              ]
            }
          ]
        },
        {
          text: 'AI assistants',
          collapsed: false,
          items: [{ text: 'Using the MCP server', link: '/guide/mcp/' }]
        },
        {
          text: 'Development',
          collapsed: false,
          items: [
            { text: 'Development setup', link: '/guide/development' },
            { text: 'Architecture', link: '/guide/architecture' }
          ]
        },
        {
          text: 'Releases',
          collapsed: false,
          items: [
            { text: 'Release notes', link: '/guide/releases/' },
            { text: '3.0 release notes', link: '/guide/releases/3.0' },
            { text: '2.0 release notes', link: '/guide/releases/2.0' },
            { text: '1.0 release notes', link: '/guide/releases/1.0' },
            { text: 'Upgrading', link: '/guide/upgrading' }
          ]
        },
        {
          text: 'Reference',
          items: apiSidebar
        }
      ],
      '/api/': [
        {
          text: 'Reference',
          items: apiSidebar
        }
      ]
    }
  },
  vite: {
    plugins: [groupIconVitePlugin()],
    resolve: {
      alias: [
        // Import the packages from source, so the docs always run the
        // current code and the deploy doesn't need a package build first
        ...[
          'constants',
          'equations',
          'maps',
          'temporal',
          'tracking',
          'types'
        ].map((name) => ({
          find: `@interstellar-tools/${name}`,
          replacement: fileURLToPath(
            new URL(`../../packages/${name}/src/index.ts`, import.meta.url)
          )
        })),
        {
          find: /^.*\/VPSwitchAppearance\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/ToggleDarkMode.vue', import.meta.url)
          )
        }
      ]
    }
  },
  markdown: {
    math: true,
    toc: {
      level: [2, 3, 4]
    },
    config(md) {
      md.use(groupIconMdPlugin);
      // `::: practice Title` → an "In practice" readout box (see practice.css)
      md.use(container, 'practice', {
        render(tokens: any[], idx: number) {
          const token = tokens[idx];

          if (token.nesting !== 1) return '</div></div>\n';

          const title = md.renderInline(
            token.info.trim().slice('practice'.length).trim()
          );

          return `<div class="mc-practice"><div class="mc-practice__head"><span class="mc-practice__tag">In practice</span><span class="mc-practice__title">${title}</span></div><div class="mc-practice__body">\n`;
        }
      });
    },

    theme: {
      dark: darkTheme as any,
      light: lightTheme as any
    },
    // (Optional) Preload themes explicitly
    shikiSetup: async (shiki) => {
      await shiki.loadTheme(darkTheme as any);
      await shiki.loadTheme(lightTheme as any);
    }
  }
});
