# Gabriel Campos Fotografia

Website de portfólio premium para o fotógrafo Gabriel Campos. Construído com
Next.js (App Router), TypeScript, Tailwind CSS e hospedagem otimizada para Vercel.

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
   `public/images/portfolio/<categoria>/` e peça para otimizá-los. As versões
   web ficam em `public/images/web/<categoria>/` (os originais não são
   commitados no git) e são referenciadas em `src/data/portfolio.ts`:

   ```ts
   {
     id: "ani-07",
     src: "/images/web/aniversarios/07.jpg", // caminho otimizado
     alt: "Descrição da fotografia",
     title: "Legenda opcional exibida no lightbox",
     cols: 1,   // 1 ou 2 colunas no desktop
     rows: 2,   // 1 a 3 linhas no desktop
     watermark: true, // aplica marca d'água discreta
   }
   ```

   O item é 100% editável: `cols`, `rows`, `mobileCols`, `mobileRows`, `title`,
   `watermark` são opcionais. Para **remover** as imagens de demonstração
   (Unsplash), basta apagar os itens existentes dos arrays.

4. **Nova categoria de portfólio** — adicione o nome em `portfolioCategories` em
   `src/data/portfolio.ts` e crie um array com as imagens. Nada mais muda.

5. **Fotos de produção** — recomenda-se exportar WebP/JPEG comprimido (máx.
   ~2000 px no lado maior, qualidade 75–80). O site nunca exibe arquivos
   originais da câmera.

## Performance e imagem

- `next/image` com formatos AVIF/WebP automáticos, lazy loading, `sizes`
  responsivos e cache configurado em `next.config.ts`.
- As imagens do portfólio só renderizam por categoria selecionada (sob demanda).
- O hero é o único carregamento prioritário (`fetchPriority="high"` + eager).

## Disponibilidade para Vercel

1. `git init && git add . && git commit`
2. Importe o repositório em https://vercel.com/new
3. Em `src/config/site.ts`, atualize `site.url` para o domínio final (o campo
   alimenta sitemap, robots, canonical e Open Graph).

## Observações

- As fotografias atuais são placeholders de demonstração (Unsplash) e devem ser
  substituídas pelas fotos reais do fotógrafo.
- Direitos autorais das imagens placeholder pertencem aos autores no Unsplash.