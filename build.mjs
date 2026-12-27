import { build } from 'esbuild';
import * as sass from 'sass';
import fs from 'node:fs';

const r = await build({
  entryPoints: ['src/main.tsx'], bundle: true, minify: true, write: false, outdir: 'dist',
  jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.jpg': 'dataurl', '.woff2': 'dataurl', '.woff': 'empty', '.frag': 'text', '.vert': 'text' },
});
const js = r.outputFiles.find((f) => f.path.endsWith('.js')).text.replaceAll('</script', '<\\/script');
const fonts = r.outputFiles.find((f) => f.path.endsWith('.css')).text;
const css = fonts + sass.compile('src/styles/main.scss', { style: 'compressed' }).css;
const html = fs.readFileSync('src/index.html', 'utf8')
  .replace('/*__CSS__*/', () => css)
  .replace('/*__JS__*/', () => js);
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
