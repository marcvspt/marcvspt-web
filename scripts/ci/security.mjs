import { main, pnpm, run } from './runner.mjs';
import { bearer, checkDocker, history, scanFiles, trufflehog } from './scanners.mjs';

const usage = 'Uso: pnpm run security [dependencies|code|secrets]. Sin argumentos ejecuta todos los controles.';

main(usage, args => {
  const [job] = args;
  if (args.length && (args.length !== 1 || !['dependencies', 'code', 'secrets'].includes(job))) {
    throw new Error(usage);
  }
  if (job !== 'dependencies') {
    checkDocker();
    run('git', ['rev-parse', '--show-toplevel']);
  }

  const failures = [];
  function check(name, action) {
    console.log(`\n> ${name}`);
    try {
      action();
      console.log(`OK · ${name}`);
    } catch (error) {
      failures.push(name);
      console.error(error.message);
      process.exitCode ||= error.exitCode ?? 1;
    }
  }

  if (!job || job === 'dependencies') check('Dependencias', () => pnpm(['audit', '--audit-level', 'high']));
  if (!job || job === 'code') {
    check('Bearer', () => scanFiles(path => {
      if (!job) check('TruffleHog · archivos', () => trufflehog(path, ['filesystem', '/repo']));
      bearer(path);
    }));
  }
  if (!job || job === 'secrets') check('TruffleHog · historial', history);
  if (failures.length) console.error(`Fallaron: ${failures.join(', ')}.`);
});
