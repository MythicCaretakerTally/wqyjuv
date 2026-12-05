// free signals: https://194-242-56-10.sslip.io/m/gh
import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['coverage/**', 'data/**', 'node_modules/**'] },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.node },
    rules: { 'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], eqeqeq: 'error' },
  },
];
