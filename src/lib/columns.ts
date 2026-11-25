/**
 * The four sections ("columns") of the site. Plain data only: this file is
 * imported by the content config, so it must not import astro:content.
 */
export const LANGS = ['en', 'zh'] as const;
export type Lang = (typeof LANGS)[number];

export const COLUMN_IDS = ['design', 'computation', 'storytelling', 'notes'] as const;
export type ColumnId = (typeof COLUMN_IDS)[number];

type Text = { en: string; zh: string };

export interface Column {
  id: ColumnId;
  n: string;
  name: Text;
  /** The column's one-paragraph statement (Design, Computation, Storytelling: from the approved sample). */
  statement: Text;
  /** Shown when the column has no published entries. */
  empty: Text;
  /** What the column will hold; shown on the column page while it is empty. */
  intro?: Text;
  /** Optional second line under the empty message, with a link. */
  emptyMore?: { text: Text; href: string };
}

export const COLUMNS: Record<ColumnId, Column> = {
  design: {
    id: 'design',
    n: '01',
    name: { en: 'Design', zh: '设计' },
    statement: {
      en: 'Every project starts with judgement. I work from site and massing down to detail, and I keep the reason for each move in plain sight.',
      zh: '每个项目都从判断开始。从场地、体块一直到细部，我把每一步的理由摆在明处。',
    },
    empty: {
      en: 'Public design work for this section is being prepared.',
      zh: '这个栏目的公开设计作品正在整理。',
    },
    intro: {
      en: 'This section is for design work that can be shown in public: independent concepts and short write-ups on single design decisions, from site and massing to detail. Each entry will show the drawings or images and the reasons behind them.',
      zh: '这个栏目放可以公开的设计作品：独立的概念方案，以及就某一个设计决定写的短文，从场地、体块一直到细部。每一条都会给出图，也写清背后的理由。',
    },
    emptyMore: {
      text: {
        en: 'Selected professional work is available on request.',
        zh: '职业项目资料可应要求提供。',
      },
      href: '/architect/',
    },
  },
  computation: {
    id: 'computation',
    n: '02',
    name: { en: 'Computation', zh: '计算' },
    statement: {
      en: 'I use parametric methods to compare options fast and to show why one of them holds. The scripts end up as animations anyone can follow.',
      zh: '我用参数化方法快速比较方案，说明哪一个成立、为什么成立。脚本最后会变成谁都看得懂的动画。',
    },
    empty: {
      en: 'Work for this section is being prepared.',
      zh: '本栏目内容整理中。',
    },
  },
  storytelling: {
    id: 'storytelling',
    n: '03',
    name: { en: 'Storytelling', zh: '叙事' },
    statement: {
      en: 'Film lets people understand a building before it exists. Each film carries one clear idea, held in place by camera, light and sequence.',
      zh: '影片让人在建筑落成之前就能读懂它。每部片子只讲一个清楚的想法，靠机位、光线和顺序把它立住。',
    },
    empty: {
      en: 'Work for this section is being prepared.',
      zh: '本栏目内容整理中。',
    },
  },
  notes: {
    id: 'notes',
    n: '04',
    name: { en: 'Notes', zh: '笔记' },
    statement: {
      en: 'Short notes on process, tools and design decisions.',
      zh: '关于制作过程、工具和设计决定的短笔记。',
    },
    empty: {
      en: 'Notes are being prepared.',
      zh: '笔记整理中。',
    },
    intro: {
      en: 'Notes are short entries written alongside the work: how a film or an analysis was made, which tools were used, and what changed along the way. Where a note belongs to a work, it links to it.',
      zh: '笔记是做作品时写下的短记录：一部影片或一段分析是怎么做出来的，用了哪些工具，中途改了什么。和某件作品有关的笔记，会链接到那件作品。',
    },
  },
};

export const COLUMN_LIST: Column[] = COLUMN_IDS.map((id) => COLUMNS[id]);
