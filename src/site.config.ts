/**
 * Site-wide settings. This is the one file to edit for the domain, the owner's
 * name, platform links, the CV and the contact address.
 *
 * BEFORE LAUNCH: replace `url` with the real domain (https, no trailing slash).
 * Canonical URLs, hreflang, Open Graph images, the sitemap, RSS, robots.txt and
 * llms.txt are all built from it.
 */
export const site = {
  /** Production origin. Placeholder until the domain is chosen. */
  url: 'https://example.com',

  name: 'Yizhou Liu',
  nameZh: '刘奕舟',
  /** Every name people and crawlers may use for the same person. */
  alternateNames: ['Louis Yizhou Liu', 'Louis Liu', '刘奕舟', 'ToolCat', '工具猫研'],
  creatorName: 'ToolCat',
  creatorNameZh: '工具猫研',
  jobTitle: 'Architect',
  city: { en: 'Dubai', zh: '迪拜' },
  countryCode: 'AE',

  /**
   * Public contact e-mail. Leave null until the owner approves one;
   * the site then says "Contact via LinkedIn".
   */
  email: null as string | null,

  /**
   * CV file, e.g. '/louis-yizhou-liu-cv.pdf' after copying the PDF into public/.
   * While null, no download button is shown anywhere.
   */
  cvPath: null as string | null,

  /**
   * Platform links. A null url means "not known yet": the page shows
   * "Link to come / 即将添加" and renders no link.
   * `profile: true` marks identity pages that go into JSON-LD sameAs.
   */
  platforms: [
    {
      id: 'vimeo',
      name: 'Vimeo',
      nameZh: null,
      url: 'https://vimeo.com/1222457168',
      what: { en: 'Showreel', zh: '作品集锦' },
      profile: false,
    },
    {
      id: 'bilibili',
      name: 'Bilibili',
      nameZh: '哔哩哔哩',
      url: 'https://space.bilibili.com/34497992',
      what: null,
      profile: true,
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      nameZh: null,
      url: 'https://www.linkedin.com/in/yizhouliu1015/',
      what: { en: 'Profile and contact', zh: '履历与联系' },
      profile: true,
    },
    {
      id: 'xiaohongshu',
      name: 'Xiaohongshu',
      nameZh: '小红书',
      url: null,
      what: null,
      profile: true,
    },
    {
      id: 'youtube',
      name: 'YouTube',
      nameZh: null,
      url: null,
      what: null,
      profile: true,
    },
  ] as Array<{
    id: string;
    name: string;
    nameZh: string | null;
    url: string | null;
    what: { en: string; zh: string } | null;
    profile: boolean;
  }>,

  linkedin: 'https://www.linkedin.com/in/yizhouliu1015/',

  /**
   * About page, ToolCat section: audience figures. Hidden until the owner
   * confirms the numbers; set show: true (and update the values) to publish them.
   */
  audience: {
    show: false,
    figures: [
      { value: { en: '28,000+', zh: '28,000+' }, label: { en: 'Combined audience across platforms', zh: '各平台合计受众' } },
      { value: { en: '1 million+', zh: '100 万+' }, label: { en: 'Views on a single film', zh: '单部影片播放量' } },
    ],
  },

  /**
   * About page portrait, beside the profile text. Put the image in
   * src/assets/portrait/ and set file to its name, e.g. 'portrait.jpg'.
   * null = no portrait; nothing is rendered (no empty frame).
   */
  portrait: null as null | { file: string; alt: { en: string; zh: string } },

  showreel: {
    title: 'Architectural Storytelling — Showreel 2026',
    url: 'https://vimeo.com/1222457168',
    embedUrl: 'https://player.vimeo.com/video/1222457168?dnt=1',
  },
} as const;

export type Site = typeof site;
