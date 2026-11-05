# Gabriel Campos Fotografia

Website de portfólio premium para o fotógrafo Gabriel Campos. Construído com
Next.js (App Router), TypeScript, Tailwind CSS e exportação estática publicada
na Cloudflare Pages.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Build de produção e verificação:

```bash
npm run build
npm run start
npm run lint
```

## Onde editar cada conteúdo

Todo o conteúdo é **centralizado** — para alterar o site, você não precisa tocar em
componentes:

| O que editar | Arquivo |
| --- | --- |
| WhatsApp, Instagram, e-mail, textos do hero/sobre, CTAs, redes | `src/config/site.ts` |
| Fotografias, categorias, legendas e watermarks do portfólio | `src/data/portfolio.ts` |
| Imagens em destaque (Histórias) | `src/data/featured.ts` |
| Serviços e mensagens de orçamento | `src/data/services.ts` |
| Depoimentos | `src/data/testimonials.ts` |
| Processo (Como funciona) | `src/config/site.ts` |
| SEO, sitemap e OG | `src/config/site.ts` + `src/app/` |

### Passos rápidos

1. **Seu número de WhatsApp** — em `src/config/site.ts`, altere `whatsapp.number`
   (somente número com DDI: `5511999999999`) e `whatsapp.display`.
2. **Instagram e e-mail** — mesmos campos em `src/config/site.ts`.
3. **Adicionar fotografias** — coloque os arquivos originais em
   `assets/masters/<categoria>/` (ficam fora do site e não são commitados) e
   salve as versões web em `public/images/web/<categoria>/`. As versões web são
   referenciadas em `src/data/portfolio.ts`:

   ```ts
   {
     id: "ani-07",
     src: "/images/web/aniversarios/07.jpg", // caminho da versão web
     alt: "Descrição da fotografia",
     title: "Legenda opcional exibida no lightbox",
     cols: 1,   // 1 ou 2 colunas no desktop
     rows: 2,   // 1 a 3 linhas no desktop
     watermark: true, // aplica marca d'água discreta
   }
   ```

   Depois rode `npm run images` (ou apenas `npm run dev`/`npm run build`): as
   variantes responsivas em WebP são geradas automaticamente em
   `public/images/opt/` a partir das versões web.

   O item é 100% editável: `cols`, `rows`, `mobileCols`, `mobileRows`, `title`,
   `watermark` são opcionais. Para **remover** as imagens de demonstração
   (Unsplash), basta apagar os itens existentes dos arrays.

4. **Nova categoria de portfólio** — adicione o nome em `portfolioCategories` em
   `src/data/portfolio.ts` e crie um array com as imagens. Nada mais muda.

5. **Fotos de produção** — recomenda-se exportar WebP/JPEG comprimido (máx.
   ~2000 px no lado maior, qualidade 75–80). O site nunca exibe arquivos
   originais da câmera.

## Performance e imagem

- O site é **100% estático** (`output: "export"`): o build gera a pasta `out/`,
  publicada na Cloudflare Pages — sem servidor, sem funções, sem custo.
- `next/image` com `sizes` responsivos, lazy loading nativo e loader próprio
  (`src/lib/image-loader.ts`).
- No `prebuild`, `scripts/optimize-images.mjs` gera variantes WebP responsivas
  (640 / 1080 / 1600 / 2200 px) a partir de `assets/web`, sem ampliar e sem
  alterar enquadramento ou cor. O navegador baixa só a largura necessária.
- As imagens do portfólio só renderizam por categoria selecionada (sob demanda).
- O hero é o único carregamento prioritário (`fetchPriority="high"` + eager).
- Cache de longo prazo para imagens e assets em `public/_headers`.

## Publicação (Cloudflare Pages)

1. O projeto está conectado ao repositório do GitHub. **Todo `git push` no
   branch `master` publica automaticamente.**
2. Configuração usada no Cloudflare Pages:
   - Build command: `npm run build`
   - Output directory: `out`
   - Variável de ambiente: `NODE_VERSION=22`
3. Deploy manual (opcional, quando necessário):
   `npm run build` e depois
   `npx wrangler pages deploy out --project-name=gabriel-campos-fotografia --branch=master`
4. Em `src/config/site.ts`, `site.url` deve apontar para o domínio final — o
   campo alimenta sitemap, robots, canonical e Open Graph.

### Fluxo para adicionar fotos

1. Coloque a versão web em `assets/web/<categoria>/`.
2. Referencie em `src/data/portfolio.ts`.
3. `git commit` + `git push` — o Cloudflare gera as variantes WebP e publica.


## Observações

- As fotografias atuais são placeholders de demonstração (Unsplash) e devem ser
  substituídas pelas fotos reais do fotógrafo.
- Direitos autorais das imagens placeholder pertencem aos autores no Unsplash.