
import { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, Bell, BookOpen, Check, ChevronDown, ChevronRight, Compass, Copy, Github, Hand, LayoutGrid, Layers, Menu, Moon, MousePointerClick, PanelLeftClose, PanelLeftOpen, Palette, Play, Search, Smile, Smartphone, MonitorSmartphone, Sparkles, Square, Sun, TextCursorInput, Type, X } from 'lucide-react'
import Demo, { promptFor, Sample } from './Demo'
import catalog from '../terms.json'
import { createSearch } from './search'
import './styles.css'

const { terms, categories } = catalog

const git = 'https://github.com/Facund3s/VibeCodeGlossary-Site'
const glyphs = [LayoutGrid, Compass, MousePointerClick, TextCursorInput, Layers, Bell, Palette, Type, Square, Smile, Sparkles, Play, Hand, Smartphone, BookOpen, MonitorSmartphone]
const byId = new Map(terms.map(term => [term.id, term]))
const byCategory = new Map(categories.map((category, i) => [category.id, {
  ...category, Icon: glyphs[i], terms: terms.filter(term => term.category === category.id)
}]))
const search = createSearch(terms, categories)
const examples = ['janelinha que abre por cima', 'mensagem que some', 'texto rolando', 'botão redondo', 'vidro fosco', 'colado na tela']
const featured = ['modal', 'toast', 'parallax', 'sticky', 'accordion', 'hero-section']
const difficultyNames = { basico: 'Básico', intermediario: 'Intermediário', avancado: 'Avançado' }
const demoNames = { interactive: 'Interativo', loop: 'Animação', scroll: 'Rolagem', playground: 'Playground', comparison: 'Comparativo', reference: 'Referência visual' }
let dialogCount = 0
let pageOverflow = ''
const getTerm = () => byId.get(location.hash.slice(1).match(/^\/termo\/([a-z0-9-]+)\/?$/)?.[1]) ?? null

function IconButton({ children, label, ...props }) {
  return <button className="icon-button" aria-label={label} title={label} {...props}>{children}</button>
}

function Badge({ category }) {
  return <span className="category-badge" style={{ '--hue': category.color }}>{category.name}</span>
}

function Preview({ term }) {
  const category = byCategory.get(term.category)
  const Glyph = category.Icon
  return <div className={'preview preview-' + term.demoType + ' preview-' + term.id} aria-hidden="true">
    {term.demoType === 'comparison' ? <Sample id={term.id} /> :
      <div className="preview-window"><div className="preview-bar"><i/><i/><i/></div>
        <div className="preview-body">
          {term.id === 'toast' ? <span className="preview-toast"><Check /> Salvo</span> :
            term.id === 'accordion' ? <div className="preview-rows"><span>Sobre <ChevronDown /></span><span>Detalhes <ChevronRight /></span></div> :
            term.id === 'modal' ? <div className="preview-modal"><b>Confirmar?</b><span>Cancelar <i>OK</i></span></div> :
            term.id === 'hero-section' ? <div className="preview-hero"><b>Seu próximo projeto</b><span>Começar</span></div> :
            term.demoType === 'scroll' ? <div className="preview-scroll"><i/><i/><i/><ArrowDown /></div> :
            term.demoType === 'loop' ? <div className="preview-animation"><Play /><i/><i/></div> :
            term.demoType === 'playground' ? <div className="preview-control"><i/><span/></div> :
            <><Glyph /><div className="preview-lines"><i/><i/></div></>}
        </div></div>}
  </div>
}

function Card({ term, open, copy }) {
  return <article className="term-card">
    <Preview term={term} />
    <div className="card-body">
      <Badge category={byCategory.get(term.category)} />
      <h3><a href={'#/termo/' + term.id} onClick={event => follow(event, () => open(term))}>{term.name}</a></h3>
      {term.nicknamePt && <p className="nickname">{term.nicknamePt}</p>}
      <p className="term-short" title={term.short}>{term.short}</p>
      <div className="card-actions"><span aria-hidden="true">Ver exemplo <ArrowUpRight /></span>
        <IconButton label={'Copiar prompt de ' + term.name} onClick={() => copy(term.promptExample)}><Copy /></IconButton></div>
    </div>
  </article>
}

function ArrowUpRight() { return <ArrowRight size={15} /> }
function follow(event, action) {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
  event.preventDefault()
  action()
}

