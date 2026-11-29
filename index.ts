import eslint from '@eslint/js';
import { type Config, defineConfig as eslintDefineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

type DefineConfigArgs = Parameters<typeof eslintDefineConfig>;
type DefineConfigReturn = ReturnType<typeof eslintDefineConfig>;

const DEFAULT_CONFIG = eslintDefineConfig(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    name: '@shahrad/eslint-config/rules',
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  }
);

/**
 * Creates a flat ESLint configuration extending the base JS and TypeScript rules.
 *
 * @param configs - Additional ESLint flat config entries to merge.
 * @returns Merged ESLint flat config array.
 *
 * @example
 * ```js
 * import { defineConfig, globalIgnores } from '@shahrad/eslint-config';
 *
 * export default defineConfig(globalIgnores(['dist/**']), {
 *   rules: {
 *     'no-console': 'error',
 *   },
 * });
 * ```
 */
export function defineConfig(...configs: DefineConfigArgs): DefineConfigReturn {
  return eslintDefineConfig(...DEFAULT_CONFIG, ...configs);
}

export { globalIgnores };

export type { Config, DefineConfigArgs, DefineConfigReturn };
