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

## Pendentes

### 1. Floating label

- **Status:** Pendente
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

- [ ] Linha no `levantamento-completo.md` e totais atualizados (354 termos; Formulários e inputs: 29)
- [ ] Objeto no `terms.json` e `termCount` da categoria atualizado para 29
- [ ] Demo interativa em `src/Demo.jsx`
- [ ] Contagens em `test/glossary.test.js` atualizadas para 354
- [ ] `npm test` e `npm run build` passando
- [ ] Status deste item mudado para Adicionado

## Adicionados

_Nenhum ainda._
