import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });
/** 層の向きを守る。下の層から上の層を読み込ませない（docs/ARCHITECTURE.md） */
const layer = (folder, upper) => ({
  files: [`src/${folder}/**`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: upper.flatMap((name) => [`@/${name}`, `@/${name}/**`, `**/../${name}/**`]),
            message: 'Lower layers must not import upper layers. See docs/ARCHITECTURE.md',
          },
        ],
      },
    ],
  },
});
const config = [
  {
    ignores: [
      '.next/**',
      'out/**',
      'ios/**',
      'artifacts/**',
      '.wrangler/**',
      'node_modules/**',
      'next-env.d.ts',
      'test-results/**',
      'playwright-report/**',
    ],
  },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  layer('components', ['app', 'screens']),
  layer('state', ['app', 'screens', 'components']),
  layer('lib', ['app', 'screens', 'components', 'state']),
  layer('lib/domain', [
    'app',
    'screens',
    'components',
    'state',
    'lib/persistence',
    'lib/together',
    'lib/platform',
    'persistence',
    'together',
    'platform',
  ]),
];

export default config;
