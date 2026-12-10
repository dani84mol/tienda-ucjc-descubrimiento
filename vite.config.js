import { defineConfig } from 'vite';
import fs from 'node:fs';

export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/tienda-ucjc-descubrimiento/' : './',
  server: { open: '/tienda-ucjc-descubrimiento/dev.html' },
  preview: { open: false },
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
        codeSplitting: false,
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
            .replace('./src/main.js', './remote.js');
          fs.writeFileSync('dist/index.html', html);
        }
      },
    },
  ],
}));