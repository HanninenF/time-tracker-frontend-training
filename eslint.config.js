const angular = require('angular-eslint');
const tseslint = require('typescript-eslint');
const { defineConfig } = require('eslint/config');

module.exports = defineConfig(
  {
    ignores: ['dist/**', '.angular/**', 'node_modules/**'],
  },

  {
    files: ['src/**/*.ts'],
    processor: angular.processInlineTemplates,
  },

  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ['src/**/*.ts'],
  })),
  ...angular.configs.tsRecommended.map((config) => ({
    ...config,
    files: ['src/**/*.ts'],
  })),

  {
    files: ['src/**/*.ts'],
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      complexity: ['warn', 15],
      'max-params': ['warn', 4],
      'max-lines-per-function': [
        'warn',
        {
          max: 100,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
      'max-lines': [
        'warn',
        {
          max: 300,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
    },
  },

  ...angular.configs.templateRecommended.map((config) => ({
    ...config,
    files: ['src/**/*.html'],
  })),
);
