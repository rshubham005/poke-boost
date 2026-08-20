import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'scripts/**'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsx-a11y': jsxA11y,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
    },
  },
  /*
   * Vendored React Bits components.
   *
   * These are third-party sources we install and own (see
   * src/components/reactbits/README.md). They are restyled to our tokens and
   * wrapped for reduced motion in index.tsx, but their internals are not
   * rewritten to satisfy our lint config — doing so would make every upstream
   * update a merge conflict for no functional gain.
   *
   * The accessibility rules are relaxed here rather than sitewide, and the
   * wrappers in index.tsx are what the rest of the app imports. Aurora and
   * ClickSpark are both decorative and aria-hidden at their usage sites.
   */
  {
    files: ['src/components/reactbits/*.tsx'],
    ignores: ['src/components/reactbits/index.tsx'],
    rules: {
      'jsx-a11y/click-events-have-key-events': 'off',
      'jsx-a11y/no-static-element-interactions': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react-hooks/refs': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/purity': 'off',
      'react-refresh/only-export-components': 'off',
      'prefer-const': 'off',
      'no-useless-assignment': 'off',
    },
  },
  prettier,
);
