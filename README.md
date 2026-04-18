# CozeOnDesk

A modern, feature-rich chat client for Coze AI, built with React, TypeScript, and Vite.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF?style=flat-square&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- 🤖 **Seamless Coze AI Integration** - Connect with Coze bots effortlessly
- 🔐 **Secure Authentication** - Token management with refresh capabilities
- 💬 **Real-time Chat** - Instant messaging with Coze bots
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🧪 **Comprehensive Testing** - Unit and E2E tests with high coverage
- 📦 **Modern Tech Stack** - React 18, TypeScript, Vite, Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/cozeondesk.git
   cd cozeondesk
   ```

2. Install dependencies
   ```bash
   npm install
   ```

### Development

Start the development server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production
```bash
npm run build
```

Preview the production build
```bash
npm run preview
```

## Configuration

### Runtime Configuration

You can configure the application using URL query parameters:

```
http://localhost:5173?bot_id=YOUR_BOT_ID&token=YOUR_PAT
```

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
VITE_COZE_BOT_ID=your-bot-id
VITE_COZE_TOKEN=your-pat-token
```

## Project Structure

```
.
├── src/
│   ├── auth/          # Authentication and token management
│   ├── chat/          # Chat client implementation
│   ├── components/    # React components
│   ├── conversation/  # Conversation state management
│   ├── lib/           # Utility functions
│   ├── types/         # TypeScript type definitions
│   ├── App.tsx        # Main application component
│   └── index.tsx      # Application entry point
├── tests/             # Test files
│   ├── e2e/           # End-to-end tests
│   └── unit/          # Unit tests
├── docs/              # Documentation
├── dist/              # Production build output
└── package.json       # Project dependencies and scripts
```

## Usage

### Basic Usage

```typescript
import { StaticTokenProvider, TokenManager } from './auth/token'
import { ChatClient } from './chat/client'

// Initialize token manager
const token = new TokenManager(new StaticTokenProvider('pat_xxx'))

// Create chat client
const client = new ChatClient(token, {
  botId: '7491495134312415266',
  language: 'en',
  title: 'Coze Bot'
})

// Initialize client
await client.init()

// Send message
await client.sendText('Hello')

// End conversation
await client.end()
```

### Chat Client Lifecycle

1. **Initialize**: `client.init()` - Sets up the chat connection
2. **Send Messages**: `client.sendText(text)` - Sends text messages to the bot
3. **Receive Messages**: `client.onMessage(handler)` - Listen for incoming messages
4. **End Conversation**: `client.end()` - Closes the chat connection

## Testing

### Unit Tests

Run unit tests with Vitest:

```bash
npm run test
```

Generate coverage report:

```bash
npm run coverage
```

### End-to-End Tests

Run E2E tests with Playwright:

```bash
# Install browsers (if not already installed)
npx playwright install

# Run tests
npm run test:e2e
```

## Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy the `dist/` directory to your preferred hosting service:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Nginx or Apache server

## Security

- Tokens are never hardcoded in the codebase
- All sensitive information is loaded from environment variables or URL parameters
- `.env*` files are included in `.gitignore` to prevent accidental commits
- Token refresh mechanism for enhanced security

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run tests: `npm run test && npm run test:e2e`
5. Commit your changes: `git commit -m 'Add some feature'`
6. Push to the branch: `git push origin feature/your-feature`
7. Submit a pull request

## License

MIT

## Acknowledgments

