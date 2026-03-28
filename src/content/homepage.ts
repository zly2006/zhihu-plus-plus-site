import accountScreenshot from '../assets/screenshots/avd-dark/account-dark.png'
import articleScreenshot from '../assets/screenshots/avd-dark/article-dark.png'
import dailyScreenshot from '../assets/screenshots/avd-dark/daily-dark.png'
import homeScreenshot from '../assets/screenshots/avd-dark/home-feed-dark.png'

export const navLinks = [
  { label: '能力', href: '#pillars' },
  { label: '场景', href: '#scenarios' },
  { label: '版本', href: '#versions' },
  { label: '开源', href: '#open-source' },
] as const

export const heroProofs = [
  { value: 'Lite < 4 MB', label: '轻量主力版本' },
  { value: '4 种模式', label: 'Web / Android / Local / Mixed' },
  { value: '离线 AI', label: 'Full 支持 embedding 过滤' },
  { value: 'Open Source', label: '代码、release 与路线图可见' },
] as const

export const heroHighlights = [
  '去广告、去盐选、去内容噪音',
  '推荐模式可切换，过滤链路可叠加',
  '阅读、导出、收藏与工具链完整保留',
] as const

export const productPillars = [
  {
    title: '推荐与过滤',
    body: '首页不再只有平台默认排序。本地推荐、混合推荐和多层过滤可以一起工作，把内容控制权还给用户。',
    tags: ['推荐模式切换', '关键词 / 用户 / 主题屏蔽', 'Full 离线 AI 过滤'],
  },
  {
    title: '阅读与沉淀',
    body: '问题、回答、文章、想法、日报、热榜、评论、收藏夹和历史记录都在，阅读不是一次性消费。',
    tags: ['AI 总结', 'TTS 朗读', '完整评论链路'],
  },
  {
    title: '导出与带走',
    body: '不只看完就算，还能把内容导出、归档和迁移。Zhihu++ 把“带走内容”做成了产品能力，而不是边角功能。',
    tags: ['PDF / HTML / Markdown', '带评论图片导出', '收藏夹 HTML ZIP'],
  },
  {
    title: '账号与工具链',
    body: '扫码登录、Cookie 登录、通知筛选、二维码解析、Deep Link 和剪贴板识别构成了一整套实用工具链。',
    tags: ['通知与已读管理', '二维码与链接跳转', '更新检查与 Nightly'],
  },
] as const

export const realScenarios = [
  {
    eyebrow: 'Scenario 01',
    title: '首页与推荐模式',
    body: '推荐模式可以按使用场景切换，内容过滤能直接叠在首页流上。你不必再接受唯一排序，也不必把清爽体验建立在砍功能上。',
    bullets: ['首页、关注、热榜、日报、搜索、历史都保留', '推荐模式和过滤链路可组合使用', '适合把知乎重新当成信息工具而不是刷流器'],
    image: homeScreenshot,
    alt: 'Zhihu++ 暗色首页截图',
  },
  {
    eyebrow: 'Scenario 02',
    title: '阅读、评论、朗读与总结',
    body: '问题、回答、文章和评论区链路是完整的。读完之后还能继续朗读、总结和继续追问，而不是被迫回到推荐流。',
    bullets: ['文章 / 回答 / 评论链路完整', 'TTS 朗读与 AI 总结', '阅读页适合深色环境长时间浏览'],
    image: articleScreenshot,
    alt: 'Zhihu++ 暗色阅读页截图',
  },
  {
    eyebrow: 'Scenario 03',
    title: '日报、收藏与可带走的内容',
    body: 'Zhihu++ 不只把内容展示出来，也把内容沉淀下来。日报、收藏夹和导出链路让内容真正能被保存、迁移和复用。',
    bullets: ['日报、收藏夹、在线 / 本地历史', '支持无水印保存与多种导出格式', '收藏夹内容可批量导出 HTML ZIP'],
    image: dailyScreenshot,
    alt: 'Zhihu++ 暗色日报页截图',
  },
  {
    eyebrow: 'Scenario 04',
    title: '登录、通知与工具入口',
    body: '账号页不是附属品。扫码登录、Cookie 登录、通知筛选、二维码工具和 Deep Link 都能直接组成日常工具链。',
    bullets: ['扫码登录与 Cookie 登录并存', '通知支持筛选与全部已读', '二维码解析、剪贴板识别与 Deep Link 互通'],
    image: accountScreenshot,
    alt: 'Zhihu++ 暗色账号与设置页截图',
  },
] as const

export const versionCards = [
  {
    name: 'Lite',
    badge: '推荐默认版本',
    detail: '体积小、启动轻、保留核心推荐、过滤、阅读、导出和账号能力，适合大多数用户长期主力使用。',
    bullets: ['Lite 体积不到 4 MB', '保留推荐、过滤、阅读、导出能力', '适合稳定日常使用'],
    href: 'https://github.com/zly2006/zhihu-plus-plus/releases/latest',
    cta: '下载 Lite',
  },
  {
    name: 'Full',
    badge: '面向重度用户',
    detail: '加入端侧 AI 和更强实验能力，适合想启用 embedding 相似度过滤和更深度折腾的用户。',
    bullets: ['离线 AI / embedding 内容过滤', '更强实验空间与功能验证', '适合重度用户与功能探索'],
    href: 'https://github.com/zly2006/zhihu-plus-plus/releases',
    cta: '查看 Full',
  },
] as const

export const openSourceCards = [
  {
    title: '源码与路线图',
    body: 'GitHub 上可以直接看到源码、issue、release 和路线图，项目状态不是黑盒。',
    href: 'https://github.com/zly2006/zhihu-plus-plus',
  },
  {
    title: 'Release 与 Nightly',
    body: '稳定版、Nightly 和更新日志都能公开获取，适合主力使用和提前尝鲜两种节奏。',
    href: 'https://github.com/zly2006/zhihu-plus-plus/releases',
  },
  {
    title: '开源许可',
    body: 'Zhihu++ 以开源方式持续演进，可审计、可 fork、可长期维护。',
    href: 'https://github.com/zly2006/zhihu-plus-plus',
  },
] as const

export const supportCard = {
  title: '支持项目继续走下去',
  body: '如果 Zhihu++ 真的帮你改善了知乎体验，爱发电是最直接的支持方式。这个项目不靠平台配合，也不靠广告活着。',
  href: 'https://afdian.com/a/zly2006',
  cta: '前往爱发电',
} as const

export const footerLinks = [
  { label: 'GitHub', href: 'https://github.com/zly2006/zhihu-plus-plus' },
  { label: 'Releases', href: 'https://github.com/zly2006/zhihu-plus-plus/releases' },
  { label: 'README', href: 'https://github.com/zly2006/zhihu-plus-plus/blob/master/README.md' },
  { label: '爱发电', href: 'https://afdian.com/a/zly2006' },
] as const
