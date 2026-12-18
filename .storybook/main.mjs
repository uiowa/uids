import { execFile } from 'node:child_process';
import { dirname, isAbsolute, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokenSource = join(root, 'src/tokens');

// Must match the build's inputs in style-dictionary.config.js: its source glob and
// its import of resolve.js.
const isTokenSource = (file) => {
  const path = relative(tokenSource, file);
  if (path.startsWith('..') || isAbsolute(path)) return false;
  return path.endsWith('.json') || path === 'resolve.js';
};

// src/tokens/** is JSON, so nothing imports it and Vite never sees it change. Watching it
// here regenerates the Sass partials, which are in the module graph, so a token edit
// reloads the same way a Sass edit does. Adding or deleting a component token file
// rebuilds too, so its partial is created or pruned without a restart.
const tokenEvents = new Set(['add', 'change', 'unlink']);

const watchTokens = {
  name: 'uids-watch-tokens',
  apply: 'serve',
  configureServer(server) {
    let timer;
    let running = false;
    let queued = false;

    const build = () => {
      if (running) {
        queued = true;
        return;
      }
      running = true;
      execFile('yarn', ['build:tokens'], { cwd: root }, (error, stdout, stderr) => {
        running = false;
        if (error) server.config.logger.error(`tokens: ${stderr.trim() || error.message}`);
        if (queued) {
          queued = false;
          build();
        }
      });
    };

    server.watcher.add(tokenSource);
    server.watcher.on('all', (event, file) => {
      if (!tokenEvents.has(event) || !isTokenSource(file)) return;
      clearTimeout(timer);
      timer = setTimeout(build, 100);
    });
  },
};

const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-links',
    '@whitespace/storybook-addon-html',
  ],
  features: {
    actions: false,
    interactions: false,
  },
  framework: {
    name: '@storybook/vue3-vite',
    options: {},
  },
  async viteFinal(config, { configType }) {
    return mergeConfig(config, {
      plugins: [
        vue(),
        watchTokens,
        // Workaround for storybookjs/storybook#33537.
        {
          name: 'fix-mdx-react-shim',
          enforce: 'pre',
          resolveId(source) {
            if (source.startsWith('file://') && source.includes('mdx-react-shim.js')) {
              return new URL(source).pathname;
            }
            return null;
          },
        },
      ],
      base: process.env.BASE_URL ? `${process.env.BASE_URL}${process.env.STORYBOOK_SUBDIR ?? ''}` : config.base,
      resolve: {
        alias: [{ find: /^images\//, replacement: `${join(root, 'src/assets/images')}/` }],
      },
      css: {
        lightningcss: {
          errorRecovery: true,
        },
        preprocessorOptions: {
          scss: {
            api: "modern",
          },
        },
      },
    });
  },
};

export default config;
