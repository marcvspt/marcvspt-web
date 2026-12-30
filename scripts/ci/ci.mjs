import { main, pnpm } from './runner.mjs';

const usage = 'Uso: pnpm run ci (instalación congelada, pruebas unitarias, build y pruebas del sitio)';

export function validate(args, execute = pnpm) {
  if (args.length) throw new Error(usage);
  const env = { ...process.env, SITE_URL: 'https://marcvspt.example/' };
  delete env.NODE_ENV;
  execute(['install', '--frozen-lockfile'], env);
  execute(['run', 'test'], env);
  const production = { ...env, NODE_ENV: 'production' };
  execute(['run', 'build'], production);
  execute(['run', 'test:site'], production);
}

if (import.meta.main) main(usage, validate);
