# Contribute a server or a skill

[中文](README_CN.md) · [Server template](servers/_template.json) · [Skill template](skills/_template.json)

Open a PR against `main`. Copy one template to a **new** JSON file in the same directory. Use a descriptive filename such as `my-server.json`; underscore-prefixed templates are not catalog entries. Submit metadata, not a binary, installer script, private key, or an entire application.

| What you are sharing | What to include | How it reaches the Store |
|---|---|---|
| MCP server | [Server manifest](../schemas/server.schema.json), public GitHub source, exact published npm/PyPI/OCI package version or a documented public HTTPS endpoint | Reviewed standalone entries can appear as **Community** after a successful independent community sync. The maintainer can run this without rescanning the official MCP Registry. An official entry with the same ID wins; the PR cannot overwrite it or grant verified status. |
| Skill | [Skill manifest](../schemas/skill.schema.json), upstream GitHub repository, branch and directory containing a real `SKILL.md` | This is a nomination for review. The Skills catalog uses its own source selection and scanning; a merged manifest alone does not publish a skill. |
| Client integration | Open a [feature request](https://github.com/folay-git/mcp-dock/issues/new/choose) with the vendor's MCP client configuration docs | A change to the app, not an installable server listing. |

## Server checklist

Each server manifest is limited to 64 KiB (UTF-8). Use a lowercase filename. Include all three version components for npm (e.g. 1.2.3). Omit the icon or use an HTTPS URL on avatars.githubusercontent.com or raw.githubusercontent.com.

- Use a stable lowercase reverse-domain ID and provide the publisher's repository and package or endpoint documentation. For local packages use stdio and the matching runner: npm/npx, PyPI/uvx, OCI/docker. Remote-only manifests may omit `packages` and use SSE or streamable HTTP. Do not add arbitrary commands or runtime/package arguments.
- Declare inputs by name, explain permissions and side effects, and mark credentials as secret. No credential values, secret defaults, or privileged headers. Do not include localhost/private addresses, secrets in URLs, or custom code to be run by reviewers.
- Schema checks catch structural mistakes; maintainers verify ownership, package identity/version, permissions and conflicts. Do not assume that passing CI or appearing in the Store makes an entry safe. No automatic install or access to a user's credentials.

Already listed upstream? Correct its source record instead of submitting an override. For a new community server, merging the PR and publishing the catalog are separate steps.
