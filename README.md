# CozeOnDesk

> [!WARNING]
> **⚠️ 项目已停止维护**（自 2026 年 12 月）
>
> 由于 Coze 平台业务调整，本项目所依赖的接口与功能已发生变更，核心功能随之失效，因此不再进行维护。仓库保留仅作历史参考。
>
> **这意味着：**
>
> - 不再提供功能更新、Bug 修复或 Pull Request 审核
> - 现有 Issues 将被关闭，仓库即将归档
> - 如果你希望继续开发，欢迎 Fork 本仓库自行维护

一个全屏的 Coze AI 聊天客户端，基于 React、TypeScript 和 Vite 构建。

CozeOnDesk 将字节跳动 Coze 平台的官方 Web Chat SDK 包装成全屏网页应用：配置好 Bot ID 与个人访问令牌（PAT），即可在铺满窗口的聊天界面中与任意 Coze 智能体对话，并支持管理多套智能体配置、一键切换。

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Maintenance](https://img.shields.io/badge/Maintained%3F-no-red?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 功能特性

- 🤖 **全屏智能体聊天** —— 基于官方 Coze Web Chat SDK，聊天窗口铺满整个页面，随窗口尺寸自动调整
- 🔑 **灵活认证** —— 支持 PAT Token 认证（含刷新回调）与未认证（unauth）模式
- 🗂️ **多套智能体配置管理** —— 通过设置面板保存 / 编辑 / 激活 / 删除多套配置（Bot ID、Token、User ID、昵称），存储在浏览器 localStorage 中
- 🌗 **浅色 / 深色主题** —— 自动跟随系统 `prefers-color-scheme`
- 📱 **窄屏适配** —— 设置面板在 ≤768px 宽度下自适应
- 🧪 **测试配套** —— 配备 Vitest 单元测试与 Playwright E2E 冒烟测试

## 快速开始

### 前置要求

- Node.js 18+
- npm

### 安装与启动

```bash
npm install
npm run dev
```

打开 <http://localhost:5173>（开发端口固定为 5173，见 `vite.config.ts` 的 `strictPort`）。

Windows 用户也可以运行仓库根目录的 `start-dev.bat` 一键启动：它会自动探测包管理器、等待开发服务器就绪后打开浏览器。

## 配置

### 获取 Bot ID 与 PAT

- **Bot ID**：登录 Coze 平台（www.coze.com / www.coze.cn），找到你的 Bot，在 Bot 详情页或编辑器地址栏中获取。
- **PAT（个人访问令牌）**：在 Coze 平台的账号 / 开发者令牌管理页面创建，形如 `pat_...`。具体入口随平台版本变化，请以官方文档为准。

### 配置来源与优先级

应用按以下顺序读取配置（见 `src/index.tsx` 的 `loadDefaultConfig`）：

1. **激活配置**：localStorage 中的 `coze.active_bot_id`（在设置面板点击「使用」，或点击落地页上的智能体按钮后写入）
2. **配置列表中的第一条**：localStorage 中的 `coze.configs`
3. **URL 查询参数**：`?bot_id=...&token=...`
4. **环境变量**：`VITE_COZE_BOT_ID` / `VITE_COZE_TOKEN`

> ⚠️ 注意：只要 localStorage 中存在激活配置或任何已保存的配置，URL 参数与环境变量就**不会生效**。想临时用 URL 参数测试，请在无痕窗口中打开页面，或先清空配置列表。

### 使用设置面板

点击页面右上角的齿轮按钮打开「智能体配置」面板（聊天窗口打开时该按钮会自动隐藏）：

- 填写：配置名称、Bot ID、Token、User ID、昵称（User ID 与昵称可选，用于会话标识与展示）
- Token 输入框支持密文 / 明文切换显示
- 点击「保存」后页面自动重载并应用新配置
- 面板下方的「已保存的配置」列表支持 **使用 / 编辑 / 删除** 操作

落地页（首页）会列出已保存智能体的按钮，点击即可将其设为激活配置并重载。

所有配置均存储在浏览器 localStorage 中，安全提示见下文。

### 环境变量（.env.local）

在项目根目录创建 `.env.local`：

```env
VITE_COZE_BOT_ID=your-bot-id
VITE_COZE_TOKEN=your-pat-token
```

`.env.local` 已被 `.gitignore` 排除，不会被提交到仓库。

### URL 参数

```
http://localhost:5173/?bot_id=YOUR_BOT_ID&token=YOUR_PAT
```

## 开发说明

聊天界面由官方 Coze Web Chat SDK 渲染（`index.html` 通过 CDN 加载 SDK 脚本，全局变量 `CozeWebSDK`，挂载到 `#coze-chat-container`）。本项目主要负责配置管理、全屏布局与若干 UI 修正。

| 路径 | 职责 |
| --- | --- |
| `src/auth/token.ts` | `TokenManager` / `StaticTokenProvider`：token 获取、缓存与刷新；支持 `token` 与 `unauth` 两种认证模式 |
| `src/chat/client.ts` | `ChatClient`：初始化 SDK 的 `WebChatClient`，处理全屏布局、token 刷新回调与窗口自适应；对外提供 `init()` / `end()` |
| `src/index.tsx` | 应用入口：加载配置、绑定设置面板事件，并执行若干 UI 修正（助手按钮居中、图标修复、停止按钮文案改为「停止响应」等） |
| `src/App.tsx` | 落地页组件：Tiles 背景动画 + 品牌展示 + 智能体按钮列表 |
| `src/conversation/store.ts` | 对话存储（预留桩，尚未实现持久化） |
| `src/types/coze-web-sdk.d.ts` | `CozeWebSDK` 的全局类型声明 |

## 项目结构

```
.
├── index.html                # 页面骨架：全屏布局、设置面板 UI、SDK CDN 加载
├── src/
│   ├── auth/token.ts         # 认证与 token 管理
│   ├── chat/client.ts        # 聊天客户端
│   ├── components/ui/        # UI 组件（Tiles 背景等）
│   ├── conversation/         # 对话存储（预留）
│   ├── lib/utils.ts          # cn() 等通用工具
│   ├── types/                # 类型声明
│   ├── App.tsx               # 落地页组件
│   ├── index.tsx             # 应用入口
│   └── index.css             # 全局样式
├── tests/
│   ├── unit/                 # Vitest 单元测试
│   └── e2e/                  # Playwright E2E 测试
├── vite.config.ts            # 构建配置（@ 别名、端口 5173）
├── tailwind.config.js / postcss.config.js
├── vitest.config.ts / playwright.config.ts
├── start-dev.bat             # Windows 一键启动脚本
└── package.json
```

## 测试

```bash
npm run test          # Vitest 单元测试
npm run coverage      # 单元测试 + 覆盖率报告（仅 tests/unit/**）
npm run test:e2e      # Playwright E2E（首次需先 npx playwright install）
```

## 构建与部署

```bash
npm run build         # 产出 dist/（含 sourcemap）
npm run preview       # 预览生产构建（端口 5173）
```

这是一个纯前端应用，所有配置都在浏览器端完成，无需后端。构建后将 `dist/` 部署到任意静态托管（Vercel、Netlify、Nginx 等）即可。

## 安全说明

- Token 以**明文**存储在浏览器 localStorage 中：请勿在公共或共享电脑上保存敏感配置
- 通过 URL 查询参数传递 token 会使其进入浏览器历史与服务器日志，建议仅用于本地 / 临时场景
- `.env.local` 等本地环境变量文件已被 `.gitignore` 排除
- 若 token 疑似泄露，请在 Coze 平台及时撤销并重新生成

## 贡献

欢迎提交 Issue 与 Pull Request。提交前请确保 `npm run test` 通过；涉及界面改动时请一并运行 E2E 测试。

## 许可证

本项目基于 MIT 许可证开源。
