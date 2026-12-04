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
| Categorias, coleções, fotos, marcas d’água e destaques da página inicial | Pages CMS → **Portfólio** (`content/portfolio.json`) |
| Serviços e mensagens de orçamento | `src/data/services.ts` |
| Depoimentos | `src/data/testimonials.ts` |
| Processo (Como funciona) | `src/config/site.ts` |
| SEO, sitemap e OG | `src/config/site.ts` + `src/app/` |

### Passos rápidos

1. **Seu número de WhatsApp** — em `src/config/site.ts`, altere `whatsapp.number`
   (somente número com DDI: `5511999999999`) e `whatsapp.display`.
2. **Instagram e e-mail** — mesmos campos em `src/config/site.ts`.

### Editar o portfólio pelo navegador

1. Acesse [o painel do site](https://gabrielcamposfotografia.com.br/admin) e entre
   com a conta GitHub que administra o projeto. No primeiro acesso, se solicitado,
   instale o aplicativo **Pages CMS** apenas no repositório `campous/gabriel-campos-fotografia`.
2. Abra esse repositório, selecione a branch `master` e clique em **Portfólio**.
3. Em **Categorias**, abra uma categoria ou adicione uma nova. O **Nome** aparece
   no menu; o **Endereço** define o link (por exemplo, `ensaios` → `/portfolio/ensaios`).
4. Em **Fotos**, selecione uma imagem da biblioteca ou envie um JPG, PNG ou WebP
   e escreva a descrição. Use o mesmo nome em **Coleção** nas fotos de um mesmo
   trabalho, como `Corporativo`. Arraste para reordenar: a primeira é a capa.
5. Clique em **Save** para publicar. A Cloudflare atualiza o site depois do build.

Para tirar uma foto da galeria, remova o item da lista **Fotos**. Apagar ou
renomear o arquivo na **Biblioteca de fotos** também afeta outros lugares que o usam.
Envie versões para web: os arquivos da biblioteca ficam no repositório público.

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

Para a edição local, as imagens da biblioteca ficam em `assets/web/` e o portfólio
em `content/portfolio.json`. O Pages CMS edita esses mesmos arquivos pelo navegador.
