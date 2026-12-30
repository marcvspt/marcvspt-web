import { spawnSync } from 'node:child_process';
import { copyFileSync, lstatSync, mkdirSync, mkdtempDisposableSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { root, run } from './runner.mjs';

const capture = { stdio: 'pipe', maxBuffer: 32 * 1024 * 1024 };
const git = (...args) => run('git', args, capture).trimEnd();

export function checkDocker(execute = run) {
  let system;
  try {
    system = execute('docker', ['info', '--format', '{{.OSType}}'], { ...capture, timeout: 15000 });
  } catch (error) {
    if (error.cause?.code === 'ENOENT') throw new Error('No se encontró Docker. Instala Docker Desktop o Docker Engine y comprueba el PATH.');
    throw new Error('No se pudo conectar con Docker. Inicia Docker Desktop o el servicio Docker y comprueba los permisos con docker info.');
  }
  if (system.trim() !== 'linux') throw new Error('Activa los contenedores Linux en Docker.');
}

// Excluye dependencias, builds y archivos locales ignorados por Git.
function snapshot(destination) {
  const project = realpathSync(root);
  const files = git('ls-files', '--cached', '--others', '--exclude-standard', '-z');
  for (const file of files.split('\0')) {
    if (!file) continue;
    const source = join(project, file);
    if (!lstatSync(source, { throwIfNoEntry: false })?.isFile()) continue;
    if (realpathSync(source) !== source) throw new Error(`Ruta indirecta en el proyecto: ${file}`);
    const target = join(destination, file);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(source, target);
  }
}

export function scanFiles(scan) {
  const temp = mkdtempDisposableSync(join(tmpdir(), 'marcvspt-'));
  try {
    snapshot(temp.path);
    scan(temp.path);
  } finally {
    temp.remove();
  }
}

export function bearer(path) {
  run('docker', ['run', '--rm', '-v', `${path}:/tmp/scan:ro`,
    'ghcr.io/bearer/bearer:2.1.3-amd64',
    'scan', '/tmp/scan', '--no-extract', '--disable-version-check']);
}

export function redact(line) {
  try {
    const { DetectorName, SourceMetadata } = JSON.parse(line);
    const data = SourceMetadata?.Data;
    if (typeof DetectorName !== 'string') throw new Error();
    return JSON.stringify({
      detector: DetectorName, file: data?.Git?.file ?? data?.Filesystem?.file,
      commit: data?.Git?.commit,
    });
  } catch {
    throw new Error('Respuesta de TruffleHog inválida. Se ocultó el contenido.');
  }
}

export function trufflehog(path, args) {
  const user = process.getuid ? ['--user', `${process.getuid()}:${process.getgid()}`] : [];
  const result = spawnSync('docker', ['run', '--rm', '--network', 'none', '-v', `${path}:/repo:ro`,
    ...user, '-e', 'HOME=/tmp', '-e', 'GIT_CONFIG_COUNT=1',
    '-e', 'GIT_CONFIG_KEY_0=safe.directory', '-e', 'GIT_CONFIG_VALUE_0=/repo',
    'ghcr.io/trufflesecurity/trufflehog:3.101.0', ...args,
    '--no-update', '--no-verification', '--fail', '--json'], { ...capture, encoding: 'utf8' });
  if (result.error) throw result.error;
  for (const line of result.stdout.split(/\r?\n/)) {
    if (line.trim()) console.log(redact(line));
  }
  if (result.status !== 0 || result.stdout.trim()) {
    const error = new Error(result.stdout.trim() ? 'TruffleHog detectó posibles secretos.'
      : `Falló TruffleHog (${result.signal ?? result.status}). Comprueba la imagen, el montaje y el acceso al repositorio.`);
    error.exitCode = result.status || 1;
    throw error;
  }
}

export function history() {
  const head = git('rev-parse', '--verify', 'HEAD');
  let base = process.env.BASE;
  if (process.env.GITHUB_ACTIONS !== 'true') {
    try { base = git('rev-parse', '--verify', '@{upstream}'); }
    catch { base = undefined; }
  }
  const args = ['git', 'file:///repo', '--branch', head];
  if (/^[a-f0-9]{40}$/i.test(base)) {
    try {
      git('merge-base', '--is-ancestor', base, head);
      args.push('--since-commit', base);
    } catch { /* Sin ancestro válido se revisa todo el historial. */ }
  }
  console.log(args.includes('--since-commit') ? `Base Git: ${base}` : 'Se revisará todo el historial disponible.');
  trufflehog(realpathSync(root), args);
}
