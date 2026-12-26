# MCP Dock

[English](README.md) · [官网和使用指南](https://mcp.folay.top) · [更新日志](https://github.com/folay-git/mcp-dock/releases) · [反馈问题](https://github.com/folay-git/mcp-dock/issues/new/choose)

MCP Dock 用于跨客户端管理 MCP Server 和 AI Skills。你可以浏览目录、安装和同步配置，用 Inspector 测试 Server，或回滚配置变更。

## 下载安装

**[最新版本](https://github.com/folay-git/mcp-dock/releases/latest)。** 安装说明和当前下载状态见[官方网站](https://mcp.folay.top)。

| 平台 | 下载 |
|------|------|
| macOS（Apple 芯片） | [MCP.Dock-1.5.0-arm64.dmg](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock-1.5.0-arm64.dmg) |
| macOS（Intel） | [MCP.Dock-1.5.0.dmg](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock-1.5.0.dmg) |
| Windows | [安装版](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock.Setup.1.5.0.exe) · [便携版](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock.1.5.0.exe) |
| Linux（x64） | [AppImage](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock-1.5.0.AppImage) · [.deb](https://github.com/folay-git/mcp-dock/releases/latest/download/mcp-dock_1.5.0_amd64.deb) |
| Linux（ARM64） | [AppImage](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock-1.5.0-arm64.AppImage) · [.deb](https://github.com/folay-git/mcp-dock/releases/latest/download/mcp-dock_1.5.0_arm64.deb) |

Homebrew（macOS）：`brew install --cask folay-git/tap/mcp-dock`

macOS 版本使用 ad-hoc 签名，**未经 Apple 公证**；Windows 版本**未做代码签名**，首次打开时系统可能拦截或提示。详见[安装指南](https://mcp.folay.top/guides/install)。

- 已安装 1.4.0 或更早版本？这些版本内置的更新源已不存在，无法自行更新到本版本。请从上表下载并覆盖安装，配置会保留。

## 支持的 MCP 客户端

Cursor、VS Code、Claude Code、Claude Desktop、Codex CLI、GitHub Copilot CLI、Devin CLI、Devin Desktop (Windsurf)、Zed、TRAE、TRAE CN、Kiro、OpenCode、JetBrains、Antigravity、OpenClaw、Rovo CLI（测试版）。Rovo CLI 支持全局 MCP 配置及 stdio、HTTP、SSE 三种传输方式。客户端是使用 Server 的应用。如果要适配新的客户端，请[提交功能建议](https://github.com/folay-git/mcp-dock/issues/new/choose)，不要把客户端当成 Server 提交到商店。

## 向商店贡献

按[贡献指南](community-registry/README_CN.md)提交 Server 或 Skill。本仓库接收目录资料和公开文档的 PR。合入不会替用户安装，也不代表对发布者的安全认证。

## 常见问题

已安装的配置保存在本地，更新目录和使用远程 Server 需要联网。应用数据目录为 `~/.mcp-dock/`（Windows 为 `%USERPROFILE%\.mcp-dock\`）。卸载应用不会删除已经写入各客户端的配置。遇到问题时，请在 [Issues](https://github.com/folay-git/mcp-dock/issues/new/choose) 提供应用版本、系统版本、涉及的客户端及脱敏后的报错。

## 源码和许可

本仓库用于软件下载、用户反馈和社区贡献，不是当前桌面安装包的源码。[历史 Community Edition](https://github.com/folay-git/mcp-dock/tree/d87d009cc7cd13b198da77fa892e140613e2bd99) 保留了原 MIT 许可和贡献记录。建议改进现版应用时，请开 Issue，而不是修改旧版源码。另见[本仓库许可](LICENSE)和 [Model Context Protocol](https://modelcontextprotocol.io/)。