function Dialog({ variant, label, onClose, children }) {
  const ref = useRef(null)
  const focusBefore = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const dialog = ref.current
    focusBefore.current = document.activeElement
    dialog.showModal()
    dialog.querySelector('[data-initial-focus]')?.focus()
    if (dialogCount++ === 0) {
      pageOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    return () => {
      dialog.close()
      if (--dialogCount === 0) document.body.style.overflow = pageOverflow
      if (focusBefore.current?.isConnected) focusBefore.current.focus({ preventScroll: true })
    }
  }, [])
  return <motion.dialog ref={ref} className={'dialog ' + variant} aria-label={label}
    initial={{ opacity: 0, y: reduced ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : 12 }}
    transition={{ duration: reduced ? 0 : .18 }}
    onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}
    onKeyDown={event => {
      if (event.key !== 'Tab' || event.target.closest('dialog') !== ref.current) return
      const items = [...ref.current.querySelectorAll('a[href],button,input,select,summary,[tabindex]')].filter(item =>
        !item.disabled && item.tabIndex >= 0 && item.getClientRects().length > 0)
      const edge = event.shiftKey ? items[0] : items.at(-1)
      if (event.target === edge) {
        event.preventDefault()
        const destination = event.shiftKey ? items.at(-1) : items[0]
        destination?.focus()
      }
    }}><div className="dialog-content">{children}</div></motion.dialog>
}

function SearchPalette({ onClose, open, showResults }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = (query.trim() ? search(query) : featured.map(id => byId.get(id))).slice(0, 8)
  return <Dialog variant="palette-dialog" label="Buscar no glossário" onClose={onClose}>
    <div className="palette-search"><Search />
      <input data-initial-focus aria-label="Descreva o que você viu" role="combobox" aria-autocomplete="list" aria-expanded="true"
        aria-controls="suggestions" aria-activedescendant={results[active] ? 'suggestion-' + active : undefined}
        value={query} placeholder="Descreva o que você viu…"
        onChange={event => { setQuery(event.target.value); setActive(0) }}
        onKeyDown={event => {
          if (event.key === 'Enter' && results[active]) { event.preventDefault(); open(results[active]); return }
          if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault()
            setActive(n => Math.max(0, Math.min(results.length - 1, n + (event.key === 'ArrowDown' ? 1 : -1))))
          }
        }} />
      <IconButton label="Fechar busca" onClick={onClose}><X /></IconButton></div>
    <div id="suggestions" role="listbox" aria-label="Sugestões">
      {results.map((term, i) => <div role="option" aria-selected={i === active} id={'suggestion-' + i} className="suggestion"
        onMouseEnter={() => setActive(i)} key={term.id} onMouseDown={event => event.preventDefault()} onClick={() => open(term)}>
        <span>{term.name}<small>{byCategory.get(term.category).name}</small></span><ArrowRight size={16} /></div>)}
    </div>
    {!results.length && <Empty onExample={value => { setQuery(value); setActive(0) }} />}
    {query.trim() && results.length > 0 && <button className="all-results" onClick={() => showResults(query)}>Ver todos os resultados <ArrowRight size={16}/></button>}
  </Dialog>
}

function Empty({ onExample }) {
  return <div className="empty"><Search /><h3>Nenhum termo encontrado</h3><p>Tente descrever o que acontece na tela.</p>
    <button className="chip" onClick={() => onExample(examples[0])}>{examples[0]}</button></div>
}

