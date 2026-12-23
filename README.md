<div align="center">

# EVO DOCS

**EVO 战绩记录器 × EVO CUP 社区 · 文档中心**

[![Docusaurus](https://img.shields.io/badge/Docusaurus-3.10-2ecc71)](https://docusaurus.io)
[![Node](https://img.shields.io/badge/Node-%E2%89%A520-43853d)](https://nodejs.org)
[![Docker](https://img.shields.io/badge/Docker%20Compose-就绪-2496ed)](docker-compose.yml)
[![i18n](https://img.shields.io/badge/i18n-zh--Hans%20%2F%20en-f0b4c8)](#国际化约定)

简体中文默认（根路径 `/`）· English 挂 `/en/` 前缀 · 默认暗色模式

**线上**：<http://localhost:31001>（Docker）· 站点文档随仓库同源构建

</div>

---

## 项目定位

一个仓库、两棵文档树、两种语言：

| 文档树 | 内容 | 侧边栏入口 |
|---|---|---|
| `docs/evo/` | **EVO 战绩记录器**：概览、安装、上手、日常使用、功能详解（对局记录 / 赛事 / 小程序 / 更多）、FAQ | EVO 程序 |
| `docs/evo-cup/` | **EVO CUP 社区**：概览、参赛指南、积分与 ELO、玩家手册（报名 / 战队 / 看板 / 档案）、FAQ | EVO CUP 社区 |

文档站是**玩家/用户说明文档**，不是开发者 API 文档——读者是想搞清楚「这软件怎么用」「比赛怎么打」的人。

## 目录结构

```
Docusaurus-EVO/
├── docs/                     # 英文文档源（defaultLocale 内容）
│   ├── evo/                  #   EVO 战绩记录器
│   └── evo-cup/              #   EVO CUP 社区
├── i18n/
│   ├── zh-Hans/
│   │   └── docusaurus-plugin-content-docs/
│   │       └── current/      # 中文文档镜像（目录结构与 docs/ 一一对应）
│   │           ├── evo/
│   │           └── evo-cup/
│   └── en/
│       └── docusaurus-plugin-content-pages/
│           └── index.js      # 英文首页（覆盖 src/pages/index.js）
├── src/
│   ├── pages/index.js        # 中文首页（默认 locale）
│   ├── css/custom.css        # EVO 视觉体系（暗色优先）
│   ├── components/
│   └── theme/Footer/         # swizzle：footer 链接双语（3.10 原生不可译）
├── static/img/               # logo / favicon 等静态资源
├── scripts/                  # 站点辅助脚本
├── docusaurus.config.js      # 站点配置（i18n / colorMode / headTags）
├── sidebars.js               # tutorialSidebar（自动生成侧边栏）
├── nginx.conf                # 容器内 nginx（clean URL + 301 迁移）
├── Dockerfile                # 两阶段：node 构建 → nginx 托管
└── docker-compose.yml        # 31001:80
```

## 快速开始

```bash
npm ci          # 安装依赖（Node ≥ 20）
npm start       # 中文 dev → http://localhost:31000
```

| 命令 | 端口 | 用途 |
|---|---|---|
| `npm start` | **31000** | 中文 dev server（`--locale zh-Hans`，日常写文档用这个） |
| `npm run start:en` | **31002** | 英文 dev server（`--locale en`，检查 `/en/` 树用） |
| `npm run build` | — | 全量生产构建（两棵 locale 树都出） |
| `npm run serve` | **31005** | 本地预览 `build/` 产物 |
| `npm run clear` | — | 清 `.docusaurus/` 缓存（路由/翻译玄学问题先跑这个） |

### ⚠️ dev server 是单 locale 的

Docusaurus 3.x 的 `start` 命令一次只编译**一棵路由树**（`build` 才两棵全出）。这是设计行为，不是 bug：

- `npm start`（zh）：`/`、`/docs/**` 全好——**日常写文档用这个**
- `npm run start:en`（en）：`--locale en` 非默认 locale 在 dev 下 SSR 中间件会卡在反复编译（client 编完转 SSR 再回编，响应永远 000）。**英文预览不要依赖它**，用下面的 build + serve
- **英文页预览的正确姿势**：`npm run build`（两棵树都出）→ `npm run serve`（31005，纯静态无 SSR）→ 看 `/en/**`；或直接开 31001 生产

两个 dev server 不要同时跑——共享 `.docusaurus/` 生成目录会互相覆盖路由表，导致 SSR 卡死。

## Docker 部署

```bash
docker compose up -d --build    # 一条命令：镜像内 npm ci + build → nginx 托管
```

- 访问 <http://localhost:31001>，`/zh-Hans/*` 旧链接由 nginx 301 到无前缀路径
- 文档是**构建输入**：`COPY . .` 后在镜像里 `npm run build`，产物进 nginx——没有 volume 挂载，改完文档 push 后重新 `--build` 即全量生效
- `.dockerignore` 只排除 `node_modules` / `build` / `.docusaurus`，文档全部进 context

容器起不来看这里：端口被占 → `docker ps` 找占用者；**容器名冲突**（`Conflict. The container name "/docusaurus-evo" is already in use`）→ 项目目录变更留下的旧项目容器，`docker rm -f docusaurus-evo` 一次永久解决。

## 国际化约定

| | 中文（默认） | 英文 |
|---|---|---|
| URL | `/`、`/docs/**` | `/en/`、`/en/docs/**` |
| 文档源 | `i18n/zh-Hans/docusaurus-plugin-content-docs/current/` | `docs/` |
| 首页 | `src/pages/index.js` | `i18n/en/docusaurus-plugin-content-pages/index.js` |
| footer 链接 | `src/theme/Footer/tr.js` 查表（swizzle，3.10 footer 无原生 Trans） | 同左 |
| 翻译文件 | `i18n/zh-Hans/docusaurus-theme-classic/*.json` | — |

**加新文档的铁律**：`docs/evo*/...` 写完，`i18n/zh-Hans/.../current/` 镜像同步放一份同路径文件，两边目录结构必须一一对应，缺一边就是单边 404。i18n 镜像目录**平铺 contentPath 的内容**（docs/ 的内容直接放 current/ 下，src/pages 的内容直接放 docusaurus-plugin-content-pages/ 下），不要多套一层。

> **文档树语言现状**：24 个 mdx 目前 `docs/` 源与 `i18n/zh-Hans` 镜像**都是中文**——英文文档尚未翻译，`/en/docs/**` 渲染的是同一批中文正文（框架/首页/footer 已英文，正文待翻）。翻译时把 `docs/` 树换成英文即可，结构不用动。

## 配置要点

- **i18n**：`defaultLocale: 'zh-Hans'`，zh 无前缀挂根路径；`/zh-Hans/*` → `/*` 的 301 在 nginx（注意捕获组自带前导斜杠，rewrite 目标写 `/$1` 会拼成 `//docs` 被当 protocol-relative host）
- **colorMode**：`defaultMode: 'dark'` + `respectPrefersColorScheme: false`——进站即暗色，用户手动切换后记 localStorage
- **favicon/logo**：不走 config 键（会被 i18n 加 locale 前缀，dev 下 `/zh-Hans/img/*` 落到 SPA 壳返回 HTML），统一绝对路径 + `headTags` 三枚 link + navbar `src: '/img/evo-logo.png'`
- **首页标题**：`src/pages/index.js` 的 `<Layout>` 不传 `title`，统一用 config 的 `EVO Docs`
- **nginx**：`absolute_redirect off`（端口映射后目录重定向不丢 host:port）+ clean URL try_files

## 提交约定

- 每个 commit 带 trailer：`Co-Authored-By: 沐星 <92254553+YtMour@users.noreply.github.com>`
- 提交邮箱用 noreply（`197871772+YtMuxiao@users.noreply.github.com`），避开 GitHub 的 GH007 邮箱隐私拦截
- 诊断产物（`shots/`、`.shots/`）已 gitignore——CDP 无头浏览器 profile 会带 Chromium 内置 key，进过 git 历史会触发 secret scanning 告警

## 端口一览

| 端口 | 服务 |
|---|---|
| 31000 | dev · 中文（`--locale zh-Hans`） |
| 31001 | Docker 生产（nginx） |
| 31002 | dev · 英文（`--locale en`） |
| 31005 | `npm run serve` 本地预览 build 产物 |