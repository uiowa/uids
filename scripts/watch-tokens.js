// `yarn watch:tokens`: rebuilds the tokens whenever a token source changes. It doesn't
// build on start; `yarn dev` builds the tokens once before starting it.
import { watch } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT, TOKEN_SOURCE, isTokenSource, tokenBuilder } from './token-watch.js';

const rebuild = tokenBuilder({
  onError: (message) => console.error(`tokens: ${message}`),
  onSuccess: () => console.log('tokens: rebuilt'),
});

watch(TOKEN_SOURCE, { recursive: true }, (event, filename) => {
  // Some platforms don't report the file name; rebuild to be safe.
  if (!filename || isTokenSource(join(TOKEN_SOURCE, filename))) rebuild();
});

console.log(`tokens: watching ${relative(ROOT, TOKEN_SOURCE)}`);
