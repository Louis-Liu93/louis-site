import type { Lang } from '@/lib/columns';

export type { Lang };

/** Value of <html lang> and hreflang for each site language. */
export const HTML_LANG: Record<Lang, string> = { en: 'en', zh: 'zh-Hans' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', zh: 'zh_CN' };

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'zh' : 'en';
}

/** '/about/' -> '/zh/about/' for Chinese; unchanged for English. */
export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return clean;
  return clean === '/' ? '/zh/' : `/zh${clean}`;
}

/** '/zh/about/' -> '/about/'. */
export function basePath(pathname: string): string {
  if (pathname === '/zh' || pathname === '/zh/') return '/';
  return pathname.startsWith('/zh/') ? pathname.slice(3) : pathname;
}

/** Interface strings. Page copy lives with each page; these are shared labels. */
export const UI = {
  en: {
    skip: 'Skip to content',
    sections: 'Sections',
    language: 'Language',
    theme: 'Theme',
    sheet: 'Sheet',
    screening: 'Screening',
    recruit: 'For recruiters',
    about: 'About',
    home: 'Home',
    depth: 'Depth',
    tc: 'TC',
    fig: 'Fig.',
    shot: 'Shot',
    sheetNo: 'Sheet',
    reel: 'Reel',
    index: 'Index',
    drawnBy: 'Drawn by',
    basedIn: 'Based in',
    contact: 'Contact',
    contactVia: 'Contact via LinkedIn',
    scale: 'Scale',
    scaleSheet: '100 px of scroll = 1 m',
    scaleScreen: '100 px of scroll = 1 s',
    rights: 'Rights',
    rightsText: '© Yizhou Liu. All rights reserved.',
    feed: 'Feed',
    profile: 'Profile',
    name: 'Name',
    practice: 'Practice',
    practiceValue: 'PRC Class 1 Registered Architect, based in Dubai',
    experience: 'Experience',
    experienceValue: 'NBBJ Shanghai, Killa Design',
    creator: 'Creator',
    creatorValue: 'Architectural films, parametric animation and design content.',
    selectedWork: 'Selected work',
    works: (n: number) => `${n} ${n === 1 ? 'work' : 'works'}`,
    entries: (n: number) => `${n} ${n === 1 ? 'entry' : 'entries'}`,
    practiceLines: 'Three lines of practice',
    practiceNote: 'Sections 01 to 03',
    latest: 'Latest',
    latestNote: 'New works and notes appear here, newest first.',
    date: 'Date',
    column: 'Column',
    entry: 'Entry',
    platform: 'Platform',
    platforms: 'Platforms',
    platformsNote: 'Where the work is published',
    linkToCome: 'Link to come',
    enlarge: 'Enlarge',
    enlargeHint: '(opens a larger image)',
    close: 'Close',
    openFile: 'Open image file',
    placeholder: 'PLACEHOLDER',
    placeholderLabel: 'Placeholder.',
    diagram: 'Diagram, not to scale',
    diagramScreen: 'Diagram only',
    draft: 'Draft',
    status: {
      wip: 'Work in progress',
      excerpts: 'Excerpts in the Showreel',
      released: 'Released',
    },
    statusLabel: 'Status',
    year: 'Year',
    section: 'Section',
    open: 'Open',
    allIn: (name: string) => `All of ${name}`,
    backTo: (name: string) => `Back to ${name}`,
    previous: 'Previous',
    next: 'Next',
    watchVimeo: 'Watch on Vimeo',
    readInOther: '阅读中文版',
    rss: 'RSS',
  },
  zh: {
    skip: '跳到正文',
    sections: '栏目',
    language: '语言',
    theme: '主题',
    sheet: '图纸',
    screening: '放映',
    recruit: '招聘方入口',
    about: '关于',
    home: '首页',
    depth: '深度',
    tc: '时码',
    fig: '图',
    shot: '镜头',
    sheetNo: '图号',
    reel: '卷',
    index: '首页',
    drawnBy: '制图',
    basedIn: '所在地',
    contact: '联系',
    contactVia: '通过 LinkedIn 联系',
    scale: '比例尺',
    scaleSheet: '每滚动 100 px 记 1 m',
    scaleScreen: '每滚动 100 px 记 1 秒',
    rights: '版权',
    rightsText: '© Yizhou Liu（刘奕舟）保留所有权利。',
    feed: '订阅',
    profile: '简介',
    name: '姓名',
    practice: '执业',
    practiceValue: '中国一级注册建筑师，常驻迪拜',
    experience: '经历',
    experienceValue: 'NBBJ 上海、Killa Design',
    creator: '创作身份',
    creatorValue: '建筑影片、参数化动画与设计内容',
    selectedWork: '精选作品',
    works: (n: number) => `${n} 件作品`,
    entries: (n: number) => `${n} 条`,
    practiceLines: '三条实践主线',
    practiceNote: '栏目 01 至 03',
    latest: '最近更新',
    latestNote: '新的作品和笔记会出现在这里，最新的在前。',
    date: '日期',
    column: '栏目',
    entry: '条目',
    platform: '平台',
    platforms: '平台',
    platformsNote: '作品发布的地方',
    linkToCome: '即将添加',
    enlarge: '放大',
    enlargeHint: '（打开大图）',
    close: '关闭',
    openFile: '打开图片文件',
    placeholder: '占位',
    placeholderLabel: '占位。',
    diagram: '示意图，不按比例',
    diagramScreen: '仅为示意',
    draft: '草稿',
    status: {
      wip: '制作中',
      excerpts: '节选见 Showreel',
      released: '已发布',
    },
    statusLabel: '状态',
    year: '年份',
    section: '栏目',
    open: '打开',
    allIn: (name: string) => `${name}栏目全部内容`,
    backTo: (name: string) => `返回${name}`,
    previous: '上一篇',
    next: '下一篇',
    watchVimeo: '在 Vimeo 观看',
    readInOther: 'Read in English',
    rss: 'RSS',
  },
} as const;

export function t(lang: Lang) {
  return UI[lang];
}
