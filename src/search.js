export const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').trim()

const omitted = new Set(['a', 'o', 'as', 'os', 'um', 'uma', 'de', 'da', 'do', 'que', 'em', 'na', 'no', 'aquela', 'aquele'])
const tokens = value => normalize(value).split(' ').filter(word => word && !omitted.has(word))

function near(a, b) {
  if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false
  const i = [...a].findIndex((letter, i) => letter !== b[i])
  if (i === -1) return true
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1)
}

export function createSearch(terms, categories) {
  const names = new Map(categories.map(category => [category.id, category.name]))
  const index = terms.map(term => ({
    term,
    fields: [term.name, term.nicknamePt ?? '', ...term.keywords, names.get(term.category), term.short, term.long].map(normalize),
    words: [...new Set(tokens([term.name, term.nicknamePt, ...term.keywords, names.get(term.category), term.short, term.long].join(' ')))]
  }))
  return input => {
    const query = normalize(input)
    if (!query) return terms
    const queryWords = tokens(query)
    return index.flatMap(({ term, fields, words }) => {
      const exact = fields.indexOf(query)
      if (exact >= 0) return [{ term, score: exact === 0 ? 1000 : 700 }]
      const phrase = fields.findIndex(field => field.includes(query))
      if (phrase >= 0) return [{ term, score: phrase < 2 ? 500 : 300 }]
      if (!queryWords.length) return []
      const matches = queryWords.map(word => words.includes(word) ? 12 :
        words.some(item => item.startsWith(word) && word.length >= 3) ? 7 :
        words.some(item => near(word, item)) ? 3 : 0)
      const found = matches.filter(Boolean).length
      return found >= Math.ceil(queryWords.length * .65) ? [{ term, score: matches.reduce((a, b) => a + b, 0) }] : []
    }).sort((a, b) => b.score - a.score).map(({ term }) => term)
  }
}
