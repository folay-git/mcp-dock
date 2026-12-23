import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { ConfigManager } from '../main/config-manager';

vi.mock('electron', () => ({ app: {} }));

describe('Rovo CLI MCP configuration', () => {
  let home: string;
  let manager: ConfigManager;
  let file: string;

  beforeEach(async () => {
    home = await fs.mkdtemp(path.join(os.tmpdir(), 'dock-rovo-'));
    vi.spyOn(os, 'homedir').mockReturnValue(home);
    manager = new ConfigManager();
    file = path.join(home, '.rovo', 'mcp.json');
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await fs.rm(home, { recursive: true, force: true });
  });

  it('creates the user configuration and maps stdio without mutating the source', async () => {
    expect(manager.getConfigPath('rovo-cli')).toBe(file);
    const server = { command: 'sample', args: ['test'], env: { MODE: 'local' } };
    const result = await manager.installServer('local', server, ['rovo-cli']);
    expect(result.success).toEqual(['rovo-cli']);
    expect(JSON.parse(await fs.readFile(file, 'utf8'))).toEqual({
      mcpServers: { local: { ...server, transport: 'stdio' } },
    });
    expect(server).not.toHaveProperty('transport');
  });

  it('preserves the transport supplied by the desktop remote installer', async () => {
    const remote = { url: 'https://example.org/events', transport: 'sse' as const };
    await manager.installServer('events', remote, ['rovo-cli']);
    expect(JSON.parse(await fs.readFile(file, 'utf8')).mcpServers.events).toEqual(remote);
    const all = await manager.getAllInstalledServers();
    expect(all.byClient['rovo-cli'].events.type).toBe('sse');
    expect(all.servers.events.clients).toEqual(['rovo-cli']);
  });

  it('round trips remote transports and preserves unrelated settings on removal', async () => {
    await fs.mkdir(path.dirname(file));
    const events = { url: 'https://example.org/events', transport: 'sse', enable_instructions: true };
    const local = { command: 'legacy', args: [] };
    const original = { custom: true, mcpServers: { events, local } };
    await fs.writeFile(file, JSON.stringify(original));
    const remote = { url: 'https://example.org/mcp', headers: { 'X-Test': 'test' } };
    await manager.updateServer('remote', { ...remote, type: 'streamable-http' }, 'rovo-cli');
    expect(JSON.parse(await fs.readFile(file, 'utf8'))).toEqual({
      custom: true, mcpServers: { events, local, remote: { ...remote, transport: 'http' } },
    });
    const servers = await manager.getInstalledServers('rovo-cli');
    expect(servers.remote).toEqual({ ...remote, type: 'http' });
    expect(servers.events.type).toBe('sse');
    await manager.uninstallServer('remote', ['rovo-cli']);
    expect(JSON.parse(await fs.readFile(file, 'utf8'))).toEqual(original);
  });
});
