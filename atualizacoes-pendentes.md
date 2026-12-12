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

## Pendentes

_Nenhum item pendente._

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
