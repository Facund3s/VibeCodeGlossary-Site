
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { createSearch, normalize } from '../src/search.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const { terms, categories } = JSON.parse(read('terms.json'))
const search = createSearch(terms, categories)

test('conserva a lista integral e a ordem do levantamento', () => {
  const source = [...read('levantamento-completo.md').matchAll(/^- \*\*(.+?)\*\* — (.+?) \*Busca:\* (.+?)(?: \*Prompt:\* (.+))?$/gm)]
  assert.equal(source.length, 362)
  assert.equal(categories.length, 16)
  assert.deepEqual(terms.map(term => term.name), source.map(match => match[1]))
  assert.equal(new Set(terms.map(term => term.id)).size, 362)
  assert.deepEqual(categories.map(cat => terms.filter(term => term.category === cat.id).length),
    [18, 17, 20, 29, 28, 22, 20, 18, 18, 18, 20, 32, 15, 12, 18, 57])
  assert.equal(new Set(terms.map(term => normalize(term.name))).size, 362)
  assert.equal(new Set(categories.map(category => category.id)).size, 16)
  assert.deepEqual(categories.map(category => category.termCount),
    categories.map(category => terms.filter(term => term.category === category.id).length))
  source.forEach((match, index) => {
    const preparedShorts = {
      'floating-label': 'É o rótulo que começa dentro do campo e sobe encolhendo para a borda ao focar ou digitar.',
      'segmented-control': 'É a barrinha arredondada de opções coladas em que o fundo da opção ativa desliza ao trocar.'
    }
    assert.equal(normalize(terms[index].short), normalize(preparedShorts[terms[index].id] ?? match[2]))
    assert.deepEqual(terms[index].keywords, match[3].replace(/\.$/, '').split(', '))
    if (match[4]) assert.equal(terms[index].promptExample, match[4].replace(/^"|"$/g, ''))
  })
})

test('mantém campos completos, links válidos e pelo menos 40 demos ao vivo', () => {
  const ids = new Set(terms.map(term => term.id))
  const types = new Set(['interactive', 'loop', 'scroll', 'playground', 'reference', 'comparison'])
  assert.ok(terms.filter(term => ['interactive', 'loop', 'scroll', 'playground'].includes(term.demoType)).length >= 40)
  for (const term of terms) {
    assert.match(term.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(types.has(term.demoType), term.id)
    assert.ok(['basico', 'intermediario', 'avancado'].includes(term.difficulty), term.id)
    for (const key of ['name', 'short', 'long', 'promptExample']) assert.ok(term[key].trim(), term.id)
    assert.ok(term.seenWhen.length >= 2 && term.keywords.length, term.id)
    for (const id of [...term.related, ...term.variations, ...term.notConfuseWith.map(item => item.id)]) {
      assert.ok(ids.has(id) && term.id !== id, term.id + ' / ' + id)
    }
  }
})

const cases = {
  'aquela janelinha que abre por cima': 'modal',
  'mensagem que some': 'toast',
  'texto rolando': 'marquee',
  'BOTAO REDONDO': 'pill-button',
  'vidro fosco': 'glassmorphism',
  'colado na tela': 'sticky',
  model: 'modal',
  toast: 'toast',
  'prévia do WhatsApp': 'open-graph',
  'abrir na tela certa': 'deep-link'
}
for (const [query, id] of Object.entries(cases)) {
  test('prioriza ' + id + ' ao buscar ' + query, () => assert.equal(search(query)[0]?.id, id))
}

test('busca categoria sem acento e retorna vazio para consulta sem correspondência', () => {
  assert.equal(search('botoes e acoes')[0].category, 'botoes-e-acoes')
  assert.deepEqual(search('qzxxzzyyz'), [])
})

test('mantém exemplo definido para todos os termos', () => {
  const demo = read('src/Demo.jsx')
  const extra = read('src/PendingDemos.jsx') + read('src/ExpandedDemos.jsx')
  const reference = read('src/Reference.jsx')
  const has = (code, id) => new RegExp("['\\\"]" + id + "['\\\"]|(?:^|[\\s,{])" + id + "\\s*:", 'm').test(code)
  for (const term of terms) {
    if (term.demoType === 'reference') {
      assert.ok(has(reference, term.id) || has(reference, term.category), term.id)
      assert.ok(term.referenceReason?.trim(), term.id)
    } else {
      assert.ok(has(demo, term.id) || has(extra, term.id), term.id)
    }
  }
})
