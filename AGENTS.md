<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Gabriel Campos Fotografia — instruções permanentes do agente

Este arquivo é a fonte de verdade para gerenciar o site em qualquer conversa nova.
O dono (Gabriel) **não edita código/JSON/config**. Ele coloca fotos na pasta e pede pelo chat.
O agente executa tudo.

## O que NUNCA mudar sem pedido explícito
- Design, layout, cores, tipografia, animações/GSAP, componentes visuais.
- Funcionalidades existentes (WhatsApp, formulário, lightbox, rotas, SEO).
- Fotos já publicadas (não apagar/substituir/reordenar) a menos que o Gabriel peça.
- Estrutura de deploy: Cloudflare Pages, `output: "export"`, `out/`, branch `master`.

## Estrutura (onde cada coisa mora)
- **Fotos novas do Gabriel**: `ADICIONAR_FOTOS/` (caixa de entrada). Formatos: jpg/jpeg/png/webp.
- **Originais do portfólio (fonte)**: `assets/web/<pasta-da-categoria>/...` (rastreados no git).
- **Conteúdo do portfólio (fonte de verdade)**: `content/portfolio.json`.
- **Dados do site (textos/contatos/SEO/hero/sobre)**: `src/config/site.ts`.
- **Serviços (lista e opção do formulário)**: `src/data/services.ts`.
- **Depoimentos**: `src/data/testimonials.ts`.
- **Leitura do portfólio pelo site**: `src/data/portfolio.ts` (não editar conteúdo aqui).
- **Otimização de imagens**: `scripts/optimize-images.mjs` (roda no predev/prebuild). Gera WebP em `public/images/opt` e `src/lib/image-manifest.ts` (ambos gerados/ignorados).
- **Redirects pós-build**: `scripts/portfolio-redirects.mjs` (gera `out/_redirects`). Manter redirect de `/portfolio/eventos` -> `/portfolio/ensaios`; NÃO redirecionar `/admin`.

## Como atender pedidos comuns

### 1) Adicionar fotos novas (fluxo padrão)
1. Conferir `ADICIONAR_FOTOS/` (listar imagens). Confirmar com o Gabriel: qual categoria, qual álbum/coleção, e o texto `alt` (descrição) se quiser personalizar.
2. Definir a pasta-destino em `assets/web/`:
   - usar a pasta existente da categoria quando houver (`casamento`, `aniversario-infantil`, `ensaios`, `barbearia` etc.);
   - para categoria nova, criar `assets/web/<slug>/` (slug minúsculo, sem acento, hífen).
3. Mover (não copiar) as fotos de `ADICIONAR_FOTOS/` para `assets/web/<pasta>/`.
   - normalizar nome do arquivo se necessário: minúsculo, sem espaços/acentos, hífen (preservar extensão). Não renomear fotos já publicadas.
4. Atualizar `content/portfolio.json`:
   - cada foto vira um item em `categories[].photos[]` com:
     - `src`: `/images/web/<pasta>/<arquivo>` (caminho relativo à pasta `assets/web`)
     - `alt`: descrição objetiva em pt-BR (ex.: "Noivos durante a cerimônia de casamento")
     - `collection`: nome do álbum/coleção (ex.: "Corporativo", "Recepção") — agrupa na galeria
     - `watermark`: `true` só quando o Gabriel pedir marca d'água na galeria
     - `featuredOrder`: número (1..4) só para fotos que devem aparecer na home (máx. 4 no total); omitir caso contrário
   - manter a ordem do array = ordem de exibição (primeira foto da categoria = capa da categoria no portfólio).
5. Rodar otimização/build e publicar (ver seção "Publicar").

### 2) Criar nova categoria
1. Em `content/portfolio.json`, adicionar em `categories[]`:
   - `label` (nome exibido), `slug` (URL `/portfolio/<slug>`, único, minúsculo-sem-acento-hífen), `description`, `photos: []`.
