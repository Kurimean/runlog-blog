import settings from './site-settings.json';

export const site = {
  ...settings,
  url: 'https://kurimean.github.io/runlog-blog',
  nav: [
    { label: '首页', href: '/' },
    { label: '博客', href: '/blog' },
    { label: 'GitHub', href: 'https://github.com/Kurimean' },
  ],
  menu: [
    { label: '首页', href: '/' },
    { label: '博客', href: '/blog' },
    { label: 'GitHub', href: 'https://github.com/Kurimean' },
  ],
  footer: [
    {
      title: '导航',
      links: [
        ['首页', '/'],
        ['全部文章', '/blog'],
      ],
    },
    {
      title: '链接',
      links: [
        ['GitHub', 'https://github.com/Kurimean'],
        ['arale.org', 'https://arale.org'],
      ],
    },
  ],
} as const;

export const categoryLabels: Record<string, string> = {
  all: '全部',
  engineering: '工程',
  research: '研究',
  product: '产品',
  customers: '随笔',
};
