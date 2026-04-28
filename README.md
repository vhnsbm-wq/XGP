# 福元电玩 XGP 共享教程中心

基于上传参考文档与截图重构的高级响应式 XGP 教程网站。首页 1:1 复刻参考图的顶部导航、PC/主机/云游戏三段切换、教程卡片网格与售后群模块；8 个教程页面均包含步骤进度、准备事项、风险提醒、资源链接和可交互步骤导航。

## 技术栈

- Next.js 14 App Router
- React + TypeScript
- Tailwind CSS
- Framer Motion：页面转场、卡片悬浮、步骤切换
- GSAP + ScrollTrigger：滚动入场、鼠标光效
- Three.js：动态粒子与 3D 背景
- 静态导出：适合 EdgeOne Pages / Pages Drop / CDN 托管

## 页面结构

- `/`：教程首页，含 PC端 / 主机端 / 云游戏分类切换
- `/tutorial/pc-home/`：PC 第一方家庭共享
- `/tutorial/ea-share/`：EA Play 会员共享
- `/tutorial/riot-share/`：拳头 Riot 会员共享
- `/tutorial/activision-share/`：动视 CoD 绑定
- `/tutorial/blizzard-share/`：暴雪战网关联
- `/tutorial/console-login/`：主机共享登录位
- `/tutorial/console-home/`：主机共享 Home 位
- `/tutorial/cloud-gaming/`：Xbox 云游戏

## 本地运行

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。

## 生产构建

```bash
npm run build
```

项目已在 `next.config.mjs` 中配置：

```js
output: 'export',
images: { unoptimized: true },
trailingSlash: true
```

构建完成后会生成 `out/` 静态目录。

## EdgeOne Pages 部署

### 方式一：连接 Git 仓库

1. 将本项目上传到 GitHub / GitLab / Gitee。
2. 在 EdgeOne Pages 新建项目并导入仓库。
3. 框架选择 `Next.js`。
4. 安装命令：`npm install`
5. 构建命令：`npm run build`
6. 输出目录：`out`
7. 部署。

### 方式二：Pages Drop

1. 本地执行 `npm install && npm run build`。
2. 将生成的 `out/` 目录拖拽到 EdgeOne Pages Drop。
3. 绑定域名即可上线。

## 可编辑内容

教程数据集中在：

```text
lib/tutorials.ts
```

网站配色、卡片、滚动条、文本排版集中在：

```text
app/globals.css
```

首页卡片排版与分类切换在：

```text
components/HomeExperience.tsx
```

教程详情页交互在：

```text
components/TutorialExperience.tsx
```