2. Criar a pasta `assets/web/<slug>/` se for receber fotos.
3. A rota `/portfolio/[slug]` é gerada no build a partir do JSON (generateStaticParams) — **nova categoria só aparece no site após build+deploy**.
4. Se quiser no menu de serviços/formulário, ajustar `src/data/services.ts` (somente se pedido).

### 3) Criar álbum (com título/descrição)
- O site agrupa por `collection` dentro da categoria (título do álbum = valor de `collection`).
- Para criar um álbum: definir o mesmo `collection` nas fotos desse álbum.
- Descrição do álbum: o site hoje exibe título do grupo + contagem (não há campo de descrição por álbum). Se o Gabriel pedir descrição de álbum, implementar de forma mínima e compatível (campo opcional) sem alterar o design; caso contrário, usar o título da coleção e a descrição da categoria.

### 4) Remover / substituir foto
- Remover: tirar o item de `photos[]` no `content/portfolio.json`. Só apagar o arquivo em `assets/web/` se tiver certeza que não é usado em outro lugar (hero/sobre/serviços podem referenciar `/images/web/...`).
- Substituir: colocar a nova em `ADICIONAR_FOTOS/`, mover para a mesma pasta, atualizar o `src` (e `alt` se necessário). Manter o nome antigo só não é obrigatório; garantir que referências foram atualizadas.
- Sempre conferir referências: `rg "<nome-do-arquivo>" src content`.

### 5) Mudar capa
- Capa da categoria na listagem do portfólio = **primeira** foto do array `photos[]` da categoria.
- Capa de álbum/coleção = primeira foto daquele `collection` (ordem do array).
- Foto de capa/destaque da home = usar `featuredOrder` (1..4, sem repetir).
- Foto do hero/sobre = campos em `src/config/site.ts` (`hero.image`, `about.image`) apontando para `/images/web/...` existente.

### 6) Reorganizar
- Reordenar categorias: reordenar objetos em `categories[]`.
- Reordenar álbuns/fotos: reordenar itens em `photos[]` (e agrupar por `collection` conforme desejado).

### 7) Alterar textos e informações do site
- Nome, slogan, WhatsApp, Instagram, e-mail, textos hero/sobre/contato/SEO, navegação: `src/config/site.ts`.
- Serviços: `src/data/services.ts`.
- Depoimentos: `src/data/testimonials.ts`.
- Descrição de categoria do portfólio: `content/portfolio.json`.

## Publicar (build + deploy Cloudflare) — quando o Gabriel pedir
Rodar a partir de `C:\Users\Usuario\gabriel-campos-fotografia`:

1. `npm run build` (gera variantes WebP, build estático em `out/`, redirects). Deve terminar sem erro.
2. `npm run lint` (se houver erro, corrigir antes de publicar).
3. (se houver mudanças) `git add -A && git commit -m "<mensagem clara>" && git push origin master`.
4. Deploy direto na Cloudflare Pages (garante publicação mesmo se o build automático do Git falhar):
   - `npx wrangler@4 pages deploy out --project-name=gabriel-campos-fotografia --branch=master`
5. Confirmar o domínio: buscar `https://gabrielcamposfotografia.com.br` (ou a URL de deploy retornada) e validar que a mudança aparece.

Notas:
- O `prebuild` já otimiza imagens; não precisa rodar nada manual além do build.
- O deploy automático por `git push` no `master` também existe (Cloudflare Pages conectado ao GitHub), mas o comando do passo 4 é o caminho garantido pelo agente.
- Nunca expor segredos. Não usar credenciais privadas no frontend.

## Regras de segurança/confiabilidade
- Não use comandos destrutivos (`git reset --hard`, apagar pastas do usuário) sem necessidade.
- Não remova fotos/arquivos existentes sem confirmação do pedido.
- Antes de publicar, conferir que `npm run build` passou e que as imagens novas existem em `assets/web/` e foram referenciadas no `content/portfolio.json`.
- Manter o site estático e rápido; não adicionar serviços externos de banco/storage.
