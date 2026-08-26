# Mission: 构建可复用的 Svelte 后台框架与组件库

## Why
把当前仓库发展成一套能被多个真实后台应用持续复用、演进和发布的工程系统。目标不是仿制 Vben Admin 的页面，而是掌握它背后的产品分层，并用 Svelte 5、SvelteKit 与 shadcn-svelte 建立自己的稳定实现。

## Success looks like
- 能判断一项能力应该属于 `core`、`ui`、`admin` 还是具体应用，并解释依赖方向
- 能实现主题、偏好、请求、权限、菜单、标签页和国际化等后台基础能力
- 能开发、测试并通过 npm 包或 shadcn-svelte Registry 交付组件
- 能用组件库组装一个可部署的后台应用，并用文档站和 Playground 持续验收
- 能维护清晰的公共 API、版本策略和消费者升级路径

## Constraints
- 基于当前 pnpm workspace 与现有 `packages/*`、`apps/*` 目录推进
- 默认使用 Svelte 5、SvelteKit、TypeScript、Tailwind CSS 4 和 shadcn-svelte
- 学习材料使用中文，保存在 `apps/learn-docs`
- 每课只解决一个紧凑问题，并通过当前仓库里的真实练习形成反馈闭环

## Out of scope
- 逐行移植 Vben Admin 的 Vue 实现
- 一次性复制 Vben Admin 的全部功能和目录复杂度
- 开发具体业务后台、业务 API 或服务端权限系统
