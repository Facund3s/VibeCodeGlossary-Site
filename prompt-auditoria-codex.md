Quero que você audite uma página usando o Vibe Code Glossary como referência, comparando os termos do glossário com os elementos que já existem no meu site para encontrar erros, lacunas e melhorias.

Primeiro, leia estes arquivos do repositório do glossário (Facund3s/VibeCodeGlossary-Site):
1. `terms.json` — os termos do glossário em suas categorias, com explicação, palavras-chave, tipo de demo e exemplo de prompt. Confira a contagem atual no arquivo, sem assumir um número fixo.
2. `levantamento-completo.md` — o levantamento completo dos termos.
3. `atualizacoes-pendentes.md` — termos aprovados que ainda não entraram no glossário; considere-os também como referência, marcando que são pendentes.

## Etapa 1 — Inventário do meu site

Antes de criticar qualquer coisa, faça um inventário dos elementos que já existem na página alvo que eu indicar (código deste repositório, URL ou arquivos que eu enviar):

- Liste os componentes, padrões e efeitos encontrados: navegação, botões, formulários, cards, modais, animações, estados, ícones, tipografia, cores, espaçamentos, comportamentos mobile etc.
- Para cada elemento encontrado, diga qual termo do glossário ele corresponde. Se um elemento do site não tiver termo correspondente no glossário, anote como possível termo novo para o glossário.
- Monte uma tabela de cobertura: categoria do glossário × quantos termos dessa categoria o site já usa × quais são. Isso mostra onde o site está bem servido e onde está pobre.

## Etapa 2 — Comparação glossário × site

Com o inventário em mãos, compare o glossário inteiro com o site e procure:

1. **Erros de interface**: componentes quebrados ou mal usados em relação à definição do glossário, estados faltando (hover, focus, disabled, loading, empty, error, success), modal/tooltip/dropdown com comportamento incorreto, textos cortados, desalinhamentos, espaçamentos inconsistentes, contraste insuficiente.
2. **Coisas que faltam**: componentes e padrões do glossário que o site não tem e deveria ter (ex.: feedback ao copiar/enviar com toast, skeleton loader, empty state, breadcrumb, busca com autocomplete, favicon, Open Graph para compartilhamento, página 404, bottom sheet no celular, pull to refresh quando fizer sentido). Para cada lacuna, explique em que situação real do site ela faria falta — não sugira termo só porque ele existe no glossário.
3. **Substituições e upgrades**: onde um elemento atual do site poderia ser trocado ou melhorado por outro termo do glossário (ex.: spinner por skeleton loader, placeholder sozinho por floating label, alert do navegador por confirmation dialog, menu simples por command palette, lista sem fim por infinite scroll ou pagination). Compare o antes e o depois e diga o ganho concreto.
4. **Termos subaproveitados**: termos do glossário relevantes para o tipo do meu site que ainda não aparecem em nenhuma página, ordenados pelo impacto que teriam. Separe "vale adicionar agora" de "só se o site crescer".
5. **Responsivo e mobile**: layout quebrando no celular, áreas de toque pequenas, menu mobile, safe area, tipografia e espaçamentos em telas pequenas, padrões mobile do glossário que faltam.
6. **Acessibilidade visual**: contraste, focus ring, navegação por teclado, alt text, tamanhos de fonte, prefers-reduced-motion.
7. **Consistência visual**: cores, border radius, sombras, tipografia, ícones e espaçamentos fora do padrão do resto da página; elementos iguais com aparências diferentes e elementos diferentes com a mesma aparência.
8. **Excesso e ruído**: animações, efeitos ou componentes do glossário usados demais, competindo entre si ou atrapalhando a leitura — melhoria também é remover.

## Regras do relatório

- Não altere código nesta etapa. Primeiro só audite, compare e reporte.
- Para cada achado, informe: termo do glossário relacionado, categoria, onde está no site (arquivo e linha, ou área da página), gravidade ou impacto (alto/médio/baixo), esforço estimado para corrigir/adicionar (baixo/médio/alto), por que é um problema ou uma oportunidade, e a correção/melhoria sugerida em forma de prompt curto que eu possa aprovar.
- Separe o relatório em: inventário e cobertura, erros para corrigir, coisas que faltam, substituições e upgrades, e sugestões de melhoria.
- Não invente problemas nem lacunas: se algo estiver correto, não liste; se um termo do glossário não fizer sentido para o meu site, não sugira. Se não conseguir verificar algo (ex.: comportamento que exige testar no celular), diga que não foi verificado.
- Termine com uma lista priorizada por impacto × esforço do que fazer primeiro, separando correções de melhorias, e pergunte se pode aplicar as correções.