- [Coze AI](https://www.coze.com/) - For their amazing AI platform
- [React](https://react.dev/) - For the UI framework
- [TypeScript](https://www.typescriptlang.org/) - For type safety
- [Vite](https://vitejs.dev/) - For the build tool
- [Tailwind CSS](https://tailwindcss.com/) - For styling
- [Playwright](https://playwright.dev/) - For E2E testing
- [Vitest](https://vitest.dev/) - For unit testing

## Support

If you have any questions or issues, please open an issue on GitHub or contact us at [your-email@example.com](mailto:your-email@example.com).

---

# CozeOnDesk（中文版）

一个现代化、功能丰富的 Coze AI 聊天客户端，基于 React、TypeScript 和 Vite 构建。

## 功能特性

- 🤖 **无缝集成 Coze AI** - 轻松连接 Coze 机器人
- 🔐 **安全认证** - 支持令牌刷新的令牌管理
- 💬 **实时聊天** - 与 Coze 机器人即时通讯
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🧪 **全面测试** - 单元测试和端到端测试，覆盖率高
- 📦 **现代技术栈** - React 18、TypeScript、Vite、Tailwind CSS

## 快速开始

### 前置要求

- Node.js 18+ 
- npm 或 yarn

### 安装

1. 克隆仓库
   ```bash
   git clone https://github.com/yourusername/cozeondesk.git
   cd cozeondesk
   ```

2. 安装依赖
   ```bash
   npm install
   ```

### 开发

启动开发服务器
```bash
npm run dev
```

应用将在 `http://localhost:5173` 可用

### 构建

构建生产版本
```bash
npm run build
```

预览生产构建
```bash
npm run preview
```

## 配置

### 运行时配置

您可以使用 URL 查询参数配置应用：

```
http://localhost:5173?bot_id=YOUR_BOT_ID&token=YOUR_PAT
```

### 环境变量

在根目录创建 `.env.local` 文件，添加以下变量：

```env
VITE_COZE_BOT_ID=your-bot-id
VITE_COZE_TOKEN=your-pat-token
```

## 项目结构

```
.
├── src/
│   ├── auth/          # 认证和令牌管理
│   ├── chat/          # 聊天客户端实现
│   ├── components/    # React 组件
│   ├── conversation/  # 会话状态管理
│   ├── lib/           # 工具函数
│   ├── types/         # TypeScript 类型定义
│   ├── App.tsx        # 主应用组件
│   └── index.tsx      # 应用入口点
├── tests/             # 测试文件
│   ├── e2e/           # 端到端测试
│   └── unit/          # 单元测试
├── docs/              # 文档
├── dist/              # 生产构建输出
└── package.json       # 项目依赖和脚本
```

## 使用方法

### 基本用法

```typescript
import { StaticTokenProvider, TokenManager } from './auth/token'
import { ChatClient } from './chat/client'

// 初始化令牌管理器
const token = new TokenManager(new StaticTokenProvider('pat_xxx'))

// 创建聊天客户端
const client = new ChatClient(token, {
  botId: '7491495134312415266',
  language: 'zh',
  title: 'Coze 机器人'
})

// 初始化客户端
await client.init()

// 发送消息
await client.sendText('你好')

// 结束会话
await client.end()
```

### 聊天客户端生命周期

1. **初始化**：`client.init()` - 设置聊天连接
2. **发送消息**：`client.sendText(text)` - 向机器人发送文本消息
3. **接收消息**：`client.onMessage(handler)` - 监听传入消息
4. **结束会话**：`client.end()` - 关闭聊天连接

## 测试

### 单元测试

使用 Vitest 运行单元测试：

```bash
npm run test
```

生成覆盖率报告：

```bash
npm run coverage
```

### 端到端测试

使用 Playwright 运行端到端测试：

```bash
# 安装浏览器（如果尚未安装）
npx playwright install

# 运行测试
npm run test:e2e
```

## 部署

1. 构建应用：
   ```bash
   npm run build
   ```

2. 将 `dist/` 目录部署到您首选的托管服务：
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Nginx 或 Apache 服务器

## 安全

- 令牌从未硬编码到代码库中
- 所有敏感信息均从环境变量或 URL 参数加载
- `.env*` 文件已包含在 `.gitignore` 中，防止意外提交
- 令牌刷新机制增强安全性

## 贡献

欢迎贡献！请随时提交 Pull Request。

### 开发工作流

1. Fork 仓库
2. 创建功能分支：`git checkout -b feature/your-feature`
3. 进行更改
4. 运行测试：`npm run test && npm run test:e2e`
5. 提交更改：`git commit -m 'Add some feature'`
6. 推送到分支：`git push origin feature/your-feature`
7. 提交拉取请求

## 许可证

MIT

## 致谢

- [Coze AI](https://www.coze.com/) - 感谢他们出色的 AI 平台
- [React](https://react.dev/) - UI 框架
- [TypeScript](https://www.typescriptlang.org/) - 类型安全
- [Vite](https://vitejs.dev/) - 构建工具
- [Tailwind CSS](https://tailwindcss.com/) - 样式框架
- [Playwright](https://playwright.dev/) - 端到端测试
- [Vitest](https://vitest.dev/) - 单元测试

## 支持

如果您有任何问题或问题，请在 GitHub 上打开一个 issue 或通过 [your-email@example.com](mailto:your-email@example.com) 联系我们。

---

使用 ❤️ 构建 by [Your Name/Team](https://github.com/yourusername)