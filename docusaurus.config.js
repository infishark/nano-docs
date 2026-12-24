// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'InfiShark Tech - Docs',
  tagline: 'Official BLEShark Nano Documentation',
  favicon: 'img/logo.svg',

  url: 'https://docs.infishark.com',
  baseUrl: '/',

  organizationName: 'infishark', // GitHub org
  projectName: 'nano-docs', // GitHub repo

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
  ],

  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap',
      type: 'text/css',
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/infishark/nano-docs/edit/main/docs/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            from: '/start',
            to: '/docs/basics/getting-started',
          },
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/infishark-social-card.jpg',
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: '',
        logo: {
          alt: 'InfiShark',
          src: 'img/logo.svg',
        },
        items: [
          {
            href: 'https://infishark.com',
            label: 'Home',
            position: 'left',
          },
          {
            href: 'https://infishark.com/collections/all',
            label: 'Products',
            position: 'left',
          },
          {
            href: 'https://infishark.com/blogs/news',
            label: 'News',
            position: 'left',
          },
          {
            href: 'https://infishark.com/pages/media',
            label: 'Videos',
            position: 'left',
          },
          {
            href: 'https://infishark.com/pages/contact',
            label: 'Contact',
            position: 'left',
          },
          {
            to: '/',
            label: 'Docs',
            position: 'left',
            activeBaseRegex: '^/$|^/docs',
          },
          {
            href: 'https://infishark.com/pages/resources',
            label: 'Resources',
            position: 'left',
          },
        ],
      },

      footer: {
        style: 'dark',
        logo: {
          alt: 'InfiShark',
          src: 'img/logo.svg',
          href: 'https://infishark.com',
          width: 36,
          height: 36,
        },
        links: [
          {
            title: 'Company',
            items: [
              { label: 'Website', href: 'https://infishark.com' },
              { label: 'Shop', href: 'https://infishark.com/products/bleshark-nano' },
              { label: 'News', href: 'https://infishark.com/blogs/news' },
              { label: 'Docs', href: 'https://docs.infishark.com' },
              { label: 'Compliance', href: 'https://compliance.infishark.com' },
            ],
          },
          {
            title: 'Connect',
            items: [
              { label: 'GitHub', href: 'https://github.com/infishark/nano-docs' },
              { label: 'Instagram', href: 'https://instagram.com/infishark' },
              { label: 'YouTube', href: 'https://youtube.com/@infishark' },
            ],
          },
          {
            title: 'Legal',
            items: [
              { label: 'Privacy Policy', href: 'https://infishark.com/policies/privacy-policy' },
              { label: 'Contact Information', href: 'https://infishark.com/policies/contact-information' },
              { label: 'Shipping Policy', href: 'https://infishark.com/policies/shipping-policy' },
              { label: 'Refund Policy', href: 'https://infishark.com/policies/refund-policy' },
              { label: 'Terms of Service', href: 'https://infishark.com/policies/terms-of-service' },
              { label: 'Cancellation Policy', href: 'https://infishark.com/policies/subscription-policy' },
            ],
          },
        ],
        copyright: `Copyright ${new Date().getFullYear()} InfiShark`,
      },

      prism: {
        theme: prismThemes.vsDark,
        darkTheme: prismThemes.vsDark,
      },
    }),
};

export default config;
