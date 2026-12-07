import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import vue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
	{ ignores: ['dist/**', 'dist-veeva/**', 'node_modules/**', 'reference/**'] },
	js.configs.recommended,
	...vue.configs['flat/recommended'],
	{
		files: ['src/**/*.{js,vue}'],
		languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.browser },
	},
	{
		files: ['scripts/**/*.mjs', '*.config.js'],
		languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.node },
	},
	prettier,
];
