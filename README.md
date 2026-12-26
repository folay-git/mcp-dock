# MCP Dock

[中文](README_CN.md) · [Website and guides](https://mcp.folay.top) · [Release notes](https://github.com/folay-git/mcp-dock/releases) · [Report an issue](https://github.com/folay-git/mcp-dock/issues/new/choose)

MCP Dock manages MCP servers and AI skills across desktop clients. Use it to browse catalogs, install or sync configurations, test servers in Inspector, and roll back configuration changes.

## Download

**[Latest release](https://github.com/folay-git/mcp-dock/releases/latest).** Install notes and the current download status are on the [official website](https://mcp.folay.top).

| Platform | Download |
|----------|----------|
| macOS (Apple Silicon) | [MCP.Dock-1.5.0-arm64.dmg](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock-1.5.0-arm64.dmg) |
| macOS (Intel) | [MCP.Dock-1.5.0.dmg](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock-1.5.0.dmg) |
| Windows | [Installer](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock.Setup.1.5.0.exe) · [Portable](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock.1.5.0.exe) |
| Linux (x64) | [AppImage](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock-1.5.0.AppImage) · [.deb](https://github.com/folay-git/mcp-dock/releases/latest/download/mcp-dock_1.5.0_amd64.deb) |
| Linux (ARM64) | [AppImage](https://github.com/folay-git/mcp-dock/releases/latest/download/MCP.Dock-1.5.0-arm64.AppImage) · [.deb](https://github.com/folay-git/mcp-dock/releases/latest/download/mcp-dock_1.5.0_arm64.deb) |

Homebrew (macOS): `brew install --cask folay-git/tap/mcp-dock`

The macOS builds are ad-hoc signed and **not notarized by Apple**, and the Windows builds are **not code-signed**, so the system may block or warn on first launch. See the [install guide](https://mcp.folay.top/guides/install).

- Already using MCP Dock 1.4.0 or earlier? The built-in updater of those versions points to an update source that no longer exists, so it cannot update itself to this version. Download it from the table above and install it over the old app; your configuration is kept.

## Supported MCP clients

Cursor, VS Code, Claude Code, Claude Desktop, Codex CLI, GitHub Copilot CLI, Devin CLI, Devin Desktop (Windsurf), Zed, TRAE, TRAE CN, Kiro, OpenCode, JetBrains, Antigravity, OpenClaw, Rovo CLI (beta). Rovo CLI supports global MCP configuration with stdio, HTTP and SSE. A **client** is the app that uses a server. To request a new client integration, [open a feature request](https://github.com/folay-git/mcp-dock/issues/new/choose); don't submit a server manifest for the client itself.

## Contribute to the Store

Follow the [contribution guide](community-registry/README.md) to propose a server or skill. Pull requests here are for catalog metadata and public docs; merging a manifest neither installs it on users' computers nor certifies the publisher.

## Troubleshooting

Installed configurations are stored locally. Fetching catalog updates and using remote servers requires a network connection. The app data folder is `~/.mcp-dock/` (Windows: `%USERPROFILE%\.mcp-dock\`). Uninstalling the app doesn't remove configuration previously written to your clients. For a problem, report the app version, OS, affected client and redacted error via [Issues](https://github.com/folay-git/mcp-dock/issues/new/choose).

## Source and license

This is the public distribution and contribution hub, not the source of the current desktop binary. The [historical Community Edition](https://github.com/folay-git/mcp-dock/tree/d87d009cc7cd13b198da77fa892e140613e2bd99) remains available with its original MIT license and contributor history. To propose a change to the current app, open an issue rather than patching that archived edition. See the [repository license](LICENSE) and the [Model Context Protocol](https://modelcontextprotocol.io/).
