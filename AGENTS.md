## Svelte 官方 MCP

Codex 已配置官方 Svelte MCP 服务器 `svelte`，用于 Svelte 5、SvelteKit、Svelte CLI 和相关迁移/调试任务。处理 Svelte 相关问题时，优先使用该 MCP 的官方文档和静态分析结果，不要只依赖记忆。

可用工具及规则：

- `list-sections`：遇到 Svelte 或 SvelteKit 相关任务时优先使用，用来发现可用文档章节，并根据 `use_cases` 判断哪些章节与当前任务相关。
- `get-documentation`：在分析 `list-sections` 返回结果后，拉取当前任务需要的全部相关章节；该工具内容较重，只获取确实相关的章节。
- `svelte-autofixer`：每次编写或修改 Svelte 组件、Svelte 模块、SvelteKit 页面或相关片段后都要使用。若返回 issues 或 suggestions，修复后再次调用，直到没有问题或建议。
- `playground-link`：只在代码没有写入用户项目文件、且用户明确同意生成 Playground 链接后使用；项目内文件改动不生成 Playground 链接。

如果客户端支持 MCP Prompt，Svelte 相关任务优先使用 `svelte-task` Prompt 来组织工具调用。

## Svelte 项目习惯

- 默认面向 Svelte 5 和 SvelteKit，优先使用 runes、现代事件属性写法和官方推荐 API。
- 修改已有项目时，先检查项目本身的 `package.json`、`svelte.config.*`、`vite.config.*`、组件风格和本地封装，再决定实现方式。
- 修改 Svelte 项目文件后，尽量运行项目已有检查命令，例如 `pnpm check`、`npm run check` 或仓库文档指定的验证命令。
