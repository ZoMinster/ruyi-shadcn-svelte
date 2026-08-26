# Svelte 后台框架与组件库学习资料

## Knowledge

- [SvelteKit：Packaging](https://svelte.dev/docs/kit/packaging)
  Svelte 组件库的官方打包契约，涵盖 `@sveltejs/package`、exports、类型声明、依赖和发布。用于：设计 `packages/ui` 与 `packages/admin` 的公共 API。
- [SvelteKit：State management](https://svelte.dev/docs/kit/state-management)
  官方 SSR 状态边界与 context 指南。用于：避免后台会话、偏好和权限状态在服务端跨请求泄漏。
- [Svelte：Context](https://svelte.dev/docs/svelte/context)
  Svelte 5 `createContext` 与响应式上下文的官方说明。用于：实现每棵应用组件树独立的 admin runtime。
- [Svelte：Testing](https://svelte.dev/docs/svelte/testing)
  官方单元、组件和端到端测试分层。用于：为基础组件、状态内核和完整后台流程选择正确测试层级。
- [shadcn-svelte：Registry 入门](https://shadcn-svelte.com/docs/registry/getting-started)
  自建 Registry、构建产物和 CLI 安装流程。用于：设计源码分发管道。
- [shadcn-svelte：registry.json](https://shadcn-svelte.com/docs/registry/registry-json)
  Registry 清单和别名转换的权威 schema。用于：维护 Registry 的单一元数据源。
- [shadcn-svelte：components.json](https://shadcn-svelte.com/docs/components-json)
  消费者项目的样式、图标、路径别名和 Registry 配置。用于：验证组件安装到不同项目时是否仍然正确。
- [Bits UI：Introduction](https://www.bits-ui.com/docs)
  shadcn-svelte 下层无样式、可访问组件原语的设计依据。用于：区分交互原语与视觉封装的职责。
- [WAI-ARIA Authoring Practices：Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)
  常见复合控件的语义、键盘交互与焦点模型。用于：审查组件行为，不能把示例代码直接视为生产级组件库。
- [Vben Admin：基础概念](https://doc.vben.pro/guide/essentials/concept.html)
  Vben 对 monorepo、应用和包的官方定义。用于：学习其产品拓扑，而不是照抄 Vue 代码。
- [Vben Admin：当前工作区清单](https://github.com/vbenjs/vue-vben-admin/blob/main/vben-admin.code-workspace)
  Vben 当前 `apps`、`internal`、`packages/@core` 和 `packages/effects` 的真实模块分布。用于：研究成熟项目如何拆分基础能力与组合能力。
- [Vben Admin：路由和菜单](https://doc.vben.pro/guide/essentials/route.html)
  路由元数据、菜单、标签页与权限的官方契约。用于：后续设计框架无关的 route meta 模型。
- [Vben Admin：权限](https://doc.vben.pro/guide/in-depth/access.html)
  前端、后端和混合权限模式。用于：后续拆分权限计算内核与 Svelte 渲染适配器。

## Wisdom (Communities)

- [Svelte 官方 Discord](https://svelte.dev/chat)
  适合核实 Svelte 5、SvelteKit SSR 和组件库 API 的真实使用经验。
- [Vben Admin Discussions](https://github.com/vbenjs/vue-vben-admin/discussions)
  适合观察框架维护者与使用者在多应用、升级和功能边界上的实际取舍。
- [shadcn-svelte GitHub Discussions](https://github.com/huntabyte/shadcn-svelte/discussions)
  适合验证 Registry、组件组合和 CLI 消费端遇到的真实问题。

## Gaps

- 当前尚未确定最终发布目标：仅 workspace 内复用、发布 npm，还是同时维护公共 Registry。
- 当前尚未通过练习确认学习者对 Svelte 5 runes、SvelteKit SSR、TypeScript 包导出和组件测试的熟练度。