function TermDetail({ term, close, open, selectCategory, openSearch, copy, notice }) {
  const [settings, setSettings] = useState(null)
  const closeButton = useRef(null)
  useEffect(() => { closeButton.current?.focus({ preventScroll: true }) }, [])
  const category = byCategory.get(term.category)
  const index = category.terms.indexOf(term)
  const prev = category.terms[index - 1]
  const next = category.terms[index + 1]
  const prompt = promptFor(term, settings)
  return <>
    <header className="detail-head">
      <div className="crumb"><button onClick={close}>Início</button><ChevronRight /><button onClick={() => selectCategory(category.id)}>{category.name}</button></div>
      <IconButton ref={closeButton} label="Fechar exemplo" onClick={close} data-initial-focus><X /></IconButton>
      <h2>{term.name}</h2>
      <div className="tag-row"><Badge category={category} /><span className="chip">{difficultyNames[term.difficulty]}</span></div>
    </header>
    <div className="detail-body">
      <section><h3>O que é</h3><p>{term.long}</p></section>
      <section><h3>Você já viu quando…</h3><ul>{term.seenWhen.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section><div className="section-heading"><h3>Exemplo</h3><span>{demoNames[term.demoType]}</span></div>
        <Demo term={term} terms={byId} onSettings={setSettings} openSearch={openSearch} copy={copy} /></section>
      <section><h3>Como pedir num prompt</h3><div className="prompt"><code>{prompt}</code><IconButton label="Copiar prompt" onClick={() => copy(prompt)}><Copy /></IconButton></div></section>
      {term.variations.length > 0 && <section><h3>Variações</h3><TermLinks ids={term.variations} open={open} /></section>}
      {term.notConfuseWith.length > 0 && <section><h3>Não confunda com</h3><ul>{term.notConfuseWith.map(item =>
        <li key={item.id}><a href={'#/termo/' + item.id} onClick={event => follow(event, () => open(byId.get(item.id)))}>{byId.get(item.id).name}</a>. {item.difference}</li>)}</ul></section>}
      <section><h3>Termos relacionados</h3><TermLinks ids={term.related} open={open} /></section>
      <nav className="detail-nav" aria-label="Mais termos desta categoria">
        {prev ? <button onClick={() => open(prev)}><ArrowLeft /> {prev.name}</button> : <span />}
        {next && <button onClick={() => open(next)}>{next.name} <ArrowRight /></button>}
      </nav>
    </div>
    <Notice notice={notice} />
  </>
}

function TermLinks({ ids, open }) {
  return <div className="chips">{ids.map(id => <a className="chip" key={id} href={'#/termo/' + id}
    onClick={event => follow(event, () => open(byId.get(id)))}>{byId.get(id).name}</a>)}</div>
}

function Notice({ notice }) {
  return <div className="notice-wrap" role="status"><AnimatePresence>{notice && <motion.div className="notice"
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Check size={17}/>{notice}</motion.div>}</AnimatePresence></div>
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('vcg-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  const [term, setTerm] = useState(getTerm)
  const [palette, setPalette] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [notice, setNotice] = useState('')
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [heroFocus, setHeroFocus] = useState(false)
  const [placeholder, setPlaceholder] = useState(0)
  const [category, setCategory] = useState('')
  const [type, setType] = useState('')
  const [level, setLevel] = useState('')
  const [sort, setSort] = useState('useful')
  const [listing, setListing] = useState(false)
  const [limit, setLimit] = useState(24)
  const timeout = useRef()
  const menu = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  useEffect(() => {
    function pop() { setTerm(getTerm()); setPalette(false) }
    const key = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); setPalette(value => !value)
      }
    }
    addEventListener('popstate', pop)
    addEventListener('hashchange', pop)
    addEventListener('keydown', key)
    return () => { removeEventListener('popstate', pop); removeEventListener('hashchange', pop); removeEventListener('keydown', key); clearTimeout(timeout.current) }
  }, [])
  useEffect(() => {
    if (reduced || heroFocus) return
    const clock = setInterval(() => setPlaceholder(i => (i + 1) % examples.length), 3500)
    return () => clearInterval(clock)
  }, [heroFocus, reduced])

  function open(next) {
    setPalette(false)
    if (next.id === term?.id) return
    if (term) history.replaceState(history.state, '', '#/termo/' + next.id)
    else history.pushState({ glossary: true }, '', '#/termo/' + next.id)
    setTerm(next)
    document.querySelector('.term-dialog')?.scrollTo(0, 0)
  }
  function close() {
    if (history.state?.glossary) history.back()
    else { history.replaceState(null, '', import.meta.env.BASE_URL); setTerm(null) }
  }
  function navigate(nextCategory, nextQuery, list = true) {
    setCategory(nextCategory); setQuery(nextQuery); setDraft(nextQuery); setListing(list)
    setType(''); setLevel(''); setLimit(24); setSort('useful'); setDrawer(false); setPalette(false)
    menu.current?.removeAttribute('open')
    window.scrollTo(0, 0)
  }
  function showCategory(id) {
    if (term) close()
    navigate(id, '')
  }
  function home() { if (term) close(); navigate('', '', false) }
  async function copy(value, message = 'Prompt copiado') {
    clearTimeout(timeout.current)
    try { await navigator.clipboard.writeText(value); setNotice(message) }
    catch { setNotice('Não foi possível copiar. Selecione o texto do prompt para copiar manualmente.') }
    timeout.current = setTimeout(() => setNotice(''), 3000)
  }
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem('vcg-theme', next)
    setTheme(next)
  }

  const results = useMemo(() => {
    let items = search(query).filter(item => (!category || item.category === category) &&
      (!type || item.demoType === type) && (!level || item.difficulty === level))
    if (sort === 'az') items.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
    if (sort === 'category') items.sort((a, b) => byCategory.get(a.category).name.localeCompare(byCategory.get(b.category).name, 'pt-BR') || a.name.localeCompare(b.name, 'pt-BR'))
    if (sort === 'useful' && !query) items.sort((a, b) => priority(a) - priority(b))
    return items
  }, [query, category, type, level, sort])
  const categoryLinks = [...byCategory.values()].map(({ id, name, Icon, terms: items }) => <button
    key={id} className="category-link" aria-current={category === id ? 'page' : undefined} onClick={() => showCategory(id)}>
    <Icon /><span>{name}</span><small>{items.length}</small></button>)
  function howTo(event) {
    event.preventDefault()
    if (listing) { home(); requestAnimationFrame(() => document.getElementById('como-usar')?.scrollIntoView()) }
    else document.getElementById('como-usar')?.scrollIntoView()
  }
  return <MotionConfig reducedMotion="user">
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <header className="topbar">
      <a className="brand" href={import.meta.env.BASE_URL} onClick={event => follow(event, home)}><span className="brand-mark"><BookOpen /></span><span>Vibe Code <b>Glossary</b></span></a>
      <button className="quick-search" aria-label="Buscar no glossário" onClick={() => setPalette(true)}><Search /><span>Buscar no glossário</span><kbd>{/Mac/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</kbd></button>
      <nav className="top-actions" aria-label="Menu principal">
        <a className="desktop-action" href={import.meta.env.BASE_URL} onClick={event => follow(event, home)}>Início</a>
        <details ref={menu} className="desktop-action top-menu"><summary>Categorias <ChevronDown size={14} /></summary>
          <div className="mega">{categoryLinks}</div></details>
        <a className="desktop-action" href="#como-usar" onClick={howTo}>Como usar</a>
        <a className="icon-button github" href={git} aria-label="Repositório no GitHub"><Github /></a>
        <IconButton label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'} onClick={toggleTheme}>{theme === 'dark' ? <Sun /> : <Moon />}</IconButton>
        <button className="icon-button mobile-menu" aria-label="Abrir categorias" onClick={() => setDrawer(true)}><Menu /></button>
      </nav>
    </header>
    <div className={'layout' + (collapsed ? ' collapsed' : '')}>
      <aside className="sidebar" aria-label="Categorias do glossário">
        <div className="sidebar-top">{!collapsed && <strong>Categorias</strong>}
          <IconButton label={collapsed ? 'Expandir categorias' : 'Recolher categorias'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}</IconButton></div>
        {!collapsed && <nav><button className="category-link all-terms" aria-current={listing && !category && !query ? 'page' : undefined} onClick={() => navigate('', '')}>
          <LayoutGrid /><span>Todos os termos</span><small>{terms.length}</small></button>{categoryLinks}</nav>}
      </aside>
      <main id="conteudo" className="main">
        {!listing ? <>
          <section className="hero">
            <div className="hero-content">
              <h1>Não sabe o nome?<br/><em>Descreve que a gente encontra.</em></h1>
              <p>Aprenda os nomes dos componentes, efeitos e animações da web. Veja como funcionam e copie o prompt para seu próximo projeto.</p>
              <form className="hero-search" onSubmit={event => { event.preventDefault(); navigate('', draft.trim()) }}
                onFocus={() => setHeroFocus(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setHeroFocus(false) }}>
                <Search /><input aria-label="Busque pela descrição" placeholder={examples[placeholder] + '…'} value={draft}
                  onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Escape') setHeroFocus(false) }} />
                <button aria-label="Buscar"><ArrowRight /></button>
                {heroFocus && draft.trim() && <div className="hero-suggestions">{search(draft).slice(0, 5).map(item =>
                  <button type="button" key={item.id} className="suggestion" onClick={() => { setHeroFocus(false); open(item) }}>
                    <span>{item.name}<small>{byCategory.get(item.category).name}</small></span><ArrowRight size={16} /></button>)}</div>}
              </form>
              <div className="chips hero-chips">{examples.map(example => <button className="chip" key={example} onClick={() => navigate('', example)}>{example}</button>)}</div>
            </div>
          </section>
          <section className="home-section" id="categorias">
            <div className="section-heading"><h2>Explore por categoria</h2><button className="text-button" onClick={() => navigate('', '')}>Todos os {terms.length} termos <ArrowRight /></button></div>
            <div className="category-grid">{[...byCategory.values()].map(({ id, name, Icon, terms: items }) => <button key={id} className="category-card" onClick={() => showCategory(id)}>
              <div><Icon /><span>{items.length} termos</span></div><strong>{name}</strong><small>{items.slice(0, 3).map(item => item.name).join(' · ')}</small></button>)}</div>
          </section>
          <section className="home-section"><div className="section-heading"><h2>Termos em destaque</h2></div>
            <div className="card-grid">{featured.map(id => <Card key={id} term={byId.get(id)} open={open} copy={copy} />)}</div></section>
          <section className="home-section" id="como-usar"><h2>Como usar</h2><ol className="steps">
            <li><Search /><strong>Descreva o que você viu</strong><p>Busque pelo nome ou conte o que aparece na tela.</p></li>
            <li><Play /><strong>Veja o exemplo</strong><p>Abra um termo para ver o componente ou efeito na prática.</p></li>
            <li><Copy /><strong>Copie o prompt</strong><p>Use a frase pronta para pedir o mesmo recurso no seu projeto.</p></li>
          </ol></section>
        </> : <section className="listing">
          <div className="crumb"><button onClick={home}>Início</button><ChevronRight /><span>{category ? byCategory.get(category).name : 'Explorar'}</span></div>
          <h1>{query ? 'Resultados da busca' : category ? byCategory.get(category).name : 'Todos os termos'}</h1>
          <p aria-live="polite">{results.length} {results.length === 1 ? 'termo' : 'termos'} {query && <>para <strong>“{query}”</strong></>}</p>
          <div className="filters">
            <label>Categoria <select value={category} onChange={event => { setCategory(event.target.value); setLimit(24) }}>
              <option value="">Todas</option>{categories.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
            <label>Exemplo <select value={type} onChange={event => { setType(event.target.value); setLimit(24) }}>
              <option value="">Todos</option>{Object.entries(demoNames).map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select></label>
            <label>Dificuldade <select value={level} onChange={event => { setLevel(event.target.value); setLimit(24) }}>
              <option value="">Todas</option>{Object.entries(difficultyNames).map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select></label>
            <label>Ordenar <select value={sort} onChange={event => { setSort(event.target.value); setLimit(24) }}>
              <option value="useful">{query ? 'Relevância' : 'Mais úteis'}</option><option value="az">A–Z</option><option value="category">Por categoria</option></select></label>
          </div>
          {results.length ? <div className="card-grid">{results.slice(0, limit).map(item => <Card key={item.id} term={item} open={open} copy={copy} />)}</div> :
            <Empty onExample={value => navigate('', value)} />}
          {results.length > limit && <button className="load-more" onClick={() => setLimit(limit + 24)}>Mostrar mais termos <ChevronDown /></button>}
        </section>}
        <footer><div><strong>Vibe Code Glossary</strong><p>Glossário visual de webdesign e vibe coding.</p></div>
          <div><a href={git}>GitHub</a><a href={git + '/blob/main/levantamento-completo.md'}>Levantamento e referências</a></div>
        </footer>
      </main>
    </div>
    <AnimatePresence>
      {drawer && <Dialog key="drawer" variant="drawer-dialog" label="Categorias" onClose={() => setDrawer(false)}>
        <div className="drawer-heading"><h2>Categorias</h2><IconButton label="Fechar categorias" onClick={() => setDrawer(false)} data-initial-focus><X /></IconButton></div>
        <nav aria-label="Categorias"><button className="category-link" onClick={() => navigate('', '')}><LayoutGrid /><span>Todos os termos</span><small>{terms.length}</small></button>{categoryLinks}</nav>
        <a href={git} className="drawer-github"><Github size={18} /> GitHub</a>
      </Dialog>}
      {term && <Dialog key="term" variant="term-dialog" label={term.name} onClose={close}>
        <TermDetail key={term.id} term={term} close={close} open={open} selectCategory={showCategory} openSearch={() => setPalette(true)} copy={copy} notice={notice} />
      </Dialog>}
      {palette && <SearchPalette key="palette" onClose={() => setPalette(false)} open={open} showResults={value => {
        if (term) close()
        navigate('', value)
      }} />}
    </AnimatePresence>
    {!term && <Notice notice={notice} />}
  </MotionConfig>
}

function priority(term) {
  const index = featured.indexOf(term.id)
  return index >= 0 ? index : term.demoType === 'reference' ? featured.length + 1 : featured.length
}

createRoot(document.getElementById('root')).render(<App />)
