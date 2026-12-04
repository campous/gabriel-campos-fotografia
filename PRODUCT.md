# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pessoas em Sergipe e região buscando fotógrafo para casamentos, aniversários, ensaios, eventos corporativos e outros trabalhos. Chegam pelo Instagram, indicação ou busca, avaliam o portfólio e pedem orçamento pelo WhatsApp.

## Product Purpose

Site autoral de Gabriel Campos Fotografia para apresentar o fotógrafo, mostrar portfólio por categorias, explicar serviços e converter visitantes em pedidos de orçamento via WhatsApp. Sucesso: visitante entende quem é Gabriel, confia no trabalho e envia um pedido de orçamento com contexto.

## Positioning

Fotografia profissional com sensibilidade artística e olhar atento aos detalhes, transformando momentos reais em memórias que permanecem. Diferencial: presença pessoal do fotógrafo (quem está por trás da câmera) e organização clara por tipo de trabalho.

## Capabilities and Constraints

- Site público, sem login. Custo zero (Cloudflare Pages, plano gratuito).
- Publicação via Git push no `master`; build `npm run build`, saída `out`.
- Next.js 16 com `output: "export"` (estático). Sem backend.
- Preservar WhatsApp (+55 79 98498-0036), Instagram (@ocamposfoto, @camposlens), e-mail fotocampous@gmail.com, SEO/metadata, domínio gabrielcamposfotografia.com.br.
- Imagens otimizadas em WebP responsivo pelo pipeline existente (`scripts/optimize-images.mjs`, `assets/web` → `public/images/opt`).
- Formulário de orçamento: envia mensagem formatada para WhatsApp (sem backend). Manter botão flutuante de WhatsApp.
- Esporte removido do portfólio (decisão confirmada nesta sessão). Nova categoria Barbearia adicionada com 4 fotos.
- Foto pessoal do Gabriel para hero/sobre: espaço preparado; usuário fornecerá depois.

## Brand Commitments

- Nome: Gabriel Campos Fotografia.
- Predominância de preto; branco e cinza como complementares. Sem bege/marrom.
- Visual elegante, minimalista, sofisticado, profissional. Fotografias como destaque principal.
- Evitar excesso de elementos, efeitos, sombras e informações.
- Textos iniciais do hero fornecidos pelo usuário.

## Evidence on Hand

- Fotos existentes em `assets/web/` (casamento, aniversario-infantil, ensaios, corporativo, hero, about).
- 4 novas fotos de barbearia em `assets/web/barbearia/` (ICON-175/098/076/045).
- Referência de estrutura/navegação fornecida pelo usuário (menu lateral, páginas independentes, hero pessoal, portfólio por categorias com masonry, serviços com formulário pré-selecionado, contato com WhatsApp).

## Product Principles

- **Fotografia em primeiro lugar**: imagens lideram; interface recua.
- **Clareza e confiança**: navegação óbvia, informação honesta, sem invenção de credenciais.
- **Elegância contida**: preto/branco/cinza, tipografia refinada, movimento discreto.
- **Autoral e pessoal**: mostrar quem está por trás da câmera.
- **Fácil de manter**: estrutura simples para adicionar fotos, categorias e eventos.

## Accessibility & Inclusion

- pt-BR, contraste adequado, teclado, foco visível, `prefers-reduced-motion`, labels claros, responsivo mobile/desktop.
