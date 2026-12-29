// Genera dist/: un CSS y un JS minificados, HTML compacto y los recursos.
import { readFile, writeFile, rm, mkdir, cp } from 'node:fs/promises';
import { transform } from 'esbuild';
import { minify } from 'html-minifier-terser';

const html = await readFile('src/index.html', 'utf8');
const bloque = tipo => new RegExp(`<!-- ${tipo} -->([\\s\\S]*?)<!-- /${tipo} -->`);
const listar = (tipo, attr) => [...html.match(bloque(tipo))[1].matchAll(new RegExp(`${attr}="([^"]+)"`, 'g'))].map(m => m[1]);
const unir = async archivos => (await Promise.all(archivos.map(f => readFile('src/' + f, 'utf8')))).join('\n');

await rm('dist', { recursive: true, force: true });
await mkdir('dist/css', { recursive: true });
await mkdir('dist/js', { recursive: true });
await cp('src/assets', 'dist/assets', { recursive: true });

const css = await transform(await unir(listar('css', 'href')), { loader: 'css', minify: true });
const js = await transform(await unir(listar('js', 'src')), { loader: 'js', minify: true });
await writeFile('dist/css/styles.min.css', css.code);
await writeFile('dist/js/main.min.js', js.code);

const precarga = ['fraunces-900-normal', 'karla-400-normal']
  .map(f => `<link rel="preload" href="assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('');
const final = html
  .replace(bloque('css'), () => precarga + '<link rel="stylesheet" href="css/styles.min.css">')
  .replace(bloque('js'), () => '<script src="js/main.min.js" defer></script>');
await writeFile('dist/index.html', await minify(final, {
  collapseWhitespace: true, conservativeCollapse: true, removeComments: true, minifyJS: true
}));
console.log('Listo: dist/');
