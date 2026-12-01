import { spawn } from 'node:child_process';

const services = [
  { name: 'appointment-service', entry: 'backend/appointment-service/src/server.ts' },
  { name: 'audit-service', entry: 'backend/audit-service/src/server.ts' },
  { name: 'frontend', entry: 'frontend/server.ts' }
];

const children = services.map((service) => {
  const child = spawn('node', [service.entry], { stdio: 'inherit' });
  child.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.error(`${service.name} exited with code ${code}`);
    }
  });
  return child;
});

function shutdown() {
  for (const child of children) {
    child.kill();
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
