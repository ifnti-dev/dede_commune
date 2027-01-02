/** @type {import('jest').Config} */
export default {
	testEnvironment: 'node',
	extensionsToTreatAsEsm: ['.ts'],
	moduleNameMapper: {
		'^(\\.{1,2}/.*)\\.js$': '$1',
	},
	transform: {
		'^.+\\.tsx?$': [
			'@swc/jest',
			{
				jsc: {
					target: 'es2022',
					parser: {
						syntax: 'typescript',
					},
				},
				module: {
					type: 'es6',
				},
			},
		],
	},
	testMatch: ['**/tests/**/*.test.ts', '**/tests/**/*.spec.ts'],
};
