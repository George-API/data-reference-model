// Runs the API server (watch mode) and the Vite dev server together.
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:net';

const API_PORT = Number(process.env.PORT ?? 4317);

// Fail fast with a clear message when an earlier server still holds the API port.
const free = await new Promise((resolve) => {
  const probe = createServer()
    .once('error', () => resolve(false))
    .once('listening', () => probe.close(() => resolve(true)))
    .listen(API_PORT, '127.0.0.1');
});
if (!free) {
  console.error(
    `Port ${API_PORT} is already in use, probably by an earlier \`npm run dev\` or \`npm start\`.\n` +
      `Stop that process, or run on another port: PORT=4318 npm run dev`,
  );
  process.exit(1);
}

const opts = { stdio: 'inherit', shell: true };
const procs = [
  spawn('npx tsx watch server/main.ts', { ...opts, env: { ...process.env, DRM_DEV: '1' } }),
  spawn('npx vite', opts),
];

// With shell: true, kill() on Windows ends only the cmd.exe wrapper and orphans the
// servers beneath it, which then hold their ports. Kill the whole tree instead.
const kill = (p) => {
  if (p.exitCode !== null || !p.pid) return;
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(p.pid), '/T', '/F'], { stdio: 'ignore' });
  else p.kill();
};
const stop = () => procs.forEach(kill);
process.on('SIGINT', () => { stop(); process.exit(0); });
process.on('SIGTERM', () => { stop(); process.exit(0); });
procs.forEach((p) => p.on('exit', (code) => { if (code) { stop(); process.exit(code); } }));
