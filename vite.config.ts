/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/platform';
import UnoCSS from 'unocss/vite';
import presetWind4 from '@unocss/preset-wind4';
import { resolve } from 'node:path';
import { transform } from 'esbuild';
import type { Plugin } from 'vite';

// The data + server layers are pure TypeScript (they run only in the Nitro
// server runtime and talk to better-sqlite3). They use
// `Record<string, unknown>` row shapes from SQLite with dot-access, which
// violates the project's `noPropertyAccessFromIndexSignature` strictness.
// Production already transpiles these with esbuild (transpile-only), so they
// build fine — but vitest routes every `.ts` through the Angular compiler,
// which enforces that flag. To match production, transpile these server
// modules with esbuild BEFORE the Angular plugin sees them, and tell the
// Angular plugin to skip its own (stricter) transform on the result.
// Server-only modules: anything under src/data or src/server, plus the
// Analog page-endpoint convention (*.server.ts anywhere). The latter live in
// src/app/pages but are NOT Angular components — they're pure-TS Nitro
// handlers. esbuild transpiles these (transpile-only) before Angular sees
// them, and transformFilter tells Angular to skip its stricter type-check.
const SERVER_MODULE_RE = /(^|\/)(src\/data|src\/server)\/|\.server\.ts$/;
const tsTranspilePlugin: Plugin = {
  name: 'timeless-ts-transpile',
  enforce: 'pre',
  async transform(code, id) {
    if (SERVER_MODULE_RE.test(id) && !/\.spec\.ts$/.test(id) && /\.[cm]?ts$/.test(id)) {
      const result = await transform(code, {
        loader: 'ts',
        target: 'es2022',
        format: 'esm',
        sourcefile: id,
      });
      // esbuild emits an empty string (not null) for the sourcemap when there's
      // nothing meaningful to map. Rollup JSON.parses whatever we hand back as
      // `map`, so an empty string blows up as "Unexpected end of JSON input".
      // Only forward a non-empty map; otherwise map to null.
      return { code: result.code, map: result.map || null };
    }
    return undefined;
  },
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ['es2022'],
  },
  resolve: {
    mainFields: ['module'],
    alias: {
      '~': resolve(__dirname, 'src'),
    },
  },
  plugins: [
    // UnoCSS must run before analog so classes are extracted from Angular
    // templates/components rather than the compiled output.
    UnoCSS({
      presets: [presetWind4()],
    }),
    // Transpile server-only modules with esbuild (transpile-only) ahead of the
    // Angular plugin. They contain no Angular code and must not be subjected
    // to Angular's stricter index-signature checks.
    tsTranspilePlugin,
    analog({
      // Tell the Angular plugin to skip its own transform on the server
      // modules (esbuild already transpiled them above). Spec files still pass
      // through so their TS syntax parses. NOTE: the @analogjs/platform
      // wrapper only forwards top-level `opts.vite` into the underlying
      // angular() plugin, so this MUST live under the `vite` key.
      vite: {
        transformFilter: (code: string, id: string) => {
          if (/\.spec\.ts$/.test(id)) return true;
          return !SERVER_MODULE_RE.test(id);
        },
      },
      // Forward the `~` path alias into the Nitro server bundle. The client
      // build inherits resolve.alias from the top-level vite config, but Nitro
      // builds the server bundle with its own rollup and only seeds
      // `nitroConfig.alias` with `#analog/index` — so server-only modules
      // (server/routes/**) importing `~/...` would otherwise resolve relative
      // to the importing file. Merged into nitroConfig by the plugin.
      nitro: {
        alias: {
          '~': resolve(__dirname, 'src'),
        },
      },
    }),
  ],
  ssr: {
    // better-sqlite3 is a native CJS module — keep it external so Vite's ESM
    // runner never evaluates `module.exports` in ESM scope. Dynamically
    // imported at runtime in the Nitro server context.
    external: ['better-sqlite3'],
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
  },
  define: {
    'import.meta.vitest': mode !== 'production',
  },
}));
