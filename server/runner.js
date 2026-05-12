import { execFile } from 'node:child_process';
import { mkdtemp, writeFile, rm, access } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { clampTimeout } from './validation.js';

const JAR_PATH = join(fileURLToPath(import.meta.url), '..', 'kotlin-local-runner.jar');

function execFileText(command, args, options) {
  return new Promise((resolve, reject) => {
    execFile(command, args, { ...options, windowsHide: true, maxBuffer: 1024 * 1024 * 4 }, (error, stdout, stderr) => {
      if (error) {
        const message = stderr || error.message;
        if (/ENOENT|not recognized|not found/i.test(message)) {
          reject(new Error('ENVIRONMENT: No se encontro Java en el sistema.'));
          return;
        }
        reject(new Error(`RUNNER: ${message}`));
        return;
      }
      resolve(stdout);
    });
  });
}

export async function runKotlin(payload) {
  const code = String(payload.code ?? '');
  const stdin = String(payload.stdin ?? '');
  const timeoutMs = clampTimeout(payload.timeoutMs);

  try {
    await access(JAR_PATH);
  } catch {
    throw new Error('ENVIRONMENT: No encuentro el runner JAR. Asegurate de que kotlin-local-runner.jar esta en server/.');
  }

  const workDir = await mkdtemp(join(tmpdir(), 'kotlin-server-'));
  const sourcePath = join(workDir, 'Main.kt');
  const stdinPath = join(workDir, 'stdin.txt');
  await writeFile(sourcePath, code, 'utf8');
  await writeFile(stdinPath, stdin, 'utf8');

  try {
    const stdout = await execFileText(
      'java',
      ['-jar', JAR_PATH, sourcePath, stdinPath, String(timeoutMs)],
      { timeout: timeoutMs + 15000 }
    );
    try {
      return JSON.parse(stdout);
    } catch {
      throw new Error('RUNNER: El runner devolvio una respuesta no valida.');
    }
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}
