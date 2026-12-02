import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
	envPrefix: ['VITE_', 'PUBLIC_'],
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				precompress: false,
				strict: true
			}),

			csp: {
				mode: 'hash',
				directives: {
					'default-src': ['self'],
					'base-uri': ['self'],
					'form-action': ['self'],
					'font-src': ['self'],
					'img-src': ['self', 'data:', 'blob:'],
					'style-src': ['self', 'unsafe-inline'],
					// The second entry is the no-flash theme script in src/app.html.
					// Recompute with: printf '%s' "<script body>" | openssl dgst -sha256 -binary | openssl base64 -A
					'script-src': ['self', 'sha256-nnqAk3TjM/kLxeOjfcrYj2ipBpb2GHv/r4S2osCOWZg='],
					'connect-src': ['self'],
					'frame-src': ['self', 'blob:'],
					'object-src': ['none'],
					'manifest-src': ['self'],
					'worker-src': ['self', 'blob:']
				}
			}
		})
	],
	test: {
		expect: { requireAssertions: true },
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json', 'html'],
			include: [
				'src/lib/constants/**/*.ts',
				'src/lib/offline/**/*.ts',
				'src/lib/search/**/*.ts',
				'src/lib/tools/**/*.ts',
				'src/lib/utils/**/*.ts'
			],
			exclude: [
				'build/',
				'src/lib/constants/resources.ts',
				'src/lib/utils/clipboard.ts',
				'src/**/*.d.ts',
				'src/**/*.config.*',
				'src/**/*.test.*',
				'src/**/*.spec.*'
			],
			thresholds: {
				statements: 80,
				lines: 80,
				functions: 80,
				branches: 70
			}
		},
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
