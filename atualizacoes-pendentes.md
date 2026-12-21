# Atualizações pendentes do Vibe Code Glossary

Este arquivo guarda termos e melhorias aprovados, mas que ainda **não** foram adicionados ao site. A ideia é acumular aqui e, quando houver tempo, revisar tudo de uma vez e adicionar em lote.

## Como usar

1. Revise cada item pendente abaixo.
2. Ao adicionar um termo ao site, siga o passo a passo do `README.md` do repositório `Facund3s/VibeCodeGlossary-Site`:
   - registrar no `levantamento-completo.md`, na categoria correspondente, ajustando os totais;
   - acrescentar o mesmo termo, na mesma ordem, ao `terms.json`;
   - registrar a demo em `src/Demo.jsx`, quando houver;
   - atualizar as contagens esperadas em `test/glossary.test.js`;
   - rodar `npm test` e `npm run build`.
3. Depois de adicionar, mude o status do item para **Adicionado** (com a data) ou remova o item da lista de pendentes.

## Instrução para a próxima sessão de código

Na próxima vez que for mexer no código do site, o Codex (ou qualquer IA trabalhando no repositório) deve confirmar que **todos os termos do glossário têm algum exemplo no modal, de preferência visual e testável na prática**:

1. Cruze o `terms.json` com `src/Demo.jsx` e `src/Reference.jsx` e monte a conta: quantos termos têm demo ao vivo (`interactive`, `loop`, `scroll`, `playground` ou `comparison`), quantos têm só referência visual (`reference`) e quantos estão sem exemplo nenhum.
2. Liste nominalmente qualquer termo sem exemplo ou com exemplo quebrado, e corrija: todo termo precisa abrir o modal com algo para ver — idealmente algo para clicar, rolar, arrastar ou comparar, não só texto.
3. Para os termos que hoje têm só referência visual, avalie quais conseguem virar demo ao vivo testável e implemente os viáveis, começando pelos mais usados. Os que continuarem como referência devem ter um motivo claro (ex.: conceito abstrato ou comportamento que depende do sistema operacional).
4. Teste na prática os exemplos alterados ou criados, incluindo no celular: o modal abre, a demo responde ao clique/toque/rolagem, dá para repetir/pausar animações em loop e fechar com X, clique fora e Esc.
5. Ao final, reporte a cobertura final por tipo de demo, o que foi corrigido/criado e o que restou como referência visual com o motivo. Rode `npm test` e `npm run build` antes de entregar.

## Instrução: exemplos visuais reais das 18 animações de texto

Na próxima sessão de código, o Codex (ou qualquer IA trabalhando no repositório) deve garantir que o glossário tenha exemplos visuais reais e testáveis das 18 animações de texto listadas no prompt abaixo — cada efeito rodando de verdade no modal do termo, não imagem parada nem só descrição. Siga o prompt na íntegra: primeiro o inventário em tabela (o que já existe, o que está pendente, o que é novo e como está a demo de cada um), esperando o OK do Felipe, e só depois a implementação, com testes, build e relatório final, sem commit/push/deploy sem perguntar.

<details>
<summary>Prompt completo (18 animações de texto)</summary>

Quero que o Vibe Code Glossary tenha exemplos visuais reais e testáveis das 18 animações de texto abaixo, no mesmo espírito de um vídeo de referência que vi: cada efeito rodando de verdade na tela, não uma imagem parada nem só uma descrição.

As 18 animações são:

1. Split-flap — placa de aeroporto: letras virando como painel de embarque até formar a palavra
2. Typewriter — máquina de escrever: texto digitado letra a letra com cursor piscando
3. Scramble decode — decodificar: letras embaralhadas que vão se resolvendo até formar a palavra
4. Mask slide — subir da máscara: linhas de texto subindo de trás de uma máscara invisível
5. Gradient flow — degradê que corre: gradiente animado fluindo dentro das letras
6. Cascade words — palavras em cascata: palavras entrando uma depois da outra (stagger)
7. Variable font weight — peso variável: fonte que engrossa e afina animando o peso
8. Highlight — destaque: palavra ganhando destaque visual animado
9. Marker highlight — marca-texto: faixa de marca-texto pintando atrás da palavra
10. Counter — contador: número contando até o valor final
11. Rotate word — palavra que gira: uma palavra do título trocando em rotação (ex.: "Faço marca / site / design")
12. Reveal on scroll — revelar no scroll: frase sendo revelada conforme rola
13. Outline to fill — contorno que enche: texto só com contorno que vai preenchendo
14. Circle text — texto em círculo: letras dispostas em círculo, girando
15. Squiggle underline — sublinhado ondulado: sublinhado em onda desenhado sob a palavra
16. 3D extrude — profundidade 3D: texto com extrusão 3D, camadas atrás da letra
17. Text mask — foto dentro da letra: imagem recortada dentro do formato das letras
18. Strike and replace — riscar e trocar: palavra riscada e substituída por outra (ex.: "Genérico" → "Autoral")

## Etapa 1 — inventário antes de mexer (me mostre e espere meu OK)

Leia `terms.json`, `levantamento-completo.md`, `atualizacoes-pendentes.md`, `src/Demo.jsx` e `src/Reference.jsx` e monte uma tabela com as 18 animações acima, dizendo para cada uma:

- já existe como termo no glossário? Qual o id e o nome?
- está só no arquivo de pendentes?
- não existe ainda?
- a demo atual dela é ao vivo e testável (interactive, loop, scroll, playground ou comparison) ou é só referência visual/parada?

Referências que eu já sei e que você deve conferir: Typewriter effect, Mask, Gradient text, Gradient animation, Highlight / marker text, Counter animation, Scroll-trigger, Outline text e Underline link style já existem; Stagger está nos pendentes. Split-flap, scramble decode, variable font weight, rotate word, circle text, 3D extrude, text mask e strike and replace provavelmente são termos novos. Não confie só nisso: confirme no código e me mostre a tabela antes de implementar.

## Etapa 2 — implementação (depois do meu OK na tabela)

1. Para cada uma das 18, o modal do termo precisa ter um exemplo visual real, rodando de verdade:
   - animação em loop ou com botão de repetir, para dar para ver de novo sem fechar e abrir o modal;
   - quando fizer sentido, controle simples para testar na prática (ex.: trocar o texto, velocidade, ou clicar para disparar);
   - reveal on scroll com uma mini área rolável dentro do modal;
   - counter contando de verdade até um valor, com formatação brasileira (ex.: R$ 12.480);
   - text mask com uma imagem real dentro das letras (pode ser gradiente/foto gerada em CSS, sem depender de imagem externa que possa quebrar).
2. Termos que já existem: melhore a demo se ela hoje for só referência ou fraca, sem mudar nome, categoria nem explicação sem me avisar.
3. Termos novos: adicione seguindo o passo a passo do `README.md` — linha no `levantamento-completo.md` na categoria certa (provavelmente Animações e transições ou Tipografia; justifique a escolha), objeto no `terms.json` na mesma ordem e no mesmo esquema dos outros (id, name, nicknamePt em português, category, difficulty, short, long, seenWhen, keywords de busca em português, demoType, promptExample, variations, notConfuseWith, related), demo em `src/Demo.jsx` e contagens atualizadas em `test/glossary.test.js`.
4. Se usar algum termo que está nos pendentes (ex.: Stagger para cascade words), aplique-o de verdade e marque o item como Adicionado no `atualizacoes-pendentes.md`, com a data.
5. Implemente com CSS e JavaScript do próprio projeto, sem biblioteca nova, salvo se for indispensável — nesse caso, me pergunte antes. Nada de copiar código ou visual de terceiros: recrie o comportamento de cada efeito do zero.
6. Cuidados obrigatórios:
   - respeitar `prefers-reduced-motion`: com ele ligado, mostrar o estado final sem animação;
   - funcionar no celular: modal e demo em largura pequena, toque funcionando, sem rolagem horizontal;
   - desempenho: animações leves, sem travar a página, pausar loop quando o modal fechar;
   - acessibilidade: texto da demo legível por leitor de tela ou marcado como decorativo quando for só efeito, contraste suficiente;
   - fechar o modal com X, clique fora e Esc continua funcionando em todas.
7. Aproveite a mesma sessão para executar a instrução que já está no `atualizacoes-pendentes.md`: confirmar que todos os termos do site têm algum exemplo, de preferência visual e testável, e reportar a cobertura por tipo de demo.

## Testes e entrega

- Rode `npm test` e `npm run build` e corrija o que quebrar.
- Teste na prática os 18 modais, incluindo em largura de celular, e confirme que cada animação roda, repete e fecha direito.
- Me entregue um relatório curto: tabela final das 18 (termo, novo ou existente, tipo de demo), total de termos antes e depois, contagens por categoria que mudaram e a cobertura geral de exemplos do glossário.
- Não faça commit, push nem deploy sem me perguntar antes.

</details>

## Pendentes

