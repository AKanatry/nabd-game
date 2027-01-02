import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/', 'dist-staging/', '.wrangler/', 'public/data/'] },
  js.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, ...globals.serviceworker, WebSocketPair: 'readonly', WebSocketRequestResponsePair: 'readonly' },
    },
    rules: {
      // Storage, clipboard and sockets fail harmlessly in private windows and while closing
      'no-empty': ['error', { allowEmptyCatch: true }],
      // Used on purpose to strip control characters from player input
      'no-control-regex': 'off',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
    },
  },
];
