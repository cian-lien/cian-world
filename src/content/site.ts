import { defaultLocale, type Locale } from '../i18n/locale'
import candleAxisCover from './project-covers/candleaxis.webp'
import bedroomCover from './project-covers/cian-bedroom.webp'
import matrixCover from './project-covers/matrix.webp'
import rungCover from './project-covers/rung.webp'
import live2dCover from './project-covers/web-live2d-previewer.webp'

type Localized<T> = Record<Locale, T>

// 共用身份与技术名称不翻译。描述性内容与对应记录一起维护，项目/书签以 id 标识。
const identity = {
  name: 'Cian Lien',
  title: 'Cian Lien’s Bedroom',
  avatar: '🧑‍💻',
  githubUrl: 'https://github.com/cian-lien',
  skills: [
    'Go', 'gRPC', 'Kafka', 'Redis', 'PostgreSQL',
    'Eino', 'LangGraph', 'RAG', 'MCP',
    'React', 'Next.js', 'TypeScript', 'Flutter',
    'Docker', 'Kubernetes',
  ],
}

const profile: Localized<{ role: string; bio: string; location: string }> = {
  'zh-CN': {
    role: 'AI 全栈工程师',
    bio: '我从前端开发起步，现在用 Go 做后端、搭建 AI Agent，也用 React 把 AI 功能做进产品里。这里记录我的作品、文章和日常。',
    location: '广州',
  },
  en: {
    role: 'AI full-stack engineer',
    bio: 'I started in frontend development and now ship AI features across Go services, agent workflows, and React interfaces. Here I share my projects, writing, and everyday life.',
    location: 'Guangzhou',
  },
}

interface ProjectConfig {
  id: string
  name: string
  desc: Localized<string>
  tech: string[]
  url: string
  cover: string
}

const projects: ProjectConfig[] = [
  {
    id: 'world',
    name: identity.title,
    desc: {
      'zh-CN': '一个可探索的 3D 个人博客。打开电脑看作品，翻开日记读文章，看房间光线随时间变化。',
      en: 'An interactive 3D blog. Open the computer to browse my work, read the diary, and watch the room change with the time of day.',
    },
    tech: ['R3F', 'Three.js', 'Blender', 'Markdown'],
    url: 'https://github.com/cian-lien/cian-world',
    cover: bedroomCover,
  },
  {
    id: 'rung',
    name: 'Rung',
    desc: {
      'zh-CN': '开源求职冲刺工作台：实时 A4 简历排版与本地 ATS 诊断，对照岗位 JD 优化并逐条审阅 AI 修改，准备模拟面试，导出 PDF 或分享脱敏快照。',
      en: 'An open-source job search workbench with live A4 resume layout, local ATS checks, JD matching, and change-by-change AI review. Practice interviews, export PDFs, or share snapshots with contact details redacted.',
    },
    tech: ['React', 'TypeScript', 'TanStack Start', 'Hono', 'tRPC', 'AI SDK', 'PostgreSQL'],
    url: 'https://github.com/cian-lien/rung',
    cover: rungCover,
  },
  {
    id: 'candlex',
    name: 'CandleAxis',
    desc: {
      'zh-CN': 'Flutter 金融图表组件，支持 K 线、分时和深度图，以及缩放、十字线和技术指标。',
      en: 'A Flutter chart component with candlestick, intraday, and depth views, plus zoom, crosshairs, and technical indicators.',
    },
    tech: ['Flutter', 'Dart'],
    url: 'https://github.com/cian-lien/CandleAxis',
    cover: candleAxisCover,
  },
  {
    id: 'matrix',
    name: 'matrix',
    desc: {
      'zh-CN': '用 Rust 编写的前端脚手架。通过命令行交互选择框架和模板，生成项目目录。',
      en: 'A frontend scaffolding CLI written in Rust. Pick a framework and template at the prompt to create a starter project.',
    },
    tech: ['Rust', 'Clap'],
    url: 'https://github.com/cian-lien/matrix',
    cover: matrixCover,
  },
  {
    id: 'web-live2d-previewer',
    name: 'Live2D Web Previewer',
    desc: {
      'zh-CN': '在浏览器里预览 Live2D 模型，可以测试视线跟随、切换表情和播放动作。',
      en: 'Preview Live2D models in your browser and try cursor tracking, expression switching, and motion playback.',
    },
    tech: ['Next.js', 'PixiJS', 'Live2D'],
    url: 'https://github.com/cian-lien/web-live2d-previewer',
    cover: live2dCover,
  },
]

interface LinkConfig {
  id: string
  name: string | Localized<string>
  icon: string
  url: string
}

// Most sites prevent embedding, so bookmarks continue to open in a new tab.
const links: LinkConfig[] = [
  { id: 'github', name: 'GitHub', icon: '🐙', url: identity.githubUrl },
  { id: 'juejin', name: { 'zh-CN': '掘金', en: 'Juejin' }, icon: '💎', url: 'https://juejin.cn/' },
  { id: 'threejs', name: 'Three.js', icon: '🧊', url: 'https://threejs.org/' },
  { id: 'email', name: { 'zh-CN': '邮箱', en: 'Email' }, icon: '✉️', url: 'mailto:you@example.com' },
]

const localize = (value: string | Localized<string>, locale: Locale) => typeof value === 'string' ? value : value[locale]

export function getSite(locale: Locale) {
  return {
    ...identity,
    ...profile[locale],
    projects: projects.map(project => ({ ...project, desc: project.desc[locale] })),
    links: links.map(link => ({ ...link, name: localize(link.name, locale) })),
  }
}

export type Site = ReturnType<typeof getSite>
// Keep shared branding and the existing default-language configuration available.
export const site = getSite(defaultLocale)
