# StreetEye AI — site institucional

Site de [streeteye.com.br](https://streeteye.com.br). A StreetEye transforma a frota de ônibus
que já circula pela cidade em sensores que mapeiam o pavimento toda semana, abrem ordens de
serviço e conferem se cada reparo foi feito — com a IA rodando no próprio dispositivo, sem
vídeos na nuvem.

Angular 22 (componentes standalone), Leaflet para o mapa de Uberlândia, ícones
[Lucide](https://lucide.dev) e testes com Vitest.

## Rodar localmente

```bash
npm install
npm start        # http://localhost:4200
npm test         # testes unitários (Vitest)
npm run build    # build de produção em dist/streeteye-website/browser
```

## Publicação

O site é servido pelo GitHub Pages a partir da branch `gh-pages`, no domínio `streeteye.com.br`.
Para publicar a versão atual da `main`:

```bash
npm run deploy
```

O script faz o build de produção, roda `scripts/pages-fallback.mjs` — que cria `software.html`,
`hardware.html` e `404.html` a partir do `index.html`, para que links diretos para as rotas
respondam com o app (o Pages é estático e não reescreve rotas de SPA) — e envia o resultado
para a `gh-pages` com o `angular-cli-ghpages`, mantendo o `CNAME` do domínio.

## Dados do mapa

`public/gtfs/routes.json` traz os traçados das 131 linhas de ônibus de Uberlândia, obtidos do
serviço de roteirização do transporte público e simplificados com `scripts/simplify_routes.py`.
Servem para ilustrar a cobertura e não constituem base oficial da SETTRAN. A camada de mapa é
do [OpenStreetMap](https://www.openstreetmap.org/copyright).
