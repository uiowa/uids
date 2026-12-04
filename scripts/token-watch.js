// Rebuilds the tokens when a token source changes. Shared by `yarn dev`
// (scripts/watch-tokens.js) and Storybook (.storybook/main.mjs).
import { execFile } from 'node:child_process';
import { dirname, isAbsolute, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const TOKEN_SOURCE = join(ROOT, 'src/tokens');

// The build reads every JSON file under src/tokens, and resolve.js. Nothing else there,
// such as the README, changes its output.
export const isTokenSource = (file) => {
  const path = relative(TOKEN_SOURCE, file);
  if (path.startsWith('..') || isAbsolute(path)) return false;
  return path.endsWith('.json') || path === 'resolve.js';
};

/**
 * Returns a function that schedules `yarn build:tokens`. Calls less than `delay` ms
 * apart run one build, so an editor's delete-and-write save builds once. A call while a
 * build runs queues one more build for when it ends.
 */
export function tokenBuilder({ onError, onSuccess = () => {}, delay = 100 }) {
  let timer;
  let running = false;
  let queued = false;

  const build = () => {
    if (running) {
      queued = true;
      return;
    }
    running = true;
    execFile('yarn', ['build:tokens'], { cwd: ROOT }, (error, stdout, stderr) => {
      running = false;
      if (error) onError(stderr.trim() || error.message);
      else onSuccess();
      if (queued) {
        queued = false;
        build();
      }
    });
  };

  return () => {
    clearTimeout(timer);
    timer = setTimeout(build, delay);
  };
}
