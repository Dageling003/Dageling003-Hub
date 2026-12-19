# Dageling003-Hub

一个基于 Vue 3 + Vite 构建的个人网址导航 / Hub 站点。前台提供可搜索、可按分类与标签筛选的站点卡片墙，后台提供站点、分类与设置的集中管理，支持亮色 / 暗色主题与键盘快捷操作。

## 功能特性

- **站点导航**：卡片式展示常用站点，支持名称、描述、标签的全文检索
- **分类与标签筛选**：按分类切换、按标签过滤，条件可组合、可重置
- **键盘快捷操作**：数字键 `1`–`9` 直接打开对应站点，任意可打印字符自动聚焦搜索框
- **主题切换**：亮色 / 暗色双主题，偏好本地持久化
- **后台管理**：仪表盘、站点管理、分类管理、系统设置（`/admin`）
- **登录与 404**：独立登录页与 404 兜底页，路由未匹配自动跳转 `/404`
- **代码规范**：ESLint + Prettier 统一代码风格与自动格式化

## 技术栈

| 分类 | 技术 | 版本 |
| --- | --- | --- |
| 运行时 | Node.js | v26.14.0 |
| 包管理器 | pnpm | 12.30.1 |
| 构建工具 | Vite | 8.4.x |
| 框架 | Vue 3 | 3.5.47 |
| 路由 | vue-router | 5.7.5 |
| 状态管理 | Pinia | 4.1.1 |
| DevTools | @vue/devtools-api | 8.2.1 |
| CSS 框架 | Tailwind CSS | 4.3.5 |
| 图标库 | Heroicons (@heroicons/vue) | 2.2.0 |
| 代码检查 | ESLint | 10.17.0 |
| 代码格式化 | Prettier | 3.10.3 |

## 环境要求

- Node.js >= 26（当前使用 v26.14.0）
- pnpm >= 12（当前使用 12.30.1）

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器（默认 http://localhost:5173，自动打开浏览器）
pnpm dev

# 生产构建，产物输出到 dist/
pnpm build

# 本地预览构建产物
pnpm preview
```

## 常用命令

```bash
pnpm dev          # 启动开发服务器
pnpm build        # 生产构建
pnpm preview      # 预览构建产物
pnpm lint         # ESLint 检查代码
pnpm lint:fix     # ESLint 检查并自动修复
pnpm format       # Prettier 格式化全部文件
```

## 项目结构

```
src/
├── assets/            # 静态资源
├── components/        # 组件
│   ├── admin/         # 后台业务组件
│   ├── common/        # 通用组件
│   ├── front/         # 前台业务组件
│   └── nav/           # 导航组件（SearchBox / CategoryTabs / TagList / SiteGrid）
├── hooks/             # 组合式函数（useAuth / useSearch / useTheme）
├── layouts/           # 布局（FrontLayout / AdminLayout / BlankLayout）
├── router/            # 路由配置
├── store/             # Pinia 状态管理
│   └── modules/       # user / sites / categories
├── utils/             # 工具函数（format / request / theme / validate）
├── views/             # 页面
│   ├── admin/         # 后台页面（dashboard / sites / categories / settings）
│   ├── front/         # 前台首页
│   ├── login/         # 登录页
│   └── not-found/     # 404 页面
├── App.vue            # 根组件
├── main.js            # 应用入口
└── style.css          # 全局样式（Tailwind + 暗色模式配置）
```

## 路由概览

| 路径 | 页面 | 布局 |
| --- | --- | --- |
| `/` | 前台首页 | FrontLayout |
| `/admin` | 后台（重定向到 `/admin/dashboard`） | AdminLayout |
| `/admin/dashboard` | 仪表盘 | AdminLayout |
| `/admin/sites` | 站点管理 | AdminLayout |
| `/login` | 登录 | BlankLayout |
| `/404` | 页面未找到 | BlankLayout |

## 环境变量与代理

环境变量以 `VITE_` 为前缀。开发服务器代理配置示例（见 `vite.config.js`，当前已注释，按需启用）：

```env
VITE_API_BASE=http://localhost:8080
```

启用后，`/api` 请求会被转发到 `VITE_API_BASE` 指向的地址。

## 脚手架来源

项目由 Vite 官方 Vue 模板创建：

```bash
pnpm create vite dageling003-hub --template vue
```
