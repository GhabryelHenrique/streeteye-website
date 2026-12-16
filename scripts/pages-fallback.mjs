// Prepara o build do Angular para o GitHub Pages (hospedagem estática, sem rewrite).
//
// O Pages só serve arquivos: /software sem um arquivo correspondente responde 404.
// Cada rota ganha uma cópia do index.html como software.html — o Pages serve
// /software a partir dele com 200 e sem redirecionar para /software/ (o que
// aconteceria com software/index.html). 404.html cobre o resto devolvendo o
// app, e o roteador do Angular decide o que mostrar.
//
// Uso: node scripts/pages-fallback.mjs [dist/streeteye-website/browser]

import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = process.argv[2] ?? 'dist/streeteye-website/browser';
const index = join(dist, 'index.html');
if (!existsSync(index)) {
  console.error(`index.html não encontrado em ${dist} — rode o build antes.`);
  process.exit(1);
}

// Rotas declaradas em src/app/app.routes.ts (exceto '' e '**').
const routes = [...readFileSync('src/app/app.routes.ts', 'utf8').matchAll(/path:\s*'([^'*]+)'/g)].map(
  (m) => m[1],
);

for (const route of routes) {
  copyFileSync(index, join(dist, `${route}.html`));
}
copyFileSync(index, join(dist, '404.html'));

if (!existsSync(join(dist, 'CNAME'))) {
  console.error('CNAME ausente no build: o domínio próprio deixaria de valer a cada deploy.');
  process.exit(1);
}

console.log(`fallback do Pages: ${routes.map((r) => '/' + r).join(', ')} + 404.html`);
