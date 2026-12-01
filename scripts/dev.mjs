// Runs the API server (watch mode) and the Vite dev server together.
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:net';

// Default settings: the API on 4317 and the web app on 5173 (vite.config.ts, strictPort), unless PORT is set for the API.
const API_PORT = Number(process.env.PORT ?? 4317);
const WEB_PORT = 5173;

/** True when nothing listens on the port, on IPv4 or IPv6 (Vite binds localhost, which may be either). */
const isFree = (port, host) =>
  new Promise((resolve) => {
    const probe = createServer()
      .once('error', (e) => resolve(e.code === 'EADDRNOTAVAIL')) // no such interface: nothing can hold it there
      .once('listening', () => probe.close(() => resolve(true)))
      .listen(port, host);
  });

/** The process id holding a port, where the platform can say (Windows netstat), for a precise message. */
const holder = (port) => {
  if (process.platform !== 'win32') return null;
  const out = spawnSync('netstat', ['-ano'], { encoding: 'utf8' }).stdout ?? '';
  const line = out.split('\n').find((l) => /LISTENING/.test(l) && new RegExp(`:${port}\\s`).test(l));
  return line?.trim().split(/\s+/).at(-1) ?? null;
};

// Fail fast with a clear message when an earlier server still holds either port, rather than drifting to another.
const busy = [];
for (const [name, port, hosts] of [
  ['API', API_PORT, ['127.0.0.1']],
  ['web app', WEB_PORT, ['127.0.0.1', '::1']],
]) {
  const free = (await Promise.all(hosts.map((h) => isFree(port, h)))).every(Boolean);
  if (!free) busy.push({ name, port, pid: holder(port) });
}
if (busy.length) {
  for (const b of busy) console.error(`Port ${b.port} (${b.name}) is already in use${b.pid ? ` by process ${b.pid}` : ''}, probably by an earlier \`npm run dev\` or \`npm start\`.`);
  const pids = busy.map((b) => b.pid).filter(Boolean);
  console.error(pids.length && process.platform === 'win32' ? `Stop it with: taskkill /PID ${[...new Set(pids)].join(' /PID ')} /T /F` : 'Stop that process, then run npm run dev again.');
  process.exit(1);
}
console.log(`Starting: web app http://localhost:${WEB_PORT} · API http://127.0.0.1:${API_PORT}`);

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
