import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import jsdoc from 'eslint-plugin-jsdoc';
import nodePlugin from 'eslint-plugin-n';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';

// TypeScript files are type-checked by `npm run compile-typescript`;
// typescript-eslint does not support TypeScript 7 yet.
export default defineConfig(
	globalIgnores(['**/coverage/', '**/*.ts']),
	eslint.configs.recommended,
	nodePlugin.configs['flat/recommended-script'],
	eslintPluginPrettierRecommended,
	jsdoc.configs['flat/contents-typescript-error'],
	jsdoc.configs['flat/logical-typescript-error'],
	{
		languageOptions: {
			globals: {
				...globals.node,
			},
		},

		rules: {
			'no-underscore-dangle': 'off',
			'no-mixed-requires': 'off',
			'new-cap': 'off',
			'no-path-concat': 'off',
			'no-shadow': 'warn',
			'no-array-constructor': 'error',
			'no-caller': 'error',
			'no-eval': 'error',
			'no-extend-native': 'error',
			'no-extra-bind': 'error',
			'no-with': 'error',
			'no-loop-func': 'error',
			'no-multi-str': 'error',
			'no-new-func': 'error',
			'no-new-object': 'error',
			'no-return-assign': 'error',
			'no-sequences': 'error',
			'no-shadow-restricted-names': 'error',
			'no-unused-expressions': 'error',
			'no-use-before-define': 'off',
			'no-new': 'off',

			'dot-notation': [
				'error',
				{
					allowKeywords: true,
				},
			],

			eqeqeq: 'error',
			'new-parens': 'error',
			strict: ['error', 'global'],
			yoda: 'error',
			'object-shorthand': 'error',
			'no-var': 'error',
			'prefer-const': 'error',
			'prefer-arrow-callback': 'error',

			'arrow-body-style': [
				'error',
				'as-needed',
				{
					requireReturnForObjectLiteral: true,
				},
			],

			'prefer-template': 'error',

			'jsdoc/informative-docs': 'off',
		},
	},
	{
		files: ['**/*.js'],

		rules: {
			'jsdoc/no-types': 'off',
		},
	},
	{
		files: ['test/**/*.js'],

		languageOptions: {
			globals: {
				...globals.jest,
			},
		},

		rules: {
			'no-console': 'off',
			'no-unused-vars': 'off',
			'no-shadow': 'off',
			'no-unused-expressions': 'off',
		},
	},
	{
		files: ['example/**/*.js', 'benchmarks/**/*.js'],

		rules: {
			'no-console': 'off',
		},
	},
	{
		files: ['**/*.mjs'],

		languageOptions: {
			sourceType: 'module',
		},
	},
);
