# Estudo de Animações - Gabriel Campos Fotografia

## 📊 Análise do Stack de Animações Atual

### Dependências Instaladas
- **gsap** (3.15.1) - Biblioteca principal de animações
- **@gsap/react** (2.1.2) - Hook useGSAP para integração com React 19
- **ScrollTrigger** - Plugin do GSAP para animações baseadas em scroll

### Padrões de Animação Existentes

#### 1. HomeHero.tsx
```
✅ Animações de Entrada (gsap.from)
   - Nome: desliza de baixo (yPercent: 115 → 0)
   - Fade-in elementos: opacity 0 → 1, y: 20 → 0
   - Imagem: escala suave (scale: 1.04 → 1)
   - Stagger entre elementos

✅ Parallax (Componente dedicado)
   - Movimento ao scroll usando ScrollTrigger
   - Escala inicial para efeito de zoom out suave
```

#### 2. Gallery.tsx
```
✅ Scroll Reveal com Batch ScrollTrigger
   - Itens entram ao chegar na viewport
   - autoAlpha (opacity + visibility)
   - Stagger: 0.07s entre itens
   - once: true (anima apenas uma vez)
```

#### 3. SelectedWork.tsx (Carrossel)
```
⚠️ Animações Básicas
   - Transição CSS simples (0.8s)
   - GSAP to() para movimento
   - Sem efeitos sutis entre slides
```

#### 4. Sidebar.tsx
```
✅ Menu com Clip-path
   - Animação de abertura circular
   - Menu links com fade + slide
```

## 🎨 Oportunidades de Melhoria

### 1. Carrossel (SelectedWork)
**Atual:** Apenas desliza horizontalmente
**Propostas:**
- Fade-in/fade-out entre slides
- Escala suave (1 → 1.02 → 1)
- Rotação discreta
- Parallax nos itens ao entrar

### 2. Seção HomeAbout
**Atual:** Sem animações sofisticadas
**Propostas:**
- Reveal ao scroll
- Imagem com parallax
- Texto com stagger de entrada

### 3. Interações de Hover
**Atual:** Transições CSS simples
**Propostas:**
- GSAP hover animations
- Scale + brightness coordinado
- Efeitos de glow/sombra

### 4. Scroll-triggered Sections
**Atual:** Apenas Gallery e Home
**Propostas:**
- Todas as seções com reveal suave
- Timeline de scroll
- Efeitos de parallax mais sofisticados

## 📋 Boas Práticas Já Implementadas

✅ Respeita `prefers-reduced-motion` (acessibilidade)
✅ Usa `gsap.context()` para proper cleanup
✅ Registra plugins corretamente (`gsap.registerPlugin()`)
✅ Hook `useGSAP` para integração com React
✅ ScrollTrigger com `invalidateOnRefresh`
✅ Timing cuidadoso (ease functions apropriadas)

## 🚀 Skills de Animação Recomendadas para Instalar

### Opções (escolher conforme necessário):
1. **Framer Motion** - Alternativa leve a GSAP
2. **Three.js** - Se quiser 3D (overkill para este projeto)
3. **Lottie React** - Para animações em JSON
4. **React Spring** - Physics-based animations

**Recomendação:** Manter GSAP (já instalado e bem usado)

## 📈 Métricas de Performance

**Acessibilidade:** 
- ✅ Respeita preferências de movimento reduzido
- ✅ Sem epilepsy risk (easing functions suaves)

**Performance:**
- ✅ Usa `will-change` em elementos críticos
- ✅ Transições CSS onde apropriado
- ⚠️ ScrollTrigger pode impactar em mobile (monitor)

## 🎯 Recomendações Priorizadas

### Priority 1: Melhorar Carrossel
- Adicionar fade entre slides
- Escala suave no centro
- Indicadores com animação

### Priority 2: Seções com Scroll
- HomeAbout com reveal
- Imagens com parallax
- Stagger de texto

### Priority 3: Micro-interações
- Hover effects mais sofisticados
- Link animations elegantes
- Button animations refinadas

### Priority 4: Efeitos Avançados
- Scroll timeline para seções
- Morphing effects
- Distortion effects (shaders)

## 🔧 Como Adicionar Novas Animações

### Template Padrão (useGSAP):
```typescript
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function MyComponent() {
  const root = useRef(null);

  useGSAP(() => {
    // Suas animações aqui
    gsap.from("[data-element]", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power3.out",
    });
  }, { scope: root });

  return <div ref={root}>{/* conteúdo */}</div>;
}
```

## 📚 Recursos Estudados

- Parallax.tsx: Motion baseada em scroll
- Gallery.tsx: Batch ScrollTrigger
- HomeHero.tsx: Staggered entrance animations
- globals.css: Timing functions e easing

## ✨ Próximos Passos

1. Aplique melhorias no carrossel
2. Adicione scroll reveals em outras seções
3. Refine micro-interações
4. Test em diferentes devices
5. Monitor performance

---

**Data:** 2026-12-04
**Versão:** 1.0
