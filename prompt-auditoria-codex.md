Quero que você audite uma página usando o Vibe Code Glossary como referência.

Primeiro, leia estes arquivos do repositório do glossário:
1. `terms.json` — os 353 termos em 16 categorias, com explicação e palavras-chave.
2. `levantamento-completo.md` — o levantamento completo dos termos.
3. `planejamento-pagina.md` — o planejamento da página do glossário, com UI, menus, categorias e modal de exemplo.

Depois, analise a página alvo que eu indicar (código deste repositório, URL ou arquivos que eu enviar) procurando, com base nos termos e categorias do glossário:

1. **Erros de interface**: componentes quebrados ou mal usados, estados faltando (hover, focus, disabled, loading, empty, error, success), modal/tooltip/dropdown com comportamento incorreto, textos cortados, desalinhamentos, espaçamentos inconsistentes, contraste insuficiente.
2. **Coisas que faltam**: componentes e padrões esperados que a página não tem (ex.: feedback ao copiar/enviar com toast, skeleton loader, empty state, breadcrumb, busca com autocomplete, favicon, Open Graph para compartilhamento, página 404, bottom sheet no celular, pull to refresh quando fizer sentido).
3. **Responsivo e mobile**: layout quebrando no celular, áreas de toque pequenas, menu mobile, safe area, tipografia e espaçamentos em telas pequenas.
4. **Acessibilidade visual**: contraste, focus ring, navegação por teclado, alt text, tamanhos de fonte, prefers-reduced-motion.
5. **Consistência visual**: cores, border radius, sombras, tipografia, ícones e espaçamentos fora do padrão do resto da página.
6. **Oportunidades de melhoria**: onde um termo do glossário melhoraria a experiência (ex.: trocar spinner por skeleton loader, adicionar parallax/sticky com moderação, micro-interações, empty state mais útil) — separando o que é correção do que é só sugestão.

Regras:
- Não altere código nesta etapa. Primeiro só audite e reporte.
- Para cada achado, informe: termo do glossário relacionado, categoria, onde está o problema (arquivo e linha, ou área da página), gravidade (alta/média/baixa), por que é um problema, e a correção sugerida em forma de prompt curto que eu possa aprovar.
- Separe o relatório em: erros para corrigir, coisas que faltam, e sugestões de melhoria.
- Não invente problemas: se algo estiver correto, não liste. Se não conseguir verificar algo (ex.: comportamento que exige testar no celular), diga que não foi verificado.
- Termine com uma lista priorizada do que corrigir primeiro e pergunte se pode aplicar as correções.
