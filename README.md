# Vibe Code Glossary

Glossário visual de webdesign e vibe coding em português. São 362 termos de 16 categorias, com busca por descrição, exemplos visuais e prompts copiáveis. O site é um aplicativo estático em React, Vite e Tailwind CSS, com Framer Motion, GSAP/ScrollTrigger e Lucide.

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

| Tipo | Termos |
|---|---:|
| Interações | 119 |
| Animações em loop | 8 |
| Rolagem | 10 |
| Playgrounds | 12 |
| Comparativos | 23 |
| Referências visuais | 190 |

A [auditoria nominal](auditoria-exemplos.md) reúne as demos acrescentadas e as referências mantidas. Cada referência explica no modal por que usa uma prancha visual. A verificação automática confere que todos os termos têm um exemplo definido.

## Próximas fases

- Fase 2 · Demos ou playgrounds específicos para os termos que hoje têm referência estática, comparativos mais completos e revisão editorial das descrições geradas a partir do levantamento.
- Fase de estudo · Favoritos, progresso, trilhas por categoria e quiz.
