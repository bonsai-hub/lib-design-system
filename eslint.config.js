// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const prettier = require('eslint-config-prettier');

module.exports = defineConfig([
  { ignores: ['.angular/', 'dist/', 'coverage/'] },
  {
    files: ['projects/**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: ['bh', 'bhs'], style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: ['bh', 'bhs'], style: 'kebab-case' },
      ],
    },
  },
  {
    files: ['projects/**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {},
  },
  {
    // Les libellés de ng-zorro (nz-radio-button, nz-checkbox) enveloppent leur contrôle : la règle ne le voit pas.
    files: ['projects/showcase/**/*.html'],
    rules: { '@angular-eslint/template/label-has-associated-control': 'off' },
  },
  prettier,
]);