### 10. Exaggeration

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 32 para 33 termos
- **Total do glossário:** passaria de 362 para 363 termos
- **Apelido em português:** exagero
- **Explicação:** É o princípio de ampliar de propósito o movimento ou a reação do que importa: o coração que explode ao curtir, o check de sucesso que cresce bem grande. O exagero comunica emoção e garante que o feedback seja percebido.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Temos Micro-interaction e Confetti, mas não o princípio de exagerar o feedback importante.
- **Não confundir com:** micro-interaction.
- **Palavras-chave de busca:** feedback exagerado, coração explode, reação grande, exagero na animação.
- **Ideia de demo no modal:** botão de curtir com coração que explode em tamanho e partículas, comparado com um feedback discreto.
- **Como pedir num prompt:** "Use exaggeration no feedback principal: a reação deve ser maior que o normal para a pessoa perceber na hora que deu certo."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Exaggeration** — é fazer o feedback importante maior que o normal para ninguém perder. *Busca:* feedback exagerado, coração explode, reação grande, exagero na animação.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "exaggeration",
  "name": "Exaggeration",
  "nicknamePt": "exagero",
  "category": "animacoes-e-transicoes",
  "difficulty": "basico",
  "short": "É fazer o feedback importante maior que o normal para ninguém perder.",
  "long": "É o princípio de ampliar de propósito o movimento ou a reação do que importa: o coração que explode ao curtir, o check de sucesso que cresce bem grande. O exagero comunica emoção e garante que o feedback seja percebido.",
  "seenWhen": [
    "coração ao curtir em redes sociais",
    "confirmação de compra ou envio"
  ],
  "keywords": [
    "feedback exagerado",
    "coração explode",
    "reação grande",
    "exagero na animação"
  ],
  "demoType": "interactive",
  "promptExample": "Use exaggeration no feedback principal: a reação deve ser maior que o normal para a pessoa perceber na hora que deu certo.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "micro-interaction",
      "difference": "É a animaçãozinha de resposta a uma ação, sem necessariamente exagerar."
    }
  ],
  "related": [
    "micro-interaction",
    "confetti-animation",
    "success-state"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (363 termos; Animações e transições: 33)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 33
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 363
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 11. Origin awareness

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 33 para 34 termos
- **Total do glossário:** passaria de 363 para 364 termos
- **Apelido em português:** origem do toque
- **Explicação:** É o cuidado de a animação nascer do ponto exato do clique ou toque: o menu abre a partir do botão, o cartão cresce a partir de onde o dedo tocou. Isso conecta causa e efeito e a pessoa nunca se pergunta de onde aquilo veio.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. É parente do Shared element transition pendente, mas trata da origem do movimento, não da ligação entre telas.
- **Não confundir com:** zoom-in-scale.
- **Palavras-chave de busca:** cresce de onde clicou, origem do toque, abre a partir do botão, animação nasce do clique.
- **Ideia de demo no modal:** grade de botões em cantos diferentes; o painel abre crescendo a partir do botão clicado, com a origem mudando conforme o clique.
- **Como pedir num prompt:** "Use origin awareness: todo elemento que abrir deve crescer a partir do ponto clicado, com transform-origin no botão que o chamou."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Origin awareness** — é o que abre crescer a partir de onde foi clicado. *Busca:* cresce de onde clicou, origem do toque, abre a partir do botão, animação nasce do clique.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "origin-awareness",
  "name": "Origin awareness",
  "nicknamePt": "origem do toque",
  "category": "animacoes-e-transicoes",
  "difficulty": "intermediario",
  "short": "É o que abre crescer a partir de onde foi clicado.",
  "long": "É o cuidado de a animação nascer do ponto exato do clique ou toque: o menu abre a partir do botão, o cartão cresce a partir de onde o dedo tocou. Isso conecta causa e efeito e a pessoa nunca se pergunta de onde aquilo veio.",
  "seenWhen": [
    "menu que abre a partir do botão",
    "foto que cresce do ponto do toque"
  ],
  "keywords": [
    "cresce de onde clicou",
    "origem do toque",
    "abre a partir do botão",
    "animação nasce do clique"
  ],
  "demoType": "interactive",
  "promptExample": "Use origin awareness: todo elemento que abrir deve crescer a partir do ponto clicado, com transform-origin no botão que o chamou.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "zoom-in-scale",
      "difference": "É só crescer/diminuir de tamanho animado, sem origem no clique."
    }
  ],
  "related": [
    "zoom-in-scale",
    "micro-interaction",
    "easing"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (364 termos; Animações e transições: 34)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 34
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 364
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 12. Stagger

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 34 para 35 termos
- **Total do glossário:** passaria de 364 para 365 termos
- **Apelido em português:** entrada em cascata
- **Explicação:** É animar uma lista ou grade com um pequeno atraso entre cada item: o primeiro entra, depois o segundo, depois o terceiro, em cascata. Guia o olho pela ordem de leitura e parece muito mais refinado que tudo aparecer de uma vez.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Temos Delay isolado, mas não esse padrão de atraso em sequência entre irmãos.
- **Não confundir com:** delay.
- **Palavras-chave de busca:** um depois do outro, entrada em cascata, atraso entre itens, lista entrando em sequência.
- **Ideia de demo no modal:** grade de cartões entrando em cascata com atraso curto entre eles, com botão de repetir e controle do atraso.
- **Como pedir num prompt:** "Use stagger na entrada da lista: cada item entra com 40-60 ms de atraso em relação ao anterior, em cascata."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Stagger** — é os elementos entrarem um depois do outro, não todos juntos. *Busca:* um depois do outro, entrada em cascata, atraso entre itens, lista entrando em sequência.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "stagger",
  "name": "Stagger",
  "nicknamePt": "entrada em cascata",
  "category": "animacoes-e-transicoes",
  "difficulty": "basico",
  "short": "É os elementos entrarem um depois do outro, não todos juntos.",
  "long": "É animar uma lista ou grade com um pequeno atraso entre cada item: o primeiro entra, depois o segundo, depois o terceiro, em cascata. Guia o olho pela ordem de leitura e parece muito mais refinado que tudo aparecer de uma vez.",
  "seenWhen": [
    "lista de itens ao abrir uma tela",
    "cards entrando numa página inicial"
  ],
  "keywords": [
    "um depois do outro",
    "entrada em cascata",
    "atraso entre itens",
    "lista entrando em sequência"
  ],
  "demoType": "loop",
  "promptExample": "Use stagger na entrada da lista: cada item entra com 40-60 ms de atraso em relação ao anterior, em cascata.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "delay",
      "difference": "É só o atraso antes de uma animação começar."
    }
  ],
  "related": [
    "delay",
    "easing",
    "micro-interaction"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (365 termos; Animações e transições: 35)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 35
- [ ] Demo em `src/Demo.jsx` (loop)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 365
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 13. Squash and stretch

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 35 para 36 termos
- **Total do glossário:** passaria de 365 para 366 termos
- **Apelido em português:** comprimir e esticar
- **Explicação:** É o princípio clássico de animação em que o objeto se deforma conforme o movimento: estica ao acelerar, achata ao bater ou pousar. Em interface, aparece em botões que amassam ao clicar e elementos que pousam com um leve achatamento, parecendo vivos em vez de rígidos.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Temos Bounce e Spring, mas não esse princípio de deformação.
- **Não confundir com:** bounce e spring-animation.
- **Palavras-chave de busca:** achata no impacto, estica em movimento, comprimir e esticar, deforma ao clicar.
- **Ideia de demo no modal:** bola ou botão que cai, achata no impacto e volta, com controle da intensidade da deformação.
- **Como pedir num prompt:** "Use squash and stretch no clique/pouso: achate levemente no impacto e estique na saída, mantendo o volume aparente."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Squash and stretch** — é achatar no impacto e esticar em movimento, dando sensação de peso e elasticidade. *Busca:* achata no impacto, estica em movimento, comprimir e esticar, deforma ao clicar.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "squash-and-stretch",
  "name": "Squash and stretch",
  "nicknamePt": "comprimir e esticar",
  "category": "animacoes-e-transicoes",
  "difficulty": "intermediario",
  "short": "É achatar no impacto e esticar em movimento, dando sensação de peso e elasticidade.",
  "long": "É o princípio clássico de animação em que o objeto se deforma conforme o movimento: estica ao acelerar, achata ao bater ou pousar. Em interface, aparece em botões que amassam ao clicar e elementos que pousam com um leve achatamento, parecendo vivos em vez de rígidos.",
  "seenWhen": [
    "botão que amassa ao clicar",
    "ícone que pousa achatando"
  ],
  "keywords": [
    "achata no impacto",
    "estica em movimento",
    "comprimir e esticar",
    "deforma ao clicar"
  ],
  "demoType": "interactive",
  "promptExample": "Use squash and stretch no clique/pouso: achate levemente no impacto e estique na saída, mantendo o volume aparente.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "bounce",
      "difference": "É o efeito quicando, sem necessariamente deformar."
    },
    {
      "id": "spring-animation",
      "difference": "É a animação elástica tipo mola, que passa um pouco e volta."
    }
  ],
  "related": [
    "bounce",
    "spring-animation",
    "micro-interaction"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (366 termos; Animações e transições: 36)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 36
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 366
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 14. Anticipation

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 36 para 37 termos
- **Total do glossário:** passaria de 366 para 367 termos
- **Apelido em português:** antecipação
- **Explicação:** É o gesto de preparação antes da ação: o botão que encolhe um pouquinho antes de expandir, o elemento que recua antes de saltar. Esse preparo avisa o olho do que vai acontecer e faz o movimento parecer natural, não teletransportado.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. É princípio clássico de animação e não está no glossário.
- **Não confundir com:** easing.
- **Palavras-chave de busca:** recuo antes do movimento, preparo antes da ação, antecipação animação, encolhe antes de crescer.
- **Ideia de demo no modal:** elemento que recua um pouco e depois salta/expande, em loop, comparado com o mesmo movimento sem preparo.
- **Como pedir num prompt:** "Use anticipation: antes do movimento principal, faça um pequeno recuo ou encolhimento de preparo para o olho acompanhar."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Anticipation** — é um pequeno recuo ou preparo antes do movimento principal. *Busca:* recuo antes do movimento, preparo antes da ação, antecipação animação, encolhe antes de crescer.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "anticipation",
  "name": "Anticipation",
  "nicknamePt": "antecipação",
  "category": "animacoes-e-transicoes",
  "difficulty": "intermediario",
  "short": "É um pequeno recuo ou preparo antes do movimento principal.",
  "long": "É o gesto de preparação antes da ação: o botão que encolhe um pouquinho antes de expandir, o elemento que recua antes de saltar. Esse preparo avisa o olho do que vai acontecer e faz o movimento parecer natural, não teletransportado.",
  "seenWhen": [
    "botão que recua antes de abrir",
    "elemento que se prepara antes de saltar"
  ],
  "keywords": [
    "recuo antes do movimento",
    "preparo antes da ação",
    "antecipação animação",
    "encolhe antes de crescer"
  ],
  "demoType": "loop",
  "promptExample": "Use anticipation: antes do movimento principal, faça um pequeno recuo ou encolhimento de preparo para o olho acompanhar.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "easing",
      "difference": "É a curva de velocidade da animação."
    }
  ],
  "related": [
    "easing",
    "micro-interaction",
    "spring-animation"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (367 termos; Animações e transições: 37)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 37
- [ ] Demo em `src/Demo.jsx` (loop)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 367
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 15. Follow-through

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 37 para 38 termos
- **Total do glossário:** passaria de 367 para 368 termos
- **Apelido em português:** continuidade
- **Explicação:** É o princípio de que nem tudo para junto: quando o elemento principal chega, partes ligadas a ele — sombra, ícone, cauda, conteúdo interno — continuam se movendo por um instante e assentam depois. Isso dá peso e vida, em vez de uma parada seca e robótica.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Não temos esse princípio de continuidade no glossário.
- **Não confundir com:** spring-animation.
- **Palavras-chave de busca:** continua mexendo depois, assenta depois, continuidade animação, detalhe segue o movimento.
- **Ideia de demo no modal:** cartão que desliza e para, com o ícone e a sombra assentando um instante depois, em loop.
- **Como pedir num prompt:** "Use follow-through: ao parar o elemento principal, deixe os detalhes ligados assentarem um instante depois, com atraso curto."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Follow-through** — é os detalhes seguirem se mexendo um instante depois que o principal para. *Busca:* continua mexendo depois, assenta depois, continuidade animação, detalhe segue o movimento.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "follow-through",
  "name": "Follow-through",
  "nicknamePt": "continuidade",
  "category": "animacoes-e-transicoes",
  "difficulty": "intermediario",
  "short": "É os detalhes seguirem se mexendo um instante depois que o principal para.",
  "long": "É o princípio de que nem tudo para junto: quando o elemento principal chega, partes ligadas a ele — sombra, ícone, cauda, conteúdo interno — continuam se movendo por um instante e assentam depois. Isso dá peso e vida, em vez de uma parada seca e robótica.",
  "seenWhen": [
    "conteúdo que assenta depois do cartão parar",
    "ícone que balança depois do botão"
  ],
  "keywords": [
    "continua mexendo depois",
    "assenta depois",
    "continuidade animação",
    "detalhe segue o movimento"
  ],
  "demoType": "loop",
  "promptExample": "Use follow-through: ao parar o elemento principal, deixe os detalhes ligados assentarem um instante depois, com atraso curto.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "spring-animation",
      "difference": "É a animação elástica tipo mola, que passa um pouco e volta."
    }
  ],
  "related": [
    "spring-animation",
    "easing",
    "micro-interaction"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (368 termos; Animações e transições: 38)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 38
- [ ] Demo em `src/Demo.jsx` (loop)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 368
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 16. Arcs

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 38 para 39 termos
- **Total do glossário:** passaria de 368 para 369 termos
- **Apelido em português:** arcos
- **Explicação:** É o princípio de que movimentos naturais seguem trajetórias curvas: o item que voa para o carrinho faz um arco, o elemento que troca de lugar descreve uma curva suave. Linha reta perfeita parece robótica; o arco parece orgânico e fácil de seguir com o olho.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Não temos esse princípio de trajetória no glossário.
- **Não confundir com:** easing.
- **Palavras-chave de busca:** movimento em curva, trajetória curva, arco na animação, voa em curva.
- **Ideia de demo no modal:** item que voa até um alvo em arco ao clicar, comparado com o mesmo trajeto em linha reta.
- **Como pedir num prompt:** "Use arcs nos deslocamentos: elementos que viajam pela tela devem seguir uma trajetória curva suave, não uma linha reta."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Arcs** — é o que viaja pela tela ir em curva, não em linha reta. *Busca:* movimento em curva, trajetória curva, arco na animação, voa em curva.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "arcs",
  "name": "Arcs",
  "nicknamePt": "arcos",
  "category": "animacoes-e-transicoes",
  "difficulty": "basico",
  "short": "É o que viaja pela tela ir em curva, não em linha reta.",
  "long": "É o princípio de que movimentos naturais seguem trajetórias curvas: o item que voa para o carrinho faz um arco, o elemento que troca de lugar descreve uma curva suave. Linha reta perfeita parece robótica; o arco parece orgânico e fácil de seguir com o olho.",
  "seenWhen": [
    "produto voando para o carrinho",
    "elemento mudando de lugar na tela"
  ],
  "keywords": [
    "movimento em curva",
    "trajetória curva",
    "arco na animação",
    "voa em curva"
  ],
  "demoType": "interactive",
  "promptExample": "Use arcs nos deslocamentos: elementos que viajam pela tela devem seguir uma trajetória curva suave, não uma linha reta.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "easing",
      "difference": "É a curva de velocidade da animação, não a trajetória."
    }
  ],
  "related": [
    "easing",
    "micro-interaction",
    "spring-animation"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (369 termos; Animações e transições: 39)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 39
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 369
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 17. Von Restorff effect

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Design, web e mobile (`design-web-e-mobile`) — passaria de 57 para 58 termos
- **Total do glossário:** passaria de 369 para 370 termos
- **Apelido em português:** efeito Von Restorff
- **Explicação:** É o princípio de que, numa lista de itens parecidos, o item diferente — outra cor, outro tamanho, outro formato — é o que chama atenção e fica na memória. É por isso que o plano recomendado, o botão principal e o aviso importante destoam do resto de propósito.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Temos hierarquia visual e ponto focal, mas não esse efeito nomeado.
- **Não confundir com:** focal-point e visual-hierarchy.
- **Palavras-chave de busca:** o diferente chama atenção, efeito von restorff, destaque que destoa, item diferente na lista.
- **Ideia de demo no modal:** lista de itens iguais com um destacado por cor/tamanho, mostrando como o olho vai direto nele.
- **Como pedir num prompt:** "Aplique o efeito Von Restorff: faça o item mais importante destoar dos demais em cor ou tamanho para ser notado e lembrado."

**Linha para o `levantamento-completo.md`** (na seção Design, web e mobile):

```markdown
- **Von Restorff effect** — é o que é diferente ser o que a pessoa nota e lembra. *Busca:* o diferente chama atenção, efeito von restorff, destaque que destoa, item diferente na lista.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "von-restorff-effect",
  "name": "Von Restorff effect",
  "nicknamePt": "efeito Von Restorff",
  "category": "design-web-e-mobile",
  "difficulty": "basico",
  "short": "É o que é diferente ser o que a pessoa nota e lembra.",
  "long": "É o princípio de que, numa lista de itens parecidos, o item diferente — outra cor, outro tamanho, outro formato — é o que chama atenção e fica na memória. É por isso que o plano recomendado, o botão principal e o aviso importante destoam do resto de propósito.",
  "seenWhen": [
    "plano recomendado destacado entre os outros",
    "botão principal de outra cor"
  ],
  "keywords": [
    "o diferente chama atenção",
    "efeito von restorff",
    "destaque que destoa",
    "item diferente na lista"
  ],
  "demoType": "comparison",
  "promptExample": "Aplique o efeito Von Restorff: faça o item mais importante destoar dos demais em cor ou tamanho para ser notado e lembrado.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "focal-point",
      "difference": "É o ponto da tela que chama o olho primeiro."
    },
    {
      "id": "visual-hierarchy",
      "difference": "É a ordem de importância visual dos elementos."
    }
  ],
  "related": [
    "focal-point",
    "visual-hierarchy",
    "gestalt-principles"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (370 termos; Design, web e mobile: 58)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 58
- [ ] Demo em `src/Demo.jsx` (comparison)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 370
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 18. Animation timing

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 39 para 40 termos
- **Total do glossário:** passaria de 370 para 371 termos
- **Apelido em português:** tempo da animação
- **Explicação:** É o cuidado com a duração das animações de interface: abaixo de uns 300 milissegundos a animação parece rápida e responsiva; acima disso, começa a parecer lenta e a pessoa sente que está esperando a tela, não usando. Entradas simples pedem menos ainda, saídas podem ser mais rápidas que entradas.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti como 'tempo'. Temos Duration genérico e o Doherty pendente; falta a regra dos 300 ms para animação.
- **Não confundir com:** duration.
- **Palavras-chave de busca:** animação abaixo de 300ms, tempo de animação interface, animação rápida, duração certa da animação.
- **Ideia de demo no modal:** o mesmo menu abrindo em 150 ms, 300 ms e 600 ms para sentir onde vira lentidão.
- **Como pedir num prompt:** "Respeite o timing de interface: animações abaixo de 300 ms, saídas mais rápidas que entradas."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Animation timing** — é a regra de animação de interface ficar abaixo de 300 ms para parecer ágil. *Busca:* animação abaixo de 300ms, tempo de animação interface, animação rápida, duração certa da animação.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "animation-timing",
  "name": "Animation timing",
  "nicknamePt": "tempo da animação",
  "category": "animacoes-e-transicoes",
  "difficulty": "basico",
  "short": "É a regra de animação de interface ficar abaixo de 300 ms para parecer ágil.",
  "long": "É o cuidado com a duração das animações de interface: abaixo de uns 300 milissegundos a animação parece rápida e responsiva; acima disso, começa a parecer lenta e a pessoa sente que está esperando a tela, não usando. Entradas simples pedem menos ainda, saídas podem ser mais rápidas que entradas.",
  "seenWhen": [
    "menu que abre rapidinho",
    "troca de aba sem espera"
  ],
  "keywords": [
    "animação abaixo de 300ms",
    "tempo de animação interface",
    "animação rápida",
    "duração certa da animação"
  ],
  "demoType": "interactive",
  "promptExample": "Respeite o timing de interface: animações abaixo de 300 ms, saídas mais rápidas que entradas.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "duration",
      "difference": "É só quanto tempo a animação dura, sem a regra dos 300 ms."
    }
  ],
  "related": [
    "duration",
    "easing",
    "micro-interaction"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (371 termos; Animações e transições: 40)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 40
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 371
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 19. Interruptible motion

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 40 para 41 termos
- **Total do glossário:** passaria de 371 para 372 termos
- **Apelido em português:** movimento interrompível
- **Explicação:** É o comportamento em que a animação responde ao usuário a qualquer momento: fechar o menu enquanto ele ainda está abrindo, arrastar de volta no meio do gesto, tocar de novo sem travar. Interface que ignora o toque até a animação terminar parece travada e desobediente.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Não temos esse comportamento no glossário.
- **Não confundir com:** micro-interaction.
- **Palavras-chave de busca:** cancelar no meio da animação, movimento interrompível, reverter animação, não espera animação acabar.
- **Ideia de demo no modal:** painel que abre e fecha respondendo ao clique a qualquer momento, mesmo no meio da animação.
- **Como pedir num prompt:** "Use interruptible motion: toda animação deve poder ser cancelada ou revertida no meio, respondendo ao toque imediatamente."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Interruptible motion** — é dar para cancelar ou reverter a animação no meio, sem esperar ela acabar. *Busca:* cancelar no meio da animação, movimento interrompível, reverter animação, não espera animação acabar.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "interruptible-motion",
  "name": "Interruptible motion",
  "nicknamePt": "movimento interrompível",
  "category": "animacoes-e-transicoes",
  "difficulty": "intermediario",
  "short": "É dar para cancelar ou reverter a animação no meio, sem esperar ela acabar.",
  "long": "É o comportamento em que a animação responde ao usuário a qualquer momento: fechar o menu enquanto ele ainda está abrindo, arrastar de volta no meio do gesto, tocar de novo sem travar. Interface que ignora o toque até a animação terminar parece travada e desobediente.",
  "seenWhen": [
    "fechar menu enquanto ele abre",
    "arrastar e soltar no meio do gesto"
  ],
  "keywords": [
    "cancelar no meio da animação",
    "movimento interrompível",
    "reverter animação",
    "não espera animação acabar"
  ],
  "demoType": "interactive",
  "promptExample": "Use interruptible motion: toda animação deve poder ser cancelada ou revertida no meio, respondendo ao toque imediatamente.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "micro-interaction",
      "difference": "É a animaçãozinha de resposta a uma ação."
    }
  ],
  "related": [
    "micro-interaction",
    "easing",
    "spring-animation"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (372 termos; Animações e transições: 41)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 41
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 372
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 20. Secondary action

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 41 para 42 termos
- **Total do glossário:** passaria de 372 para 373 termos
- **Apelido em português:** ação secundária
- **Explicação:** É o movimento de apoio que acompanha a ação principal sem roubar a cena: o ícone que gira enquanto o menu abre, a sombra que cresce enquanto o cartão levanta, o brilho que passa no botão ao confirmar. Reforça a leitura do que aconteceu sem virar distração.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Não temos esse princípio no glossário.
- **Não confundir com:** micro-interaction.
- **Palavras-chave de busca:** detalhe reforça ação, ação secundária animação, movimento de apoio, sombra acompanha.
- **Ideia de demo no modal:** cartão levantando com sombra e ícone se movendo junto como apoio, em loop, comparado sem a ação secundária.
- **Como pedir num prompt:** "Use secondary action: um detalhe ligado à ação principal se move junto para reforçar, sem competir com ela."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Secondary action** — é um detalhe que se move junto para reforçar a ação principal. *Busca:* detalhe reforça ação, ação secundária animação, movimento de apoio, sombra acompanha.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "secondary-action",
  "name": "Secondary action",
  "nicknamePt": "ação secundária",
  "category": "animacoes-e-transicoes",
  "difficulty": "intermediario",
  "short": "É um detalhe que se move junto para reforçar a ação principal.",
  "long": "É o movimento de apoio que acompanha a ação principal sem roubar a cena: o ícone que gira enquanto o menu abre, a sombra que cresce enquanto o cartão levanta, o brilho que passa no botão ao confirmar. Reforça a leitura do que aconteceu sem virar distração.",
  "seenWhen": [
    "sombra crescendo ao levantar o cartão",
    "ícone girando ao abrir o menu"
  ],
  "keywords": [
    "detalhe reforça ação",
    "ação secundária animação",
    "movimento de apoio",
    "sombra acompanha"
  ],
  "demoType": "loop",
  "promptExample": "Use secondary action: um detalhe ligado à ação principal se move junto para reforçar, sem competir com ela.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "micro-interaction",
      "difference": "É a animaçãozinha de resposta a uma ação."
    }
  ],
  "related": [
    "micro-interaction",
    "shadow-elevation",
    "easing"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (373 termos; Animações e transições: 42)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 42
- [ ] Demo em `src/Demo.jsx` (loop)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 373
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 21. Solid drawing

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Efeitos e estilos visuais (`efeitos-e-estilos-visuais`) — passaria de 20 para 21 termos
- **Total do glossário:** passaria de 373 para 374 termos
- **Apelido em português:** volume
- **Explicação:** É o princípio de fazer elementos planos parecerem ter volume e peso: sombra consistente, luz vindo de um lado só, camadas com profundidade e resposta ao toque que mostra o que está acima do quê. Sem isso, a tela parece papel colado; com isso, parece objeto de verdade.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti como 'volume'. Temos sombra e elevação isoladas, mas não o princípio.
- **Não confundir com:** shadow-elevation.
- **Palavras-chave de busca:** dar profundidade, volume no desenho, parecer objeto de verdade, luz e sombra consistente.
- **Ideia de demo no modal:** o mesmo cartão chapado versus com luz, sombra e camadas dando volume, lado a lado.
- **Como pedir num prompt:** "Use solid drawing: dê volume com luz consistente, sombra e camadas para os elementos parecerem objetos com peso."

**Linha para o `levantamento-completo.md`** (na seção Efeitos e estilos visuais):

```markdown
- **Solid drawing** — é dar profundidade ao que é chapado, com luz, sombra ou interação. *Busca:* dar profundidade, volume no desenho, parecer objeto de verdade, luz e sombra consistente.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "solid-drawing",
  "name": "Solid drawing",
  "nicknamePt": "volume",
  "category": "efeitos-e-estilos-visuais",
  "difficulty": "intermediario",
  "short": "É dar profundidade ao que é chapado, com luz, sombra ou interação.",
  "long": "É o princípio de fazer elementos planos parecerem ter volume e peso: sombra consistente, luz vindo de um lado só, camadas com profundidade e resposta ao toque que mostra o que está acima do quê. Sem isso, a tela parece papel colado; com isso, parece objeto de verdade.",
  "seenWhen": [
    "cartões com sombra e camadas",
    "botão que parece apertável"
  ],
  "keywords": [
    "dar profundidade",
    "volume no desenho",
    "parecer objeto de verdade",
    "luz e sombra consistente"
  ],
  "demoType": "comparison",
  "promptExample": "Use solid drawing: dê volume com luz consistente, sombra e camadas para os elementos parecerem objetos com peso.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "shadow-elevation",
      "difference": "É a sombra que mostra a altura do elemento sobre a tela."
    }
  ],
  "related": [
    "shadow-elevation",
    "inner-shadow",
    "tilt-3d"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (374 termos; Efeitos e estilos visuais: 21)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 21
- [ ] Demo em `src/Demo.jsx` (comparison)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 374
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 22. Peak-end rule

- **Status:** Pendente
- **Sugerido em:** 2026-12-12 (vídeo do Tales Cavalcanti, 19 termos de design/animação)
- **Aprovado em:** 2026-12-12
- **Categoria:** Design, web e mobile (`design-web-e-mobile`) — passaria de 58 para 59 termos
- **Total do glossário:** passaria de 374 para 375 termos
- **Apelido em português:** regra do pico e fim
- **Explicação:** É o princípio de que a memória de uma experiência é dominada pelo momento mais intenso e por como ela termina, não pela média. Por isso vale caprichar no auge — a confirmação, a conquista — e no fechamento — a tela final, o obrigado — mesmo que o meio seja simples.
- **Por que vale adicionar:** Apareceu no vídeo do Tales Cavalcanti. Não temos esse princípio de memória da experiência no glossário.
- **Não confundir com:** success-state.
- **Palavras-chave de busca:** lembra do melhor momento e do fim, regra do pico e fim, final caprichado, momento marcante.
- **Ideia de demo no modal:** fluxo com final sem graça versus fluxo com confirmação comemorada, mostrando o que fica na memória.
- **Como pedir num prompt:** "Aplique a peak-end rule: capriche no momento mais importante e no fechamento da experiência, que é o que a pessoa lembra."

**Linha para o `levantamento-completo.md`** (na seção Design, web e mobile):

```markdown
- **Peak-end rule** — é a pessoa lembrar do melhor momento e do final da experiência. *Busca:* lembra do melhor momento e do fim, regra do pico e fim, final caprichado, momento marcante.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "peak-end-rule",
  "name": "Peak-end rule",
  "nicknamePt": "regra do pico e fim",
  "category": "design-web-e-mobile",
  "difficulty": "intermediario",
  "short": "É a pessoa lembrar do melhor momento e do final da experiência.",
  "long": "É o princípio de que a memória de uma experiência é dominada pelo momento mais intenso e por como ela termina, não pela média. Por isso vale caprichar no auge — a confirmação, a conquista — e no fechamento — a tela final, o obrigado — mesmo que o meio seja simples.",
  "seenWhen": [
    "tela de sucesso caprichada no fim da compra",
    "confirmação comemorada ao concluir"
  ],
  "keywords": [
    "lembra do melhor momento e do fim",
    "regra do pico e fim",
    "final caprichado",
    "momento marcante"
  ],
  "demoType": "comparison",
  "promptExample": "Aplique a peak-end rule: capriche no momento mais importante e no fechamento da experiência, que é o que a pessoa lembra.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "success-state",
      "difference": "É a confirmação visual de que deu certo."
    }
  ],
  "related": [
    "success-state",
    "confetti-animation",
    "usability"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (375 termos; Design, web e mobile: 59)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 59
- [ ] Demo em `src/Demo.jsx` (comparison)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 375
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 23. Chip

- **Status:** Pendente
- **Sugerido em:** 2026-12-13 (relatório diário das 12h)
- **Categoria:** Componentes de conteúdo (`componentes-de-conteudo`) — passaria de 28 para 29 termos
- **Total do glossário:** passaria de 375 para 376 termos
- **Apelido em português:** etiquetinha clicável
- **Explicação:** É aquela etiquetinha pequena e arredondada, com um texto curto dentro, que serve para filtrar, escolher ou mostrar uma seleção: as categorias no topo do YouTube ("Música", "Jogos", "Ao vivo"), os filtros de uma loja e as etiquetas com um × para remover, como os destinatários de um e-mail. Clicando, ela acende para mostrar que está selecionada; no tipo removível, o × tira a etiqueta da lista.
- **Por que vale adicionar:** É um dos componentes mais vistos em apps e sites, e quem não sabe o nome descreve como "tagzinha", "pílula de filtro" ou "botãozinho de categoria". Temos Badge, Pill button e Tags input, mas nenhum deles é o chip: falta justamente o termo que as bibliotecas de UI (Material Design, shadcn etc.) usam para esse componente.
- **Não confundir com:** badge (selinho estático de aviso, tipo "Novo" ou "-20%", que não se clica para filtrar), pill-button (o formato de cápsula de um botão de ação) e tags-input (o campo onde se digitam etiquetas novas).
- **Palavras-chave de busca:** etiquetinha de filtro, tag clicável, pílula de categoria, filtro arredondado, etiqueta com x para remover.
- **Ideia de demo no modal:** fileira de chips de filtro clicáveis (Todos, Música, Jogos, Ao vivo) que acendem ao selecionar e filtram uma listinha embaixo, mais chips removíveis com × que somem ao clicar.
- **Como pedir num prompt:** "Use chips de filtro no topo da lista: etiquetinhas arredondadas e clicáveis, com a selecionada destacada em azul, e chips removíveis com × para os filtros ativos."

**Linha para o `levantamento-completo.md`** (na seção Componentes de conteúdo):

```markdown
- **Chip** — é a etiquetinha arredondada e clicável de filtro ou seleção, às vezes com × para remover. *Busca:* etiquetinha de filtro, tag clicável, pílula de categoria, filtro arredondado, etiqueta com x para remover.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "chip",
  "name": "Chip",
  "nicknamePt": "etiquetinha clicável",
  "category": "componentes-de-conteudo",
  "difficulty": "basico",
  "short": "É a etiquetinha arredondada e clicável de filtro ou seleção, às vezes com × para remover.",
  "long": "É aquela etiquetinha pequena e arredondada, com um texto curto dentro, que serve para filtrar, escolher ou mostrar uma seleção: as categorias no topo do YouTube (\"Música\", \"Jogos\", \"Ao vivo\"), os filtros de uma loja e as etiquetas com um × para remover, como os destinatários de um e-mail. Clicando, ela acende para mostrar que está selecionada; no tipo removível, o × tira a etiqueta da lista. Os tipos mais comuns são o filter chip (filtrar), o choice chip (escolher uma opção) e o input chip (item selecionado, removível).",
  "seenWhen": [
    "categorias no topo do YouTube e de apps de vídeo",
    "filtros de loja e de busca",
    "destinatários e etiquetas removíveis em e-mail"
  ],
  "keywords": [
    "etiquetinha de filtro",
    "tag clicável",
    "pílula de categoria",
    "filtro arredondado",
    "etiqueta com x para remover"
  ],
  "demoType": "interactive",
  "promptExample": "Use chips de filtro no topo da lista: etiquetinhas arredondadas e clicáveis, com a selecionada destacada em azul, e chips removíveis com × para os filtros ativos.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "badge",
      "difference": "É o selinho estático de aviso (Novo, -20%), sem clique para filtrar ou selecionar."
    },
    {
      "id": "pill-button",
      "difference": "É o botão de ação em formato de cápsula; o chip é a etiqueta de filtro/seleção."
    },
    {
      "id": "tags-input",
      "difference": "É o campo onde se digitam etiquetas novas; o chip é a etiqueta em si."
    }
  ],
  "related": [
    "badge",
    "toggle-button",
    "search-filter-and-sort"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (376 termos; Componentes de conteúdo: 29)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 29
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 376
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 24. Input mask

- **Status:** Pendente
- **Sugerido em:** 2026-12-14 (relatório diário das 12h)
- **Categoria:** Formulários e inputs (`formularios-e-inputs`) — passaria de 29 para 30 termos
- **Total do glossário:** passaria de 376 para 377 termos
- **Apelido em português:** máscara de campo
- **Explicação:** É aquela formatação automática que aparece enquanto você digita num campo: você digita só os números do CPF e ele vai virando 000.000.000-00 sozinho, com os pontos e o traço entrando nos lugares certos. Vale também para telefone (00) 00000-0000, CEP, data e número de cartão. A pessoa digita "corrido" e o campo arruma a pontuação em tempo real, sem ela precisar pensar onde vai cada símbolo.
- **Por que vale adicionar:** É um comportamento que aparece em praticamente todo cadastro brasileiro (CPF, telefone, CEP) e quem não sabe o nome descreve como "o campo que formata sozinho" ou "pontinhos automáticos do CPF". Temos Placeholder, Number input e Validation / error state, mas nenhum deles é a máscara: falta o termo que as bibliotecas de formulário usam para pedir esse comportamento numa frase só.
- **Não confundir com:** mask (a máscara visual que recorta e mostra só parte de uma imagem/elemento), placeholder (o texto cinza de exemplo dentro do campo vazio, que some ao digitar e não formata nada) e validation-error-state (o aviso de que o valor está errado; a máscara formata, mas não confere se o CPF é válido de verdade).
- **Palavras-chave de busca:** máscara de cpf, formatar telefone ao digitar, campo que formata sozinho, pontinhos automáticos, máscara de cep.
- **Ideia de demo no modal:** campo de CPF e campo de telefone onde a pessoa digita só números e a pontuação entra sozinha em tempo real, com um botão para alternar entre CPF, telefone e CEP e ver a máscara mudar.
- **Como pedir num prompt:** "Use input mask nos campos de CPF e telefone: a pessoa digita só números e o campo formata sozinho para 000.000.000-00 e (00) 00000-0000 enquanto digita."

**Linha para o `levantamento-completo.md`** (na seção Formulários e inputs):

```markdown
- **Input mask** — é a formatação automática do campo enquanto digita, tipo o CPF virando 000.000.000-00 sozinho. *Busca:* máscara de cpf, formatar telefone ao digitar, campo que formata sozinho, pontinhos automáticos, máscara de cep.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "input-mask",
  "name": "Input mask",
  "nicknamePt": "máscara de campo",
  "category": "formularios-e-inputs",
  "difficulty": "basico",
  "short": "É a formatação automática do campo enquanto digita, tipo o CPF virando 000.000.000-00 sozinho.",
  "long": "É aquela formatação automática que aparece enquanto você digita num campo: você digita só os números do CPF e ele vai virando 000.000.000-00 sozinho, com os pontos e o traço entrando nos lugares certos. Vale também para telefone (00) 00000-0000, CEP, data e número de cartão. A pessoa digita corrido e o campo arruma a pontuação em tempo real. A máscara só formata a aparência; conferir se o número é válido de verdade é trabalho da validação.",
  "seenWhen": [
    "cadastros com CPF, telefone e CEP",
    "checkout com número de cartão",
    "campos de data em formulários"
  ],
  "keywords": [
    "máscara de cpf",
    "formatar telefone ao digitar",
    "campo que formata sozinho",
    "pontinhos automáticos",
    "máscara de cep"
  ],
  "demoType": "interactive",
  "promptExample": "Use input mask nos campos de CPF e telefone: a pessoa digita só números e o campo formata sozinho para 000.000.000-00 e (00) 00000-0000 enquanto digita.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "mask",
      "difference": "É a máscara visual que recorta e mostra só parte de uma imagem/elemento, não formata campo."
    },
    {
      "id": "placeholder",
      "difference": "É o texto cinza de exemplo no campo vazio; some ao digitar e não formata nada."
    },
    {
      "id": "validation-error-state",
      "difference": "É o aviso de valor errado; a máscara formata, mas não confere se o CPF é válido."
    }
  ],
  "related": [
    "number-input",
    "text-input",
    "otp-input"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (377 termos; Formulários e inputs: 30)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 30
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 377
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 25. Audio waveform

- **Status:** Pendente
- **Sugerido em:** 2026-12-15 (relatório diário das 12h)
- **Categoria:** Ícones, emojis e mídia (`icones-emojis-e-midia`) — passaria de 18 para 19 termos
- **Total do glossário:** passaria de 377 para 378 termos
- **Apelido em português:** ondinhas do áudio
- **Explicação:** É aquela fileira de barrinhas verticais de alturas diferentes que desenha o som: a mensagem de voz do WhatsApp, a faixa no SoundCloud, o áudio num editor. A altura de cada barrinha mostra o volume naquele trechinho — parte alta é som forte, parte baixinha é pausa ou sussurro. Conforme o áudio toca, as barrinhas já ouvidas mudam de cor, e dá para tocar num ponto das ondinhas para pular direto para aquele trecho.
- **Por que vale adicionar:** É um desenho que aparece todo dia em mensagem de voz, podcast e player de música, e quem não sabe o nome descreve como "as ondinhas do áudio" ou "as barrinhas da mensagem de voz". Temos Audio player e Progress bar, mas nenhum dos dois é esse desenho do som que também funciona como progresso clicável: falta o termo para pedir esse visual numa frase só, em vez de explicar barrinha por barrinha.
- **Não confundir com:** audio-player (o reprodutor inteiro, com play, tempo e controles; a waveform é só o desenho do som dentro dele), progress-bar (a barra lisa e genérica de progresso, que não desenha o som nem mostra onde estão as partes altas e baixas) e bar-chart (o gráfico de barras de dados, tipo vendas por mês; as barrinhas da waveform são o volume do som ao longo do tempo, não valores de um relatório).
- **Palavras-chave de busca:** ondinhas do áudio, barrinhas da mensagem de voz, desenho do som, waveform do whatsapp, pular no áudio clicando, onda sonora do player.
- **Ideia de demo no modal:** uma mensagem de voz de mentirinha com botão de play: as barrinhas vão acendendo em azul conforme o "áudio" avança e o tempo anda junto; clicando numa barrinha, o progresso pula para aquele trecho. Um botão alterna o desenho entre voz (pausas e picos) e música (barrinhas mais cheias) para ver como a forma muda.
- **Como pedir num prompt:** "Use uma audio waveform na mensagem de voz: barrinhas verticais de alturas variadas desenhando o som, com a parte já ouvida em azul e clique numa barrinha para pular para aquele trecho."

**Linha para o `levantamento-completo.md`** (na seção Ícones, emojis e mídia):

```markdown
- **Audio waveform** — são as ondinhas/barrinhas de alturas diferentes que desenham o som, tipo a mensagem de voz do WhatsApp, e acendem conforme o áudio toca. *Busca:* ondinhas do áudio, barrinhas da mensagem de voz, desenho do som, waveform do whatsapp, pular no áudio clicando, onda sonora do player.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "audio-waveform",
  "name": "Audio waveform",
  "nicknamePt": "ondinhas do áudio",
  "category": "icones-emojis-e-midia",
  "difficulty": "basico",
  "short": "São as ondinhas/barrinhas de alturas diferentes que desenham o som, tipo a mensagem de voz do WhatsApp.",
  "long": "É aquela fileira de barrinhas verticais de alturas diferentes que desenha o som: a mensagem de voz do WhatsApp, a faixa no SoundCloud, o áudio num editor. A altura de cada barrinha mostra o volume naquele trechinho — parte alta é som forte, parte baixinha é pausa ou sussurro. Conforme o áudio toca, as barrinhas já ouvidas mudam de cor, e dá para tocar num ponto das ondinhas para pular direto para aquele trecho.",
  "seenWhen": [
    "mensagens de voz no WhatsApp e no Telegram",
    "players de música e podcast",
    "editores de áudio e vídeo"
  ],
  "keywords": [
    "ondinhas do áudio",
    "barrinhas da mensagem de voz",
    "desenho do som",
    "waveform do whatsapp",
    "pular no áudio clicando",
    "onda sonora do player"
  ],
  "demoType": "interactive",
  "promptExample": "Use uma audio waveform na mensagem de voz: barrinhas verticais de alturas variadas desenhando o som, com a parte já ouvida em azul e clique numa barrinha para pular para aquele trecho.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "audio-player",
      "difference": "É o reprodutor inteiro, com play, tempo e controles; a waveform é só o desenho do som dentro dele."
    },
    {
      "id": "progress-bar",
      "difference": "É a barra lisa e genérica de progresso; não desenha o som nem mostra as partes altas e baixas."
    },
    {
      "id": "bar-chart",
      "difference": "É o gráfico de barras de dados, tipo vendas por mês; as barrinhas da waveform são o volume do som no tempo."
    }
  ],
  "related": [
    "audio-player",
    "progress-bar",
    "play-button"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (378 termos; Ícones, emojis e mídia: 19)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 19
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 378
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 26. Saturation

- **Status:** Pendente
- **Sugerido em:** 2026-12-16 (relatório diário das 12h)
- **Categoria:** Cores (`cores`) — passaria de 20 para 21 termos
- **Total do glossário:** passaria de 378 para 379 termos
- **Apelido em português:** cor viva ou apagada
- **Explicação:** É aquela diferença entre uma cor "viva", que salta da tela, e a mesma cor "apagada" ou acinzentada: o vermelho vivo de um botão de alerta contra um vermelho lavado, quase cinza. A saturação é o quanto a cor é intensa/pura — saturação alta é cor vibrante; saturação baixa mistura cinza e a cor fica morta, até virar preto e branco no zero. É o ajuste que a pessoa faz no editor de foto quando diz que a imagem está "sem vida" ou "colorida demais".
- **Por que vale adicionar:** É um dos ajustes de cor mais pedidos em prompts ("deixa essa cor menos vibrante", "o fundo está apagado demais") e quem não sabe o nome descreve como "cor morta", "cor lavada" ou "cor que grita". Temos Tint (clarear com branco), Shade (escurecer com preto) e Opacity / transparency, mas nenhum deles é a intensidade da cor: falta justamente o termo para pedir esse ajuste numa frase só, sem confundir com clarear, escurecer ou deixar transparente.
- **Não confundir com:** tint (a cor clareada com branco; dá para clarear sem deixar a cor acinzentada), shade (a cor escurecida com preto) e opacity-transparency (o quanto o elemento é transparente e deixa ver o fundo; cor pouco saturada continua opaca, só fica acinzentada).
- **Palavras-chave de busca:** cor apagada, cor viva, cor lavada, cor acinzentada, cor vibrante demais, deixar a cor menos intensa.
- **Ideia de demo no modal:** um cartão ou foto de mentirinha (gradiente/cena em CSS) com um controle deslizante de saturação de 0 a 100%: arrastando, as cores vão do preto e branco ao vibrante em tempo real, com o valor em % ao lado. Botões rápidos "apagada / normal / vibrante" para comparar os três estados sem arrastar.
- **Como pedir num prompt:** "Diminua a saturation das cores de fundo para uns 40%: quero o visual mais apagado e elegante, sem deixar transparente nem clarear com branco; só a cor principal fica vibrante."

**Linha para o `levantamento-completo.md`** (na seção Cores):

```markdown
- **Saturation** — é o quanto a cor é viva ou apagada/acinzentada, do preto e branco ao vibrante. *Busca:* cor apagada, cor viva, cor lavada, cor acinzentada, cor vibrante demais, deixar a cor menos intensa.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "saturation",
  "name": "Saturation",
  "nicknamePt": "cor viva ou apagada",
  "category": "cores",
  "difficulty": "basico",
  "short": "É o quanto a cor é viva ou apagada/acinzentada, do preto e branco ao vibrante.",
  "long": "É aquela diferença entre uma cor viva, que salta da tela, e a mesma cor apagada ou acinzentada: o vermelho vivo de um botão de alerta contra um vermelho lavado, quase cinza. A saturação é o quanto a cor é intensa/pura — saturação alta é cor vibrante; saturação baixa mistura cinza e a cor fica morta, até virar preto e branco no zero. É o ajuste que a pessoa faz no editor de foto quando diz que a imagem está sem vida ou colorida demais.",
  "seenWhen": [
    "edição de fotos e filtros de imagem",
    "fundos apagados com um botão vibrante",
    "temas e paletas de apps"
  ],
  "keywords": [
    "cor apagada",
    "cor viva",
    "cor lavada",
    "cor acinzentada",
    "cor vibrante demais",
    "deixar a cor menos intensa"
  ],
  "demoType": "playground",
  "promptExample": "Diminua a saturation das cores de fundo para uns 40%: quero o visual mais apagado e elegante, sem deixar transparente nem clarear com branco; só a cor principal fica vibrante.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "tint",
      "difference": "É a cor clareada com branco; dá para clarear sem deixar a cor acinzentada."
    },
    {
      "id": "shade",
      "difference": "É a cor escurecida com preto."
    },
    {
      "id": "opacity-transparency",
      "difference": "É o quanto o elemento é transparente e deixa ver o fundo; cor pouco saturada continua opaca, só fica acinzentada."
    }
  ],
  "related": [
    "tint",
    "shade",
    "monochrome",
    "color-palette"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (379 termos; Cores: 21)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 21
- [ ] Demo em `src/Demo.jsx` (playground)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 379
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 27. Kebab menu

- **Status:** Pendente
- **Sugerido em:** 2026-12-17 (relatório diário das 12h)
- **Categoria:** Navegação (`navegacao`) — passaria de 17 para 18 termos
- **Total do glossário:** passaria de 379 para 380 termos
- **Apelido em português:** menu dos três pontinhos
- **Explicação:** É aquele botãozinho com três pontinhos verticais (⋮) no canto de um card, post ou linha de lista que, ao tocar, abre uma listinha de ações secundárias — editar, compartilhar, denunciar, excluir. Ele guarda o que não cabe ou não merece um botão próprio na tela, para o card ficar limpo. A versão com os pontinhos na horizontal (⋯) tem outro nome: meatball menu.
- **Por que vale adicionar:** É um dos elementos mais vistos em apps e sites — está em praticamente todo post, card e tabela — e quase ninguém sabe o nome: a pessoa descreve como "os três pontinhos" e a IA pode entregar qualquer coisa. Temos Hamburger menu (☰, abre a navegação principal), Dropdown menu (a listinha que abre) e Icon button (botão só de ícone, genérico), mas nenhum nomeia esse botão específico das ações escondidas de um item. Com o termo, dá para pedir em uma frase onde ele fica e o que ele abre.
- **Não confundir com:** hamburger-menu (os três risquinhos ☰ que abrem a navegação principal do site/app, não as ações de um item), dropdown-menu (a listinha que aparece ao clicar — o kebab menu é o botão de pontinhos que abre essa lista) e context-menu (o menu que abre com o botão direito do mouse ou toque longo, sem botão visível).
- **Palavras-chave de busca:** três pontinhos, menu de três pontos, pontinhos no canto do card, ações escondidas, editar compartilhar excluir, menu de opções do item.
- **Ideia de demo no modal:** um card de post de mentirinha com o ⋮ no canto superior direito: ao clicar, abre a listinha com Editar, Compartilhar e Excluir (este em vermelho), e clicar fora ou apertar Esc fecha. Um botão de alternância "vertical ⋮ / horizontal ⋯" para mostrar a diferença entre kebab menu e meatball menu no mesmo card.
- **Como pedir num prompt:** "Coloque um kebab menu (⋮) no canto superior direito de cada card, abrindo as ações secundárias Editar, Compartilhar e Excluir; as ações principais continuam visíveis no card."

**Linha para o `levantamento-completo.md`** (na seção Navegação):

```markdown
- **Kebab menu** — é o botão dos três pontinhos verticais (⋮) no canto do card que abre as ações secundárias (editar, compartilhar, excluir). *Busca:* três pontinhos, menu de três pontos, pontinhos no canto do card, ações escondidas, editar compartilhar excluir, menu de opções do item.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "kebab-menu",
  "name": "Kebab menu",
  "nicknamePt": "menu dos três pontinhos",
  "category": "navegacao",
  "difficulty": "basico",
  "short": "É o botão dos três pontinhos verticais (⋮) no canto do card que abre as ações secundárias.",
  "long": "É aquele botãozinho com três pontinhos verticais (⋮) no canto de um card, post ou linha de lista que, ao tocar, abre uma listinha de ações secundárias — editar, compartilhar, denunciar, excluir. Ele guarda o que não cabe ou não merece um botão próprio na tela, para o card ficar limpo. A versão com os pontinhos na horizontal (⋯) tem outro nome: meatball menu.",
  "seenWhen": [
    "posts e cards de redes sociais",
    "linhas de listas e tabelas",
    "apps de música e de arquivos"
  ],
  "keywords": [
    "três pontinhos",
    "menu de três pontos",
    "pontinhos no canto do card",
    "ações escondidas",
    "editar compartilhar excluir",
    "menu de opções do item"
  ],
  "demoType": "interactive",
  "promptExample": "Coloque um kebab menu (⋮) no canto superior direito de cada card, abrindo as ações secundárias Editar, Compartilhar e Excluir; as ações principais continuam visíveis no card.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "hamburger-menu",
      "difference": "São os três risquinhos ☰ que abrem a navegação principal do site/app, não as ações de um item."
    },
    {
      "id": "dropdown-menu",
      "difference": "É a listinha que aparece ao clicar; o kebab menu é o botão de pontinhos que abre essa lista."
    },
    {
      "id": "context-menu",
      "difference": "É o menu que abre com o botão direito do mouse ou toque longo, sem botão visível."
    }
  ],
  "related": [
    "dropdown-menu",
    "hamburger-menu",
    "icon-button"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (380 termos; Navegação: 18)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 18
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 380
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 28. Coach marks

- **Status:** Pendente
- **Sugerido em:** 2026-12-18 (relatório diário das 12h)
- **Categoria:** Feedback, estados e overlays (`feedback-estados-e-overlays`) — passaria de 22 para 23 termos
- **Total do glossário:** passaria de 380 para 381 termos
- **Apelido em português:** tourzinho com destaque na tela
- **Explicação:** É aquela sequência de dicas que aparece na primeira vez que você abre um app ou uma função nova: a tela escurece, só um botão fica aceso/recortado no meio do escuro e um balãozinho ao lado explica "toque aqui para criar", com botões de "Próximo" e "Pular". A cada passo, o destaque pula para outro elemento da tela real, ensinando onde cada coisa fica sem tirar você da página.
- **Por que vale adicionar:** Quase todo app usa isso para ensinar o básico, mas quem está montando um site descreve como "um tutorialzinho por cima da tela" — e a IA pode entregar telas de boas-vindas (onboarding) ou balõezinhos soltos (tooltip), que são outra coisa. Temos Onboarding, Tooltip, Popover e Backdrop / overlay, mas nenhum nomeia esse tour guiado passo a passo sobre a própria tela. Com o termo, dá para pedir o comportamento inteiro numa frase: escurecer, destacar um elemento por vez e avançar com "Próximo/Pular".
- **Não confundir com:** onboarding (as telas iniciais de boas-vindas, separadas do app — os coach marks acontecem por cima da tela real, apontando para os botões de verdade), tooltip (o balãozinho que explica um ícone ao passar o mouse, sem escurecer a tela nem ter sequência de passos), popover (a caixinha que o próprio usuário abre ao clicar num elemento, sem tour guiado) e spotlight-effect (o foco de luz decorativo que segue o mouse sobre um card/fundo, sem texto ensinando nada).
- **Palavras-chave de busca:** tour guiado, dicas na primeira vez, tela escurece e destaca botão, tutorial por cima da tela, próximo e pular, ensinar onde fica o botão.
- **Ideia de demo no modal:** uma telinha de app de mentirinha (barra superior, botão de criar, menu inferior) com um botão "Ver o tour": ao clicar, a tela escurece, o primeiro elemento fica destacado com um recorte de luz e um balãozinho explica o passo, com "Pular" e "Próximo (1 de 3)"; cada "Próximo" move o destaque para o elemento seguinte e o último passo fecha com "Entendi". Funciona com toque, mouse e teclado (Esc pula o tour).
- **Como pedir num prompt:** "Na primeira visita, mostre coach marks: escureça a tela, destaque um elemento por vez com um balãozinho explicando o passo e botões de Próximo e Pular, em no máximo 3 passos."

**Linha para o `levantamento-completo.md`** (na seção Feedback, estados e overlays):

```markdown
- **Coach marks** — é o tourzinho de dicas que escurece a tela e destaca um botão por vez, com balãozinho explicando e botões de Próximo/Pular. *Busca:* tour guiado, dicas na primeira vez, tela escurece e destaca botão, tutorial por cima da tela, próximo e pular, ensinar onde fica o botão.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "coach-marks",
  "name": "Coach marks",
  "nicknamePt": "tourzinho com destaque na tela",
  "category": "feedback-estados-e-overlays",
  "difficulty": "basico",
  "short": "É o tourzinho de dicas que escurece a tela e destaca um botão por vez, com balãozinho explicando e botões de Próximo/Pular.",
  "long": "É aquela sequência de dicas que aparece na primeira vez que você abre um app ou uma função nova: a tela escurece, só um botão fica aceso/recortado no meio do escuro e um balãozinho ao lado explica \"toque aqui para criar\", com botões de \"Próximo\" e \"Pular\". A cada passo, o destaque pula para outro elemento da tela real, ensinando onde cada coisa fica sem tirar você da página.",
  "seenWhen": [
    "primeira abertura de um app",
    "função nova lançada num site ou app",
    "primeira visita a um painel ou dashboard"
  ],
  "keywords": [
    "tour guiado",
    "dicas na primeira vez",
    "tela escurece e destaca botão",
    "tutorial por cima da tela",
    "próximo e pular",
    "ensinar onde fica o botão"
  ],
  "demoType": "interactive",
  "promptExample": "Na primeira visita, mostre coach marks: escureça a tela, destaque um elemento por vez com um balãozinho explicando o passo e botões de Próximo e Pular, em no máximo 3 passos.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "onboarding",
      "difference": "São as telas iniciais de boas-vindas, separadas do app; os coach marks acontecem por cima da tela real, apontando para os botões de verdade."
    },
    {
      "id": "tooltip",
      "difference": "É o balãozinho que explica um ícone ao passar o mouse, sem escurecer a tela nem ter sequência de passos."
    },
    {
      "id": "popover",
      "difference": "É a caixinha que o próprio usuário abre ao clicar num elemento, sem tour guiado."
    },
    {
      "id": "spotlight-effect",
      "difference": "É o foco de luz decorativo que segue o mouse sobre um card/fundo, sem texto ensinando nada."
    }
  ],
  "related": [
    "onboarding",
    "tooltip",
    "backdrop-overlay"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (381 termos; Feedback, estados e overlays: 23)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 23
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 381
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 29. Kerning

- **Status:** Pendente
- **Sugerido em:** 2026-12-19 (relatório diário das 12h)
- **Categoria:** Tipografia (`tipografia`) — passaria de 18 para 19 termos
- **Total do glossário:** passaria de 381 para 382 termos
- **Apelido em português:** ajuste entre pares de letras
- **Explicação:** É aquele ajuste fino do espaço entre pares específicos de letras — tipo o "A" e o "V" de "AVISO", ou o "T" e o "o" de "Título" — para elas ficarem visualmente juntinhas e equilibradas, sem um buraco estranho entre elas. Não é afastar todas as letras por igual: é corrigir só os pares que, pelo formato, parecem afastados ou apertados demais.
- **Por que vale adicionar:** É o detalhe que faz um título ou logo parecer profissional sem a pessoa saber dizer por quê. Temos Letter spacing (o espaçamento geral entre todas as letras), mas não esse ajuste par a par. Com o nome, dá para pedir "confere o kerning do título" em vez de descrever "aquelas letras com um vão esquisito no meio da palavra".
- **Não confundir com:** letter-spacing (o afastamento igual aplicado a todas as letras do texto, como em rótulos em maiúsculas) e line-height (o espaço entre as linhas, na vertical — o kerning é entre letras vizinhas, na horizontal).
- **Palavras-chave de busca:** espaço entre duas letras, letras com vão estranho, AV juntinho, ajuste entre pares de letras, título com buraco entre letras.
- **Ideia de demo no modal:** a palavra "AVISO" bem grande, com um controle para ligar/desligar o kerning (ou arrastar a intensidade): sem ajuste, aparece o vão entre o A e o V; com ajuste, as letras se encaixam. Mostrar também "Título" e "Wave" como exemplos de pares que pedem correção.
- **Como pedir num prompt:** "Cuide do kerning nos títulos grandes: ajuste o espaço entre pares como A/V e T/o para não ficar vão estranho entre as letras."

**Linha para o `levantamento-completo.md`** (na seção Tipografia):

```markdown
- **Kerning** — é o ajuste fino do espaço entre pares específicos de letras (tipo A/V), para não ficar vão estranho na palavra. *Busca:* espaço entre duas letras, letras com vão estranho, AV juntinho, ajuste entre pares de letras, título com buraco entre letras.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "kerning",
  "name": "Kerning",
  "nicknamePt": "ajuste entre pares de letras",
  "category": "tipografia",
  "difficulty": "intermediario",
  "short": "É o ajuste fino do espaço entre pares específicos de letras, para não ficar vão estranho na palavra.",
  "long": "É aquele ajuste fino do espaço entre pares específicos de letras — tipo o A e o V de AVISO, ou o T e o o de Título — para elas ficarem visualmente juntinhas e equilibradas, sem um buraco estranho entre elas. Não é afastar todas as letras por igual: é corrigir só os pares que, pelo formato, parecem afastados ou apertados demais.",
  "seenWhen": [
    "títulos grandes de sites e capas",
    "logos e nomes de marcas",
    "cartazes e chamadas com letras grandes"
  ],
  "keywords": [
    "espaço entre duas letras",
    "letras com vão estranho",
    "AV juntinho",
    "ajuste entre pares de letras",
    "título com buraco entre letras"
  ],
  "demoType": "interactive",
  "promptExample": "Cuide do kerning nos títulos grandes: ajuste o espaço entre pares como A/V e T/o para não ficar vão estranho entre as letras.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "letter-spacing",
      "difference": "É o afastamento igual aplicado a todas as letras do texto."
    },
    {
      "id": "line-height",
      "difference": "É o espaço entre as linhas, na vertical; o kerning é entre letras vizinhas."
    }
  ],
  "related": [
    "letter-spacing",
    "display-font",
    "type-scale"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (382 termos; Tipografia: 19)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 19
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 382
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

### 30. Before/after slider

- **Status:** Pendente
- **Sugerido em:** 2026-12-20 (relatório diário das 12h)
- **Categoria:** Interações e gestos (`interacoes-e-gestos`) — passaria de 15 para 16 termos
- **Total do glossário:** passaria de 382 para 383 termos
- **Apelido em português:** controle antes e depois
- **Explicação:** É aquela foto com uma linha no meio e uma alça redonda para arrastar: de um lado aparece o "antes" e do outro o "depois" da mesma imagem. Arrastando a alça para a esquerda ou para a direita, você revela mais de uma versão ou da outra, no mesmo lugar — tipo quarto antes e depois da reforma, foto com e sem filtro, ou clareamento dental.
- **Por que vale adicionar:** Todo mundo reconhece na hora, mas quase ninguém sabe o nome — a descrição típica é "aquele negócio que arrasta pra ver o antes e depois". Temos Range slider (arrastar para escolher um valor) e Carousel / slider (fotos que passam para o lado), mas nenhum dos dois compara duas versões da mesma imagem sobrepostas. Além disso, rende uma das demos mais gostosas de testar no modal: é só arrastar a alça e ver a foto mudar.
- **Não confundir com:** range-slider (a barrinha para arrastar e escolher um valor, como preço ou volume — não revela imagem nenhuma) e carousel-slider (várias fotos passando para o lado, uma de cada vez — aqui são duas versões da mesma foto, ao mesmo tempo).
- **Palavras-chave de busca:** antes e depois arrastando, comparar duas fotos, linha que arrasta na foto, revelar foto arrastando, comparador de imagens.
- **Ideia de demo no modal:** a mesma cena em duas versões sobrepostas (por exemplo, uma paisagem cinza e sem graça de um lado e a mesma paisagem colorida e viva do outro, desenhada em CSS), com alça central arrastável no mouse e no toque, rótulos "Antes" e "Depois" nos cantos e suporte às setas do teclado para acessibilidade.
- **Como pedir num prompt:** "Use um before/after slider na seção de resultados: duas versões da mesma foto sobrepostas, com uma alça central arrastável que revela o antes de um lado e o depois do outro, com os rótulos visíveis nos cantos."

**Linha para o `levantamento-completo.md`** (na seção Interações e gestos):

```markdown
- **Before/after slider** — é a foto com alça arrastável no meio que revela o antes de um lado e o depois do outro. *Busca:* antes e depois arrastando, comparar duas fotos, linha que arrasta na foto, revelar foto arrastando, comparador de imagens.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "before-after-slider",
  "name": "Before/after slider",
  "nicknamePt": "controle antes e depois",
  "category": "interacoes-e-gestos",
  "difficulty": "basico",
  "short": "É a foto com uma alça arrastável no meio que revela o antes de um lado e o depois do outro.",
  "long": "É aquela foto com uma linha no meio e uma alça redonda para arrastar: de um lado aparece o antes e do outro o depois da mesma imagem. Arrastando a alça para a esquerda ou para a direita, você revela mais de uma versão ou da outra, no mesmo lugar — tipo quarto antes e depois da reforma, foto com e sem filtro, ou clareamento dental.",
  "seenWhen": [
    "antes e depois de reforma, maquiagem e estética",
    "foto com e sem filtro ou edição",
    "portfólios e páginas de resultados"
  ],
  "keywords": [
    "antes e depois arrastando",
    "comparar duas fotos",
    "linha que arrasta na foto",
    "revelar foto arrastando",
    "comparador de imagens"
  ],
  "demoType": "interactive",
  "promptExample": "Use um before/after slider na seção de resultados: duas versões da mesma foto sobrepostas, com uma alça central arrastável que revela o antes de um lado e o depois do outro, com os rótulos visíveis nos cantos.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "range-slider",
      "difference": "É a barrinha para arrastar e escolher um valor, como preço ou volume; não revela imagem nenhuma."
    },
    {
      "id": "carousel-slider",
      "difference": "São várias fotos passando para o lado, uma de cada vez; aqui são duas versões da mesma foto, ao mesmo tempo."
    }
  ],
  "related": [
    "drag-and-drop",
    "swipe",
    "image-gallery"
  ]
}
```

**Checklist ao adicionar:**

- [ ] Linha no `levantamento-completo.md` e totais atualizados (383 termos; Interações e gestos: 16)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 16
- [ ] Demo em `src/Demo.jsx` (interactive)
- [ ] Contagens em `test/glossary.test.js` atualizadas para 383
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

## Adicionados

### 1. Floating label

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-11 (relatório diário das 12h)
- **Aprovado em:** 2026-12-11
- **Categoria:** Formulários e inputs (`formularios-e-inputs`) — passaria de 28 para 29 termos
- **Total do glossário:** passaria de 353 para 354 termos
- **Apelido em português:** rótulo flutuante
- **Explicação:** é aquela etiqueta do campo — tipo "E-mail" ou "Senha" — que começa dentro da caixa, como um placeholder, e quando você clica ou digita, ela sobe, encolhe e fica flutuando na bordinha do campo.
- **Por que vale adicionar:** aparece em login e cadastro o tempo todo e é fácil confundir com Label e Placeholder, que já estão no glossário. Saber o nome ajuda a pedir o efeito sem descrever a animação inteira.
- **Não confundir com:** Label (rótulo fixo acima do campo) e Placeholder (texto de exemplo dentro do campo vazio, que some ao digitar).
- **Palavras-chave de busca:** rótulo que sobe, label que encolhe, texto do campo flutua, placeholder que vira título, etiqueta na borda do input.
- **Ideia de demo no modal:** campo de e-mail clicável (`interactive`) — ao focar, o rótulo sobe suavemente e a borda muda de cor; ao apagar tudo e sair do campo, ele desce de volta. Mostrar lado a lado com um placeholder comum, que simplesmente some ao digitar.
- **Como pedir num prompt:** "Use floating labels nos inputs: o rótulo começa dentro do campo e sobe encolhendo para a borda quando o campo recebe foco ou tem texto."

**Linha para o `levantamento-completo.md`** (na seção Formulários e inputs):

```markdown
- **Floating label** — é o rótulo que começa dentro do campo e sobe encolhendo para a borda quando o campo recebe foco ou tem texto. *Busca:* rótulo que sobe, label que encolhe, texto do campo flutua, placeholder que vira título, etiqueta na borda do input.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "floating-label",
  "name": "Floating label",
  "nicknamePt": "rótulo flutuante",
  "category": "formularios-e-inputs",
  "difficulty": "basico",
  "short": "É o rótulo que começa dentro do campo e sobe encolhendo para a borda ao focar ou digitar.",
  "long": "É aquela etiqueta do campo, tipo E-mail ou Senha, que começa dentro da caixa como um placeholder e, quando você clica ou digita, sobe, encolhe e fica flutuando na bordinha do campo, continuando visível mesmo com texto digitado.",
  "seenWhen": [
    "telas de login e cadastro",
    "formulários de aplicativos e bancos"
  ],
  "keywords": [
    "rótulo que sobe",
    "label que encolhe",
    "texto do campo flutua",
    "placeholder que vira título",
    "etiqueta na borda do input"
  ],
  "demoType": "interactive",
  "promptExample": "Use floating labels nos inputs: o rótulo começa dentro do campo e sobe encolhendo para a borda quando o campo recebe foco ou tem texto.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "label",
      "difference": "É o nome/rótulo fixo acima do campo, que não se move."
    },
    {
      "id": "placeholder",
      "difference": "É o texto de exemplo dentro do campo vazio, que some ao digitar."
    }
  ],
  "related": [
    "label",
    "placeholder",
    "text-input"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (354 termos; Formulários e inputs: 29)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 29
- [x] Demo interativa em `src/Demo.jsx`
- [x] Contagens em `test/glossary.test.js` atualizadas para 354
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado

### 2. Shared element transition

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-12 (vídeo do @jorgedaweb, "10 detalhes de design")
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 30 para 31 termos
- **Total do glossário:** passaria de 354 para 355 termos
- **Apelido em português:** transição de elemento compartilhado
- **Explicação:** É a transição em que um elemento da tela atual, como um cartão ou foto, cresce e se transforma no elemento principal da tela seguinte. O olho acompanha o mesmo objeto o tempo todo, então a pessoa não perde o contexto nem sente um corte seco entre telas.
- **Por que vale adicionar:** Apareceu no vídeo do @jorgedaweb como 'expandir o cartão'. Temos Zoom in / scale e Page transition, mas nenhum nomeia esse comportamento de o mesmo elemento ligar duas telas.
- **Não confundir com:** zoom-in-scale e page-transition.
- **Palavras-chave de busca:** cartão que cresce e vira tela, elemento que expande, foto que abre crescendo, transição sem corte.
- **Ideia de demo no modal:** grade de cartões clicável: ao clicar, o cartão cresce suavemente até virar a tela de detalhe; ao voltar, encolhe de volta para o lugar na grade.
- **Como pedir num prompt:** "Use shared element transition: ao clicar no cartão, ele cresce e se transforma na tela de detalhe, sem corte seco entre as telas."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Shared element transition** — é quando o próprio cartão cresce e vira a tela seguinte, sem trocar de página de uma vez. *Busca:* cartão que cresce e vira tela, elemento que expande, foto que abre crescendo, transição sem corte.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "shared-element-transition",
  "name": "Shared element transition",
  "nicknamePt": "transição de elemento compartilhado",
  "category": "animacoes-e-transicoes",
  "difficulty": "intermediario",
  "short": "É quando o próprio cartão cresce e vira a tela seguinte, sem trocar de página de uma vez.",
  "long": "É a transição em que um elemento da tela atual, como um cartão ou foto, cresce e se transforma no elemento principal da tela seguinte. O olho acompanha o mesmo objeto o tempo todo, então a pessoa não perde o contexto nem sente um corte seco entre telas.",
  "seenWhen": [
    "abrir um produto numa loja",
    "abrir uma foto na galeria do celular"
  ],
  "keywords": [
    "cartão que cresce e vira tela",
    "elemento que expande",
    "foto que abre crescendo",
    "transição sem corte"
  ],
  "demoType": "interactive",
  "promptExample": "Use shared element transition: ao clicar no cartão, ele cresce e se transforma na tela de detalhe, sem corte seco entre as telas.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "zoom-in-scale",
      "difference": "É só crescer/diminuir de tamanho animado, sem virar outra tela."
    },
    {
      "id": "page-transition",
      "difference": "É a animação genérica ao trocar de página/tela."
    }
  ],
  "related": [
    "zoom-in-scale",
    "page-transition",
    "micro-interaction"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (355 termos; Animações e transições: 31)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 31
- [x] Demo em `src/Demo.jsx` (interactive)
- [x] Contagens em `test/glossary.test.js` atualizadas para 355
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado

### 3. Blur transition

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-12 (vídeo do @jorgedaweb, "10 detalhes de design")
- **Aprovado em:** 2026-12-12
- **Categoria:** Animações e transições (`animacoes-e-transicoes`) — passaria de 31 para 32 termos
- **Total do glossário:** passaria de 355 para 356 termos
- **Apelido em português:** transição com desfoque
- **Explicação:** É a troca em que o elemento desfoca rapidinho, muda para o novo ícone ou imagem enquanto está borrado e volta a focar. O desfoque esconde o corte da troca e dá a sensação de que um elemento se transformou no outro.
- **Por que vale adicionar:** Apareceu no vídeo do @jorgedaweb como 'ícone com desfoque'. Temos Backdrop blur, que é desfoque do fundo — outra coisa.
- **Não confundir com:** backdrop-blur e fade-in-out.
- **Palavras-chave de busca:** ícone que desfoca e troca, desfoque na troca, ícone se transforma, borrar e focar.
- **Ideia de demo no modal:** botão com ícone play/pause que desfoca, troca e foca a cada clique, lado a lado com a troca seca sem desfoque.
- **Como pedir num prompt:** "Use blur transition na troca de ícone: desfoca rápido, troca o ícone no meio e foca de novo, para parecer que um se transformou no outro."

**Linha para o `levantamento-completo.md`** (na seção Animações e transições):

```markdown
- **Blur transition** — é trocar um ícone ou imagem desfocando, trocando no meio e focando de novo. *Busca:* ícone que desfoca e troca, desfoque na troca, ícone se transforma, borrar e focar.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "blur-transition",
  "name": "Blur transition",
  "nicknamePt": "transição com desfoque",
  "category": "animacoes-e-transicoes",
  "difficulty": "basico",
  "short": "É trocar um ícone ou imagem desfocando, trocando no meio e focando de novo.",
  "long": "É a troca em que o elemento desfoca rapidinho, muda para o novo ícone ou imagem enquanto está borrado e volta a focar. O desfoque esconde o corte da troca e dá a sensação de que um elemento se transformou no outro.",
  "seenWhen": [
    "ícone que muda ao clicar, tipo play/pause",
    "troca de imagem em listas e galerias"
  ],
  "keywords": [
    "ícone que desfoca e troca",
    "desfoque na troca",
    "ícone se transforma",
    "borrar e focar"
  ],
  "demoType": "interactive",
  "promptExample": "Use blur transition na troca de ícone: desfoca rápido, troca o ícone no meio e foca de novo, para parecer que um se transformou no outro.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "backdrop-blur",
      "difference": "É o desfoque do que está atrás de um elemento translúcido."
    },
    {
      "id": "fade-in-out",
      "difference": "É aparecer/sumir mudando a transparência, sem desfoque."
    }
  ],
  "related": [
    "backdrop-blur",
    "fade-in-out",
    "micro-interaction"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (356 termos; Animações e transições: 32)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 32
- [x] Demo em `src/Demo.jsx` (interactive)
- [x] Contagens em `test/glossary.test.js` atualizadas para 356
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado

### 4. Overscroll / rubber band scrolling

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-12 (vídeo do @jorgedaweb, "10 detalhes de design")
- **Aprovado em:** 2026-12-12
- **Categoria:** Interações e gestos (`interacoes-e-gestos`) — passaria de 14 para 15 termos
- **Total do glossário:** passaria de 356 para 357 termos
- **Apelido em português:** efeito elástico no fim da rolagem
- **Explicação:** É o comportamento em que, ao rolar até o fim da lista e continuar puxando, o conteúdo estica um pouco além do limite e volta sozinho ao soltar. Isso avisa, sem texto nenhum, que não há mais conteúdo naquela direção.
- **Por que vale adicionar:** Apareceu no vídeo do @jorgedaweb como 'efeito elástico'. Temos Spring animation e Bounce, mas nenhum nomeia esse comportamento específico de fim de rolagem.
- **Não confundir com:** spring-animation e pull-to-refresh.
- **Palavras-chave de busca:** lista estica e volta, efeito elástico rolagem, passou do fim e voltou, borracha na rolagem.
- **Ideia de demo no modal:** mini lista rolável dentro do modal que, ao chegar no fim e continuar puxando, estica e volta como elástico.
- **Como pedir num prompt:** "Adicione overscroll com efeito rubber band: ao passar do fim da lista, o conteúdo estica um pouco e volta ao soltar."

**Linha para o `levantamento-completo.md`** (na seção Interações e gestos):

```markdown
- **Overscroll / rubber band scrolling** — é a lista esticar um pouco além do fim e voltar, como um elástico. *Busca:* lista estica e volta, efeito elástico rolagem, passou do fim e voltou, borracha na rolagem.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "overscroll-rubber-band-scrolling",
  "name": "Overscroll / rubber band scrolling",
  "nicknamePt": "efeito elástico no fim da rolagem",
  "category": "interacoes-e-gestos",
  "difficulty": "basico",
  "short": "É a lista esticar um pouco além do fim e voltar, como um elástico.",
  "long": "É o comportamento em que, ao rolar até o fim da lista e continuar puxando, o conteúdo estica um pouco além do limite e volta sozinho ao soltar. Isso avisa, sem texto nenhum, que não há mais conteúdo naquela direção.",
  "seenWhen": [
    "fim de listas no celular",
    "rolagem de conversas e feeds em apps"
  ],
  "keywords": [
    "lista estica e volta",
    "efeito elástico rolagem",
    "passou do fim e voltou",
    "borracha na rolagem"
  ],
  "demoType": "interactive",
  "promptExample": "Adicione overscroll com efeito rubber band: ao passar do fim da lista, o conteúdo estica um pouco e volta ao soltar.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "spring-animation",
      "difference": "É a animação elástica tipo mola em geral, que passa um pouco e volta."
    },
    {
      "id": "pull-to-refresh",
      "difference": "É puxar a tela para baixo para atualizar o conteúdo."
    }
  ],
  "related": [
    "spring-animation",
    "bounce",
    "pull-to-refresh",
    "smooth-scroll"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (357 termos; Interações e gestos: 15)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 15
- [x] Demo em `src/Demo.jsx` (interactive)
- [x] Contagens em `test/glossary.test.js` atualizadas para 357
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado

### 5. Frequent-use animation rule

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-12 (vídeo do @jorgedaweb, "10 detalhes de design")
- **Aprovado em:** 2026-12-12
- **Categoria:** Design, web e mobile (`design-web-e-mobile`) — passaria de 53 para 54 termos
- **Total do glossário:** passaria de 357 para 358 termos
- **Apelido em português:** ação frequente sem animação
- **Explicação:** É a regra de que animações servem para explicar e encantar no uso ocasional, mas atrapalham no uso frequente: menu, aba ou tela que a pessoa abre dezenas de vezes por dia deve responder instantaneamente, sem animação ou com animação mínima.
- **Por que vale adicionar:** Apareceu no vídeo do @jorgedaweb como 'uso frequente'. O glossário tem as animações, mas não esse princípio de quando NÃO animar.
- **Não confundir com:** duration e micro-interaction.
- **Palavras-chave de busca:** abre na hora sem animação, uso frequente instantâneo, animação atrapalha, resposta imediata.
- **Ideia de demo no modal:** comparativo lado a lado: o mesmo menu abrindo com animação longa versus abrindo na hora, mostrando como a animação cansa no uso repetido.
- **Como pedir num prompt:** "Aplique a regra de uso frequente: ações usadas toda hora abrem instantaneamente, sem animação; reserve animação para transições ocasionais."

**Linha para o `levantamento-completo.md`** (na seção Design, web e mobile):

```markdown
- **Frequent-use animation rule** — é o princípio de que ação usada toda hora deve abrir na hora, sem animação. *Busca:* abre na hora sem animação, uso frequente instantâneo, animação atrapalha, resposta imediata.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "frequent-use-animation-rule",
  "name": "Frequent-use animation rule",
  "nicknamePt": "ação frequente sem animação",
  "category": "design-web-e-mobile",
  "difficulty": "intermediario",
  "short": "É o princípio de que ação usada toda hora deve abrir na hora, sem animação.",
  "long": "É a regra de que animações servem para explicar e encantar no uso ocasional, mas atrapalham no uso frequente: menu, aba ou tela que a pessoa abre dezenas de vezes por dia deve responder instantaneamente, sem animação ou com animação mínima.",
  "seenWhen": [
    "menus e abas de apps usados todo dia",
    "atalhos e comandos repetidos no trabalho"
  ],
  "keywords": [
    "abre na hora sem animação",
    "uso frequente instantâneo",
    "animação atrapalha",
    "resposta imediata"
  ],
  "demoType": "comparison",
  "promptExample": "Aplique a regra de uso frequente: ações usadas toda hora abrem instantaneamente, sem animação; reserve animação para transições ocasionais.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "duration",
      "difference": "É só quanto tempo a animação dura, sem a regra de quando animar."
    },
    {
      "id": "micro-interaction",
      "difference": "É a animaçãozinha de resposta a uma ação."
    }
  ],
  "related": [
    "duration",
    "micro-interaction",
    "usability"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (358 termos; Design, web e mobile: 54)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 54
- [x] Demo em `src/Demo.jsx` (comparison)
- [x] Contagens em `test/glossary.test.js` atualizadas para 358
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado

### 6. Fitts's law

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-12 (vídeo do @jorgedaweb, "10 detalhes de design")
- **Aprovado em:** 2026-12-12
- **Categoria:** Design, web e mobile (`design-web-e-mobile`) — passaria de 54 para 55 termos
- **Total do glossário:** passaria de 358 para 359 termos
- **Apelido em português:** lei de Fitts
- **Explicação:** É o princípio de que o tempo para acertar um alvo depende do tamanho dele e da distância até ele: botão grande e perto do dedo ou do mouse é rápido de clicar; botão pequeno e longe é difícil e gera erro. Por isso ações principais merecem botões maiores e bem posicionados.
- **Por que vale adicionar:** Apareceu no vídeo do @jorgedaweb. É uma das leis clássicas de UX e ainda não está no glossário, que já tem princípios como hierarquia visual e affordance.
- **Não confundir com:** affordance e visual-hierarchy.
- **Palavras-chave de busca:** botão grande e perto, alvo fácil de acertar, lei de fitts, tamanho do botão.
- **Ideia de demo no modal:** joguinho de acertar alvos de tamanhos e distâncias diferentes, mostrando o tempo de cada clique.
- **Como pedir num prompt:** "Aplique a lei de Fitts: deixe a ação principal com botão grande e perto de onde o dedo/mouse já está, e alvos secundários menores."

**Linha para o `levantamento-completo.md`** (na seção Design, web e mobile):

```markdown
- **Fitts's law** — é a regra de que alvo grande e perto é mais rápido e fácil de acertar. *Busca:* botão grande e perto, alvo fácil de acertar, lei de fitts, tamanho do botão.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "fitts-law",
  "name": "Fitts's law",
  "nicknamePt": "lei de Fitts",
  "category": "design-web-e-mobile",
  "difficulty": "basico",
  "short": "É a regra de que alvo grande e perto é mais rápido e fácil de acertar.",
  "long": "É o princípio de que o tempo para acertar um alvo depende do tamanho dele e da distância até ele: botão grande e perto do dedo ou do mouse é rápido de clicar; botão pequeno e longe é difícil e gera erro. Por isso ações principais merecem botões maiores e bem posicionados.",
  "seenWhen": [
    "botão principal grande em telas de celular",
    "menus nos cantos da tela, fáceis de alcançar"
  ],
  "keywords": [
    "botão grande e perto",
    "alvo fácil de acertar",
    "lei de fitts",
    "tamanho do botão"
  ],
  "demoType": "interactive",
  "promptExample": "Aplique a lei de Fitts: deixe a ação principal com botão grande e perto de onde o dedo/mouse já está, e alvos secundários menores.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "affordance",
      "difference": "É a pista visual de como um elemento deve ser usado."
    },
    {
      "id": "visual-hierarchy",
      "difference": "É a ordem de importância visual dos elementos na tela."
    }
  ],
  "related": [
    "affordance",
    "visual-hierarchy",
    "usability"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (359 termos; Design, web e mobile: 55)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 55
- [x] Demo em `src/Demo.jsx` (interactive)
- [x] Contagens em `test/glossary.test.js` atualizadas para 359
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado

### 7. Hick's law

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-12 (vídeo do @jorgedaweb, "10 detalhes de design")
- **Aprovado em:** 2026-12-12
- **Categoria:** Design, web e mobile (`design-web-e-mobile`) — passaria de 55 para 56 termos
- **Total do glossário:** passaria de 359 para 360 termos
- **Apelido em português:** lei de Hick
- **Explicação:** É o princípio de que o tempo de decisão cresce com o número e a complexidade das opções: menu enxuto e escolha guiada são rápidos; tela cheia de botões iguais trava a pessoa. Cortar, agrupar e destacar a opção principal acelera a escolha.
- **Por que vale adicionar:** Apareceu no vídeo do @jorgedaweb. Par clássico da lei de Fitts nas leis de UX e ainda não está no glossário.
- **Não confundir com:** visual-hierarchy e gestalt-principles.
- **Palavras-chave de busca:** menos opções escolha rápida, lei de hick, menu enxuto, muitas opções trava.
- **Ideia de demo no modal:** comparativo: menu com 12 opções iguais versus menu com 4 opções e uma destacada, com cronômetro de escolha.
- **Como pedir num prompt:** "Aplique a lei de Hick: reduza as opções visíveis, agrupe as secundárias e destaque a ação principal para a escolha ser rápida."

**Linha para o `levantamento-completo.md`** (na seção Design, web e mobile):

```markdown
- **Hick's law** — é a regra de que quanto mais opções, mais tempo a pessoa leva para escolher. *Busca:* menos opções escolha rápida, lei de hick, menu enxuto, muitas opções trava.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "hick-law",
  "name": "Hick's law",
  "nicknamePt": "lei de Hick",
  "category": "design-web-e-mobile",
  "difficulty": "basico",
  "short": "É a regra de que quanto mais opções, mais tempo a pessoa leva para escolher.",
  "long": "É o princípio de que o tempo de decisão cresce com o número e a complexidade das opções: menu enxuto e escolha guiada são rápidos; tela cheia de botões iguais trava a pessoa. Cortar, agrupar e destacar a opção principal acelera a escolha.",
  "seenWhen": [
    "menus curtos em apps",
    "planos de assinatura com um destaque"
  ],
  "keywords": [
    "menos opções escolha rápida",
    "lei de hick",
    "menu enxuto",
    "muitas opções trava"
  ],
  "demoType": "comparison",
  "promptExample": "Aplique a lei de Hick: reduza as opções visíveis, agrupe as secundárias e destaque a ação principal para a escolha ser rápida.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "visual-hierarchy",
      "difference": "É a ordem de importância visual dos elementos na tela."
    },
    {
      "id": "gestalt-principles",
      "difference": "São os princípios de como agrupamos elementos visualmente."
    }
  ],
  "related": [
    "visual-hierarchy",
    "gestalt-principles",
    "usability"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (360 termos; Design, web e mobile: 56)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 56
- [x] Demo em `src/Demo.jsx` (comparison)
- [x] Contagens em `test/glossary.test.js` atualizadas para 360
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado

### 8. Doherty threshold

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-12 (vídeo do @jorgedaweb, "10 detalhes de design")
- **Aprovado em:** 2026-12-12
- **Categoria:** Design, web e mobile (`design-web-e-mobile`) — passaria de 56 para 57 termos
- **Total do glossário:** passaria de 360 para 361 termos
- **Apelido em português:** limite de 400 ms
- **Explicação:** É o princípio de que, quando o sistema responde em menos de 400 milissegundos, a pessoa sente que está no controle e continua no fluxo; acima disso, a espera começa a parecer travamento. Vale para clique, abertura de tela e qualquer resposta da interface.
- **Por que vale adicionar:** Apareceu no vídeo do @jorgedaweb como 'limite de 400 ms'. Temos Duration, que é genérico; falta o princípio com o número e o nome certo.
- **Não confundir com:** duration e micro-interaction.
- **Palavras-chave de busca:** responde em 400ms, limite de 400 milissegundos, parece travado, resposta rápida da tela.
- **Ideia de demo no modal:** botões com respostas em 100 ms, 400 ms e 900 ms para sentir a diferença entre instantâneo e travado.
- **Como pedir num prompt:** "Respeite o Doherty threshold: toda ação deve ter resposta visual em menos de 400 ms, nem que seja um estado de carregamento imediato."

**Linha para o `levantamento-completo.md`** (na seção Design, web e mobile):

```markdown
- **Doherty threshold** — é o limite de 400 ms: se a tela responde mais rápido que isso, parece instantâneo. *Busca:* responde em 400ms, limite de 400 milissegundos, parece travado, resposta rápida da tela.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "doherty-threshold",
  "name": "Doherty threshold",
  "nicknamePt": "limite de 400 ms",
  "category": "design-web-e-mobile",
  "difficulty": "intermediario",
  "short": "É o limite de 400 ms: se a tela responde mais rápido que isso, parece instantâneo.",
  "long": "É o princípio de que, quando o sistema responde em menos de 400 milissegundos, a pessoa sente que está no controle e continua no fluxo; acima disso, a espera começa a parecer travamento. Vale para clique, abertura de tela e qualquer resposta da interface.",
  "seenWhen": [
    "botão que responde na hora ao clicar",
    "busca que mostra resultado enquanto digita"
  ],
  "keywords": [
    "responde em 400ms",
    "limite de 400 milissegundos",
    "parece travado",
    "resposta rápida da tela"
  ],
  "demoType": "interactive",
  "promptExample": "Respeite o Doherty threshold: toda ação deve ter resposta visual em menos de 400 ms, nem que seja um estado de carregamento imediato.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "duration",
      "difference": "É só quanto tempo a animação dura."
    },
    {
      "id": "micro-interaction",
      "difference": "É a animaçãozinha de resposta a uma ação."
    }
  ],
  "related": [
    "duration",
    "micro-interaction",
    "usability"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (361 termos; Design, web e mobile: 57)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 57
- [x] Demo em `src/Demo.jsx` (interactive)
- [x] Contagens em `test/glossary.test.js` atualizadas para 361
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado

### 9. Segmented control

- **Status:** Adicionado
- **Adicionado em:** 2026-12-12
- **Sugerido em:** 2026-12-12 (relatório diário das 12h)
- **Categoria:** Navegação (`navegacao`) — passaria de 16 para 17 termos
- **Total do glossário:** passaria de 361 para 362 termos
- **Apelido em português:** controle segmentado
- **Explicação:** é aquela barrinha arredondada dividida em 2 a 5 opções coladas — tipo "Dia | Semana | Mês" ou "Lista | Grade" — em que a opção escolhida fica destacada com um fundo que desliza de um segmento para o outro quando você toca.
- **Por que vale adicionar:** aparece em apps de banco, música, fotos e configurações o tempo todo, e é fácil confundir com Tabs e com o Pricing toggle, que já estão no glossário. Saber o nome ajuda a pedir o componente certo — e a animação do fundo deslizando — sem descrever tudo.
- **Não confundir com:** Tabs (abas que trocam o conteúdo da tela, geralmente com sublinhado) e Pricing toggle (a chavinha específica de mensal/anual nos planos). O segmented control é o componente genérico de escolha única entre poucas opções lado a lado.
- **Palavras-chave de busca:** barrinha de opções, dia semana mês, fundo que desliza, opções coladas, seletor segmentado, lista ou grade.
- **Ideia de demo no modal:** controle clicável (`interactive`) com "Dia / Semana / Mês" — ao clicar, o fundo destacado desliza suavemente para o segmento escolhido e o conteúdo abaixo muda junto. Mostrar também a variação só com ícones (lista/grade).
- **Como pedir num prompt:** "Use um segmented control para alternar entre Dia, Semana e Mês: opções coladas numa barrinha arredondada, com o fundo da opção ativa deslizando ao trocar."

**Linha para o `levantamento-completo.md`** (na seção Navegação):

```markdown
- **Segmented control** — é a barrinha arredondada de opções coladas (Dia | Semana | Mês) em que o fundo da opção ativa desliza ao trocar. *Busca:* barrinha de opções, dia semana mês, fundo que desliza, opções coladas, seletor segmentado, lista ou grade.
```

**Objeto pronto para o `terms.json`** (na mesma posição do levantamento):

```json
{
  "id": "segmented-control",
  "name": "Segmented control",
  "nicknamePt": "controle segmentado",
  "category": "navegacao",
  "difficulty": "basico",
  "short": "É a barrinha arredondada de opções coladas em que o fundo da opção ativa desliza ao trocar.",
  "long": "É aquela barrinha arredondada dividida em 2 a 5 opções coladas, tipo Dia, Semana e Mês ou Lista e Grade, em que a opção escolhida fica destacada com um fundo que desliza de um segmento para o outro quando você toca.",
  "seenWhen": [
    "apps de banco e de música",
    "telas de configurações e filtros"
  ],
  "keywords": [
    "barrinha de opções",
    "dia semana mês",
    "fundo que desliza",
    "opções coladas",
    "seletor segmentado",
    "lista ou grade"
  ],
  "demoType": "interactive",
  "promptExample": "Use um segmented control para alternar entre Dia, Semana e Mês: opções coladas numa barrinha arredondada, com o fundo da opção ativa deslizando ao trocar.",
  "variations": [],
  "notConfuseWith": [
    {
      "id": "tabs",
      "difference": "São as abas que trocam o conteúdo da tela, geralmente com sublinhado na ativa."
    },
    {
      "id": "pricing-toggle",
      "difference": "É a chavinha específica de mensal/anual nos planos."
    }
  ],
  "related": [
    "tabs",
    "toggle-button",
    "pill-button"
  ]
}
```

**Checklist ao adicionar:**

- [x] Linha no `levantamento-completo.md` e totais atualizados (362 termos; Navegação: 17)
- [x] Objeto no `terms.json` e `termCount` da categoria atualizado para 17
- [x] Demo em `src/Demo.jsx` (interactive)
- [x] Contagens em `test/glossary.test.js` atualizadas para 362
- [x] `npm test` e `npm run build` passando
- [x] Status deste item mudado para Adicionado
