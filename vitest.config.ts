import { defineVitestConfig } from '@nuxt/test-utils/config';

export default defineVitestConfig({
  test: {
    environment: 'nuxt',
    coverage: {
      provider: 'v8',
      include: [
        'infrastructure/*/components/**/*.vue',
        '{infrastructure,layers}/*/{composables,stores,utils}/**/*.ts',
      ],
      all: true,
    },
    environmentOptions: {
      nuxt: {
        domEnvironment: 'happy-dom',
        overrides: {
          runtimeConfig: {
            app: { baseURL: '/', buildAssetsDir: '/_nuxt/', cdnURL: '' },
            private: { basicAuth: false },
          },
        },
      },
    },
    testTimeout: 5000,
    setupFiles: 'infrastructure/vitest/setup/global/index.setup.ts',
    onConsoleLog: (l) => !l.startsWith('<Suspense>'),
  },
});
