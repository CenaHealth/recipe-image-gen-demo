import { defineConfig } from 'vite';
import htmlInject from 'vite-plugin-html-inject';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	plugins: [htmlInject(), tailwindcss()],
	build: {
		rollupOptions: {
			output: {
				entryFileNames: 'assets/haven-theme.js',
				assetFileNames: 'assets/haven-theme.[ext]',
			},
		},
	},
});
