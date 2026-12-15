import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	base: '/projeto-cardapio-digital/',
	resolve: {
		alias: {
			'@root': path.resolve(__dirname, '..'),
			'@assets': path.resolve(__dirname, '../assets'),
			'@partials': path.resolve(__dirname, '../partials')
		}
	},
	server: {
		fs: {
			allow: ['..']
		}
	}
});
