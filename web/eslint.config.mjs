// Flat ESLint config for gdatum-web.
// Stack: Next.js 16 (App Router, output: 'export') + React 19 + TypeScript strict.
//
// Layers, from least to most opinionated:
//   1. @eslint/js — core JS recommendations
//   2. typescript-eslint recommendedTypeChecked + stylisticTypeChecked
//   3. eslint-config-next/core-web-vitals — already bundles eslint-plugin-import,
//      eslint-plugin-react, react-hooks, jsx-a11y, @next/next, and the
//      TS-aware import resolver. We don't add a separate import plugin.
//   4. Project-specific overrides.
//
// Typed rules (those requiring the TS project service) catch real bugs (e.g.
// unsafe `any`, floating promises). They're slower but worth it; CI runs
// them, locally use `pnpm lint` or `pnpm lint:fix`.

import js from '@eslint/js';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '.next/**',
      'out/**',
      'node_modules/**',
      'scripts/**',
      'next-env.d.ts',
      'src/lib/api/schema.ts',
      'eslint.config.mjs',
    ],
  },

  // 1. JS recommended.
  js.configs.recommended,

  // 2. typescript-eslint with type-checked rules.
  ...tseslint.configs.recommendedTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,

  // 3. Next.js core-web-vitals (React, react-hooks, jsx-a11y, @next/next, import).
  ...nextCoreWebVitals,

  // 4. Project options + custom rules.
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
        node: true,
      },
    },
    rules: {
      // Unused vars — allow `_`-prefixed for intentional ignores.
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'after-used',
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],

      // Prefer `import type` for types — keeps SSG bundles small.
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/consistent-type-exports': 'warn',

      // No `any` is too noisy for openapi-generated types; downgrade to warn.
      '@typescript-eslint/no-explicit-any': 'warn',

      // Floating promises catch real bugs (forgotten await on refetch etc.).
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } },
      ],

      // Prefer `??` over `||` for nullish defaults that should keep 0/''.
      '@typescript-eslint/prefer-nullish-coalescing': 'warn',
      '@typescript-eslint/prefer-optional-chain': 'warn',

      // Be explicit; don't force-rewrite truthy checks.
      '@typescript-eslint/strict-boolean-expressions': 'off',

      // Let inference handle return types — avoids noisy explicit annotations.
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',

      // Imports — uses eslint-plugin-import bundled by eslint-config-next.
      'import/order': [
        'warn',
        {
          groups: [
            ['builtin', 'external'],
            'internal',
            ['parent', 'sibling', 'index'],
            'type',
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
          pathGroups: [{ pattern: '@/**', group: 'internal', position: 'before' }],
        },
      ],
      'import/no-default-export': 'off',
      'import/no-unresolved': 'off', // TS already validates this; avoid false positives on CSS modules.
      'import/namespace': 'off', // expensive + redundant with TS.

      // App Router root layouts may render <head>; the rule is meant for the
      // legacy Pages Router. We never import from `next/head`.
      '@next/next/no-head-element': 'off',

      // React.
      'react/jsx-uses-react': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/self-closing-comp': 'warn',
      'react/jsx-curly-brace-presence': ['warn', { props: 'never', children: 'never' }],
      'react/no-unescaped-entities': ['error', { forbid: ['>', '}'] }],
      'react-hooks/exhaustive-deps': 'warn',

      // General hygiene.
      eqeqeq: ['error', 'smart'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-implicit-coercion': 'warn',
      'object-shorthand': ['warn', 'always'],
      'prefer-const': 'warn',
      'prefer-template': 'warn',
    },
  },

  // Disable typed-rules on `.d.ts` files.
  {
    files: ['**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  },

  // Config files often use default exports and run under Node.
  {
    files: ['*.config.*', '*.cjs', '*.mjs'],
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      'import/no-default-export': 'off',
    },
  },
);
