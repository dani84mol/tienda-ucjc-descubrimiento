import { defineConfig } from 'vite';
import fs from 'node:fs';

const pkg = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
const version = `v${pkg.version}`;

export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/tienda-ucjc-descubrimiento/' : './',
  build: {
    outDir: version,
    emptyOutDir: true,
    lib: {
      entry: 'src/main.js',
      formats: ['es'],
      fileName: () => 'remote.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
  plugins: [
    {
      name: 'publicar-demo-y-raiz',
      closeBundle() {
        const htmlOrigen = fs.existsSync('dev.html') ? 'dev.html' : 'demo/index.html';
        if (fs.existsSync(htmlOrigen)) {
          const html = fs
            .readFileSync(htmlOrigen, 'utf8')
            .replace('/tienda-ucjc-descubrimiento/remote.js', './remote.js');
          fs.writeFileSync(`${version}/index.html`, html);
        }
        fs.writeFileSync(
          'index.html',
          `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=./${version}/"><title>Tienda UCJC · Descubrimiento A</title><a href="./${version}/">Ir a ${version}</a>\n`
        );
      },
    },
  ],
}));