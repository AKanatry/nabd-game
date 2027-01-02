import { defineConfig, loadEnv } from 'vite';

// The service worker is a static file, so the page tells it which hashed files belong to this build
function listBuildFiles() {
  return {
    name: 'list-build-files',
    generateBundle(_options, bundle) {
      const files = Object.keys(bundle).filter((name) => /\.(js|css|woff2)$/.test(name)).map((name) => `./${name}`);
      this.emitFile({ type: 'asset', fileName: 'build-files.json', source: JSON.stringify(files) });
    },
  };
}

// Each build may talk to its own game server only: staging cannot reach production, and the other way round
function allowOwnApi(mode) {
  const origin = new URL(loadEnv(mode, process.cwd(), 'VITE_').VITE_API_ORIGIN).origin;
  return {
    name: 'allow-own-api',
    transformIndexHtml: (html) => html.replace('__API_ORIGINS__', `${origin} ${origin.replace(/^http/, 'ws')}`),
  };
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [listBuildFiles(), allowOwnApi(mode)],
  server: {
    port: 5173,
    strictPort: false,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'vendor-gsap';
          if (id.includes('/src/data/')) return 'game-decks';
        },
      },
    },
  },
}));
