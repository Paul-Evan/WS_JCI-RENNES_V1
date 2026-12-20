import { spawn } from 'node:child_process';
import { chromium } from '@playwright/test';
const child = spawn(process.execPath, ['node_modules/@lhci/cli/src/cli.js', 'autorun'], {
  stdio: 'inherit',
  env: { ...process.env, CHROME_PATH: process.env.CHROME_PATH || chromium.executablePath() },
});
child.on('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
child.on('exit', (code) => {
  process.exitCode = code ?? 1;
});
