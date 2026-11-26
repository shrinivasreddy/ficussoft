import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Keep local tooling state inside the project, including in restricted workspaces.
const cli = fileURLToPath(new URL('../node_modules/wrangler/bin/wrangler.js', import.meta.url));
const child = spawn(process.execPath, [cli, 'dev', '--config', 'dist/server/wrangler.json', '--local', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: {
    ...process.env,
    WRANGLER_SEND_METRICS: 'false',
    WRANGLER_WRITE_LOGS: 'false',
    WRANGLER_LOG_PATH: '.wrangler/logs',
    MINIFLARE_REGISTRY_PATH: '.wrangler/registry',
    WRANGLER_REGISTRY_PATH: '.wrangler/registry',
  },
});
child.on('error', (error) => { console.error(error); process.exitCode = 1; });
child.on('exit', (code) => { process.exitCode = code ?? 1; });
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}

