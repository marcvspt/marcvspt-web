import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import manifest from '../../package.json' with { type: 'json' };

export const root = fileURLToPath(new URL('../../', import.meta.url));

export function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root, encoding: 'utf8', stdio: 'inherit', ...options,
  });
  if (result.error?.code === 'ENOENT') {
    throw new Error(`No se encontró ${command}. Instálalo y comprueba el PATH.`, { cause: result.error });
  }
  if (result.error) throw result.error;
  if (result.status !== 0) {
    const error = new Error(`${command} terminó con ${result.signal ?? result.status}.`);
    error.exitCode = result.status ?? 1;
    throw error;
  }
  return result.stdout;
}

function invokePnpm(args, options) {
  const cli = process.env.npm_execpath;
  if (!cli) throw new Error('Ejecuta el comando desde pnpm run.');
  // Evita invocar pnpm.cmd mediante un shell en Windows.
  if (/\.[cm]?js$/i.test(cli)) return run(process.execPath, [cli, ...args], options);
  return run(cli, args, options);
}

export function pnpm(args, env = process.env) {
  console.log(`\n> pnpm ${args.join(' ')}`);
  invokePnpm(args, { env });
}

export function main(usage, action) {
  const args = process.argv.slice(2);
  if (args.length === 1 && ['-h', '--help'].includes(args[0])) {
    console.log(usage);
    return;
  }
  try {
    const minimum = Number.parseInt(manifest.engines.node.slice(2), 10);
    if (Number.parseInt(process.versions.node, 10) < minimum) {
      throw new Error(`Se requiere Node.js ${manifest.engines.node}. Versión actual ${process.version}.`);
    }
    const version = invokePnpm(['--version'], { stdio: ['ignore', 'pipe', 'inherit'] }).trim();
    if (`pnpm@${version}` !== manifest.packageManager) {
      throw new Error(`Ejecuta el script con ${manifest.packageManager}. Versión detectada: ${version}.`);
    }
    action(args);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = error.exitCode ?? 1;
  }
}
