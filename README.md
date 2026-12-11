# Vibe Code Glossary

Glossário visual de webdesign e vibe coding em português. São 353 termos de 16 categorias, com busca por descrição, exemplos visuais e prompts copiáveis. O site é um aplicativo estático em React, Vite e Tailwind CSS, com Framer Motion, GSAP/ScrollTrigger e Lucide.

## Rodar localmente

Use Node.js 20.19+ ou 22.12+.

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite. Para rodar os testes de catálogo e busca e gerar a versão de produção:

```bash
npm test
npm run build
npm run preview
```

O build fica em `dist/`. A publicação no GitHub Pages usa a base `/VibeCodeGlossary-Site/`. Os links diretos usam `#/termo/<id>`, que funciona no Pages sem redirecionamento de rotas. O workflow verifica o catálogo e gera o build a cada push na `main`.

## Adicionar um termo

1. Registre o termo em `levantamento-completo.md` na categoria correspondente. Acrescente a linha no mesmo formato dos demais e ajuste os totais documentados.
2. Acrescente o mesmo termo, na mesma ordem, a `terms.json`. Use um `id` em minúsculas com hífens, `name` em inglês, `nicknamePt` ou `null`, e um `category` existente em `categories` no mesmo arquivo.
3. Preencha `difficulty` (`basico`, `intermediario` ou `avancado`), `short`, `long`, `seenWhen`, `keywords`, `demoType` e `promptExample`. Inclua palavras que as pessoas usariam para descrever o recurso. Use IDs em `variations` e `related`, e objetos `{ "id": "...", "difference": "..." }` em `notConfuseWith`. Use listas vazias quando não houver variações ou comparações cabíveis.
4. Para uma demo, registre o comportamento em `src/Demo.jsx`. Os tipos são `interactive`, `loop`, `scroll`, `playground`, `comparison` e `reference`. O tipo `reference` usa as pranchas de `src/Reference.jsx`.
5. Atualize as contagens esperadas em `test/glossary.test.js` e rode `npm test`.

## Cobertura dos exemplos

- **Interações** · Dropdown menu, Drawer / offcanvas, Tabs, Pagination, Command palette, Copy button, Password input, Checkbox, Radio button, Toggle switch, Range slider, Quantity stepper, Rating input, Accordion, Carousel / slider, Modal, Confirmation dialog, Toast, Snackbar, Tooltip, Popover, Progress bar, Notification badge, Bottom sheet, Pricing toggle.
- **Animações em loop** · Skeleton loader, Loading spinner, Pulse, Shimmer, Marquee, Typewriter effect, Counter animation, Gradient animation.
- **Rolagem** · Scrollspy, Parallax, Scroll-trigger, Scroll-linked, Sticky, Horizontal scroll.
- **Playgrounds** · Primary color, Linear gradient, Radial gradient, Opacity / transparency, Font weight, Line height, Letter spacing, Border radius, Shadow / elevation, Padding, Margin, Gap.
- **Comparativos** · Primary button, Secondary button, Ghost button, Outline button, Pill button, Serif font, Sans-serif font, Monospace font, Sharp corners, Rounded corners, Pill shape, Squircle, Circle shape, Outline icon, Filled icon, Duotone icon, Glassmorphism, Neumorphism, Claymorphism, Neo-brutalism, Flat design.

Os demais 281 termos usam ilustrações estáticas originais. Alguns têm prancha própria e os outros usam a prancha da categoria, com o nome e a legenda do termo. O levantamento e o planejamento originais permanecem na raiz.

## Próximas fases

- Fase 2 · Demos ou playgrounds específicos para os termos que hoje têm referência estática, comparativos mais completos e revisão editorial das descrições geradas a partir do levantamento.
- Fase de estudo · Favoritos, progresso, trilhas por categoria e quiz.
