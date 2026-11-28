import { defineConfig } from 'vite';
import fs from 'node:fs';

const pkg = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
const version = `v${pkg.version}`;

export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/tienda-ucjc-descubrimiento/' : './',
  build: {
    outDir: 'dist',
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
      name: 'copiar-demo-en-dist',
      closeBundle() {
        const htmlOrigen = fs.existsSync('dev.html') ? 'dev.html' : 'demo/index.html';
        if (fs.existsSync(htmlOrigen)) {
          const html = fs
            .readFileSync(htmlOrigen, 'utf8')
            .replace('/tienda-ucjc-descubrimiento/remote.js', './remote.js');
          fs.writeFileSync('dist/index.html', html);
        }
      },
    },
  ],
}));