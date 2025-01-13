import { defineConfig } from 'vite';
import liveReload from 'vite-plugin-live-reload';

// Detect GitHub Pages environment to set base correctly
const repoName = process.env.GITHUB_REPOSITORY?.split('/')?.[1] || '';
const isCI = !!process.env.GITHUB_ACTIONS;
const base = isCI && repoName ? `/${repoName}/` : '/';

export default defineConfig({
    root: 'demo',
    base,
    build: {
        outDir: '../dist',
        emptyOutDir: true,
    },
    server: {
        watch: {
            usePolling: true,
        },
    },
    plugins: [
        liveReload(['../dist/styles.css', '../dist/native.css', '../dist/themes/*.css'])
    ],
    publicDir: '../dist',
});
