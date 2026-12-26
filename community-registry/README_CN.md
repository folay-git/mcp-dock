# 提交 Server 或 Skill

[English](README.md) · [Server 模板](servers/_template.json) · [Skill 模板](skills/_template.json)

以 `main` 为目标发 PR。复制对应模板，在同一目录中新建 JSON，例如 `my-server.json`。下划线开头的模板不会入库。只提交元数据，不提交安装器、脚本、凭据或整套应用。

| 要提交什么 | PR 要提供什么 | 如何收录 |
|---|---|---|
| MCP Server | [Server 清单](../schemas/server.schema.json)、公开 GitHub 源码，以及已发布包的确切版本或公开 HTTPS 端点文档 | 独立条目经审查并成功执行社区同步后才会标记为 **Community**；维护者可单独运行，无需重新扫描官方 MCP Registry。与官方条目同 ID 时，以官方为准，社区 PR 不能覆盖它，也不能授予认证。 |
| Skill | [Skill 清单](../schemas/skill.schema.json)、上游 GitHub 仓库、分支及实际包含 `SKILL.md` 的目录 | PR 是收录建议。Skills 商店独立筛选和扫描来源，仅合入这份清单不会自动上架。 |
| 客户端适配 | [提功能建议](https://github.com/folay-git/mcp-dock/issues/new/choose)，附厂商的 MCP 客户端配置文档 | 属于应用功能，不是可安装的 Server。 |

## Server 提交前检查

每份 Server 清单最大 64 KiB，按 UTF-8 字节计算，文件名使用小写。npm 包须填写完整版本号（如 1.2.3）。图标可留空，或使用 avatars.githubusercontent.com、raw.githubusercontent.com 上的 HTTPS 地址。

- 使用稳定的小写反域名 ID，附发布者仓库和包或端点的官方文档。本地包采用 stdio，npm、PyPI、OCI 对应 npx、uvx、docker。纯远程条目可不填 `packages`，选择 SSE 或 streamable HTTP。不接受任意命令或非空的包参数、运行时参数。
- 说明需要的配置项、权限及副作用；凭据标记为私密，不提供实际值、默认密钥或特权请求头。不填本机或私网地址，不在 URL 中带凭据，不提交要求审核者执行的代码。
- CI 只校验清单格式；维护者还会核实发布主体、包与版本、权限和重名。通过 CI 或出现在目录中并不等于安全认证，也不会自动安装或读取用户凭据。

已有官方条目请到上游更正，不在这里覆盖。新条目合入 PR 和发布商店目录是两个步骤。
