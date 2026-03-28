# Zhihu++ Website

Zhihu++ 官网前端仓库。

这是一个基于 `Vue 3 + Vite + vite-ssg` 的静态站点，用来承载 Zhihu++ 的产品官网首页，强调以下能力：

- 多种推荐模式与内容过滤
- 完整阅读链路
- 导出与内容沉淀
- 账号、通知、二维码、Deep Link 工具链
- Lite / Full 版本区分
- 开源与支持入口

## Development

```bash
npm install
npm run dev
```

默认本地开发地址由 Vite 输出。

## Build

```bash
npm run build
```

构建产物输出到 `dist/`。

## Tech Stack

- Vue 3
- Vite
- vite-ssg
- TypeScript

## Relation To Main Project

主项目仓库：

- https://github.com/zly2006/zhihu-plus-plus

这个仓库只包含官网前端，不包含 Android 客户端源码。
