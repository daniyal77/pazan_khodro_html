import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const projectPath = (path) => fileURLToPath(new URL(path, import.meta.url));

function htmlIncludes(partials) {
    return {
        name: 'html-includes',
        transformIndexHtml: {
            order: 'pre',
            async handler(html) {
                for (const match of html.matchAll(/<!--\s*include:\s*(.*?)\s*-->/g)) {
                    const file = partials.get(match[1]);
                    if (!file) {
                        throw new Error(`Unknown HTML partial: ${match[1]}`);
                    }
                    const markup = await readFile(file, 'utf8');
                    html = html.replace(match[0], () => markup.trim());
                }
                return html;
            },
        },
        handleHotUpdate({ file, server }) {
            if ([...partials.values()].some((partial) => partial.replaceAll('\\', '/') === file)) {
                server.ws.send({ type: 'full-reload', path: '*' });
                return [];
            }
        },
    };
}

export default defineConfig(({ mode }) => ({
    plugins: [
        tailwindcss(),
        htmlIncludes(new Map(mode === 'spike' ? [
            ['header', projectPath('./spike/partials/header.html')],
            ['footer', projectPath('./spike/partials/footer.html')],
        ] : [
            ['footer', projectPath('./src/partials/footer.html')],
        ])),
    ],
    ...(mode !== 'spike' && {
        appType: 'mpa',
        build: {
            rolldownOptions: {
                input: [
                    projectPath('./index.html'),
                    projectPath('./vehicles/index.html'),
                    projectPath('./sales/index.html'),
                    projectPath('./contact/index.html'),
                    projectPath('./about/index.html'),
                    projectPath('./news/index.html'),
                ],
            },
        },
    }),
    ...(mode === 'spike' && {
        root: projectPath('./spike'),
        publicDir: false,
        appType: 'mpa',
        build: {
            outDir: projectPath('./dist/spike'),
            emptyOutDir: true,
            rolldownOptions: {
                input: [
                    projectPath('./spike/index.html'),
                    projectPath('./spike/nested/index.html'),
                ],
            },
        },
    }),
}));
