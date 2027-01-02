# 谭倩琪 · 产品作品集

一个纯静态、无构建步骤的个人作品集网站：首屏是五态人格与镜像翻面短片，下方是精选作品墙，点击任一作品进入同页阅读抽屉，站内可直接打开交互原型。

线上主地址：<https://dalexing-starfun.site/portfolio/>（自托管，需单独同步 `/opt/portfolio`）；GitHub Pages 备用地址：<https://canky508.github.io/pm-portfolio/>（推送 `master` 后自动更新）。

## 页面内容

首屏「多元的我」：左侧人格文案、中央虚拟形象短片、右侧精选作品入口。五个状态共用同一套翻面卡片（`take-1` 至 `take-5`）：

1. 行动派 — 用户洞察 × 增长思维
2. 故事编织者 — 想象力 × 叙事感
3. 田野观察者 — 好奇心 × 共情力
4. 产品造梦师 — 结构感 × 执行力
5. 增长探路者 — 商业直觉 × 数据判断

作品墙共 11 项，按展览顺序：

1. 挪啦（产品运营 · 商业化）
2. 哒乐星 · StarFun（AI 社交 · Agent 应用 / AI 原生校园陪伴与智能成局平台）
3. 团子 · AI 求职 Agent（AI Agent · 效率工具与语音交互）
4. 轻互动兴趣卡（内容增长 · 抖音 / 小红书）
5. 刀个大瓜（H5 小游戏 · Three.js 3D）
6. 漫芽学英语（学习产品 · 多模态 AIGC）
7. 金灵酒鬼（AI 应用 · 黑客松）
8. 文献综述 Skill（AI 工作流 · 证据核查）
9. 研迹 · 文献研究工作台（效率工具 · 产品设计）
10. 柑普茶（消费者洞察 · 市场研究）
11. 科研助理（实地调研 · 数据分析）

## 本地预览

首页可直接双击 `index.html` 打开；第一话试读需要加载本地 `story.json`，请用静态 HTTP 服务运行（`file://` 下浏览器通常会拦截 JSON 读取）。所有资源均在本地，不依赖构建或 CDN：

```bash
python -m http.server 8080
```

然后打开 `http://localhost:8080/`。

## 目录结构

- `index.html`：页面骨架与首屏
- `projects.js`：九项作品的事实、文案、链接与展览顺序
- `app.js`：人格切换、镜像翻面、阅读抽屉、灯箱与站内原型弹窗
- `exhibit.js`：九项作品的封面拼贴与视觉素材
- `sky.js`：Canvas 天空与星轨背景
- `stage.css` / `reader.css`：首屏与阅读抽屉样式
- `assets/`：封面、画廊截图、图标与 `studio/` 下的五段短片、海报和头像
- `assets/studio/take-*.mp4`、`take-*.webp`、`face-*.webp`：五态人格短片、海报与切换头像
- `demo/`：八个可离线运行的站内交互原型
  - `demo/yilianqiu/`：刀个大瓜 · 单指择时 3D 秋收 H5 小游戏（Three.js r170 离线单文件包，6 关 50 份收成、实时倾斜切面、果汁飞溅与 Web Audio 拟音）
  - `demo/starfun/`：哒乐星 · StarFun 交互原型（AI 原生校园陪伴与智能成局平台：2.5D 六域浮岛地图、双 IP 场景 AI 助手乐乐/哒哒、广场许愿池、群聊嘴替与 @乐乐 破冰游戏、校园星图 3D 手账）
  - `demo/tuanzi/`：团子 · AI 求职 Agent 交互原型（手绘水粉野餐风 8 图标工作台、结构化个人事实库、5×4 A4 简历换肤、三风格招呼语、企猎/周报/设置与真实 GPT-SoVITS 克隆音色对练示范）
  - `demo/yaya/first-episode.html`：漫芽学英语第一话网页版入口（书卡与 35 屏条漫、配音、学习练习；网页进度不与微信同步）；`demo/yaya/episode-01/` 为从项目本地试读素材挑选的静态资源，原 `demo/yaya/index.html` 保留为旧版 H5 原型
  - `demo/jinling/`：金灵酒鬼示例流程（示例数据，不调用真实 AI）
  - `demo/koi/`：轻互动兴趣卡 · 求职锦鲤抽签（小红书小工具新版「锦鲤洞洞乐」）
  - `demo/gift/`：轻互动兴趣卡 · 抽象圣诞盲盒屋（小红书小工具新版）
  - `demo/review/`：文献综述 Skill · 13 议题证据网络

## 设计取舍

- 人物形象最终采用 8 秒 720×1280 短视频（先定稿正面图，再图生视频），在 `<video>` 中播放并由 `ended` 事件驱动自动翻面。
- 遵循 `prefers-reduced-motion`：用户开启减少动态效果时停在静态海报，不自动播放和翻面。
- 所有路径为相对路径，可直接部署在仓库子路径（如 GitHub Pages 的 `/pm-portfolio/`）下。

## 部署

本站由 `master` 分支根目录通过 GitHub Pages 发布备用镜像；`dalexing-starfun.site/portfolio/` 是独立静态托管，推送 GitHub **不会**自动同步主站。更新 GitHub Pages：

```bash
git add <改动文件>
git commit -m "update portfolio"
git push origin master
```

提交前请确认没有带入本地备份、设计草稿或含隐私信息的文件。
