
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Bell, Heart, Star, Plus, Search, Eye, Copy } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import Reference from './Reference'
import { pendingDemos } from './PendingDemos'
import { expandedDemos } from './ExpandedDemos'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const slides = ['Primeiro cartão', 'Segundo cartão', 'Terceiro cartão']
const words = ['Visão geral', 'Detalhes', 'Atividade']

function Interactive({ term, openSearch, copy }) {
  const [active, setActive] = useState(false)
  const [value, setValue] = useState(0)
  const [choice, setChoice] = useState('')
  const box = useRef(null)
  const flash = useRef()
  useEffect(() => () => clearTimeout(flash.current), [])
  function notify() {
    clearTimeout(flash.current)
    setActive(true)
    flash.current = setTimeout(() => setActive(false), 2600)
  }
  const increment = delta => setValue(current => (current + delta + slides.length) % slides.length)

  switch (term.id) {
    case 'modal':
    case 'confirmation-dialog':
    case 'drawer-offcanvas':
    case 'bottom-sheet':
      return <><button onClick={() => box.current.showModal()}>Abrir exemplo</button>
        <dialog ref={box} className={'demo-dialog ' + term.id} onClick={event => {
          if (event.target === event.currentTarget) box.current.close()
        }}><form method="dialog"><strong>{term.id === 'confirmation-dialog' ? 'Excluir rascunho?' : term.name}</strong>
          <p>{term.short}</p><button value="cancel">Fechar</button>{term.id === 'confirmation-dialog' && <button value="confirm">Confirmar</button>}
        </form></dialog></>
    case 'toast':
    case 'snackbar':
      return <><button onClick={notify}>Salvar alteração</button><div className="demo-toast" role="status">
        {active && <>Alteração salva! {term.id === 'snackbar' && <button onClick={() => setActive(false)}>Desfazer</button>}</>}
      </div></>
    case 'accordion':
      return <div className="demo-list">{words.map(word => <details key={word} name="demo-accordion"><summary>{word}</summary>
        <p>O conteúdo fica aqui e aparece quando você expande este item.</p></details>)}</div>
    case 'dropdown-menu':
    case 'popover':
      return <div className="demo-anchor"><button aria-expanded={active} onClick={() => setActive(!active)}>
        {term.id === 'popover' ? 'Informações da conta' : 'Opções ▾'}</button>
        {active && <div className="demo-pop">{term.id === 'popover' ? <p><strong>Conta de demonstração</strong><br/>Seu plano é gratuito.</p> :
          words.map(word => <button key={word} onClick={() => { setChoice(word); setActive(false) }}>{word}</button>)}</div>}
        {choice && <p role="status">{choice}</p>}</div>
    case 'tooltip':
      return <span className="demo-tip"><button aria-label="Mais informações" aria-describedby="demo-tooltip">?</button>
        <span id="demo-tooltip" role="tooltip">Mais informações sobre este campo</span></span>
    case 'tabs':
      return <div className="demo-list"><div role="tablist" aria-label="Seções de exemplo" className="demo-row">
        {words.map((word, index) => <button key={word} role="tab" id={'demo-tab-' + index} aria-controls="demo-panel"
          aria-selected={value === index} tabIndex={value === index ? 0 : -1}
          onClick={() => setValue(index)} onKeyDown={event => {
            if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
            event.preventDefault()
            const next = (index + (event.key === 'ArrowRight' ? 1 : 2)) % 3
            setValue(next)
            document.getElementById('demo-tab-' + next).focus()
          }}>{word}</button>)}</div>
        <p id="demo-panel" role="tabpanel" aria-labelledby={'demo-tab-' + value}>{['Resumo da conta', 'Preferências da conta', 'Última atividade: agora'][value]}</p></div>
    case 'toggle-switch':
    case 'pricing-toggle':
      return <><button className="switch" role="switch" aria-label={term.name} aria-checked={active} onClick={() => setActive(!active)}><i /></button>
        <strong>{term.id === 'pricing-toggle' ? (active ? 'R$ 190 por ano' : 'R$ 19 por mês') : (active ? 'Ativado' : 'Desativado')}</strong></>
    case 'checkbox':
      return <div className="demo-row">{['Novidades', 'Atualizações'].map(label => <label key={label}><input type="checkbox" /> {label}</label>)}</div>
    case 'radio-button':
      return <div className="demo-row">{['Claro', 'Escuro'].map(label => <label key={label}><input name="demo-radio" type="radio" /> {label}</label>)}</div>
    case 'carousel-slider':
      return <div className="demo-list"><div className={'slide slide-' + value} role="status">{slides[value]}</div>
        <div className="demo-row"><button aria-label="Slide anterior" onClick={() => increment(-1)}><ChevronLeft /></button>
          <span>{value + 1} / {slides.length}</span><button aria-label="Próximo slide" onClick={() => increment(1)}><ChevronRight /></button></div></div>
    case 'command-palette':
      return <button onClick={openSearch}><Search /> Abrir a busca do glossário</button>
    case 'range-slider':
      return <label>Volume <input type="range" value={value} onChange={e => setValue(+e.target.value)} /> <output>{value}%</output></label>
    case 'password-input':
      return <div className="demo-row"><input aria-label="Senha de exemplo" type={active ? 'text' : 'password'} defaultValue="senha-de-exemplo" />
        <button aria-pressed={active} aria-label={active ? 'Ocultar senha' : 'Mostrar senha'} onClick={() => setActive(!active)}><Eye /></button></div>
    case 'quantity-stepper':
      return <div className="demo-row"><button aria-label="Diminuir quantidade" disabled={!value} onClick={() => setValue(value - 1)}>−</button>
        <output>{value}</output><button aria-label="Aumentar quantidade" onClick={() => setValue(value + 1)}><Plus /></button></div>
    case 'rating-input':
      return <div className="demo-row">{[1, 2, 3, 4, 5].map(n => <button key={n} aria-label={n + ' de 5 estrelas'} aria-pressed={value === n} onClick={() => setValue(n)}>
        <Star fill={n <= value ? 'currentColor' : 'none'} /></button>)}</div>
    case 'progress-bar':
      return <><progress aria-label="Progresso de exemplo" value={value} max="100" /><output>{value}%</output>
        <button onClick={() => setValue(value === 100 ? 0 : value + 20)}>{value === 100 ? 'Recomeçar' : 'Avançar'}</button></>
    case 'notification-badge':
      return <div className="demo-row"><div className="badge-demo"><Bell />{value > 0 && <b>{value}</b>}</div>
        <button onClick={() => setValue(value + 1)}>Nova notificação</button><button onClick={() => setValue(0)}>Limpar</button></div>
    case 'copy-button':
      return <button onClick={() => copy('Exemplo de texto', 'Texto copiado')}><Copy /> Copiar texto de exemplo</button>
    case 'pagination':
      return <div className="demo-list"><p role="status">Conteúdo da página {value + 1}</p><div className="demo-row">
        {[0, 1, 2].map(n => <button key={n} aria-current={value === n ? 'page' : undefined} onClick={() => setValue(n)}>{n + 1}</button>)}</div></div>
    default:
      return null
  }
}

function Loop({ id, reduced }) {
  const [paused, setPaused] = useState(Boolean(reduced))
  const [run, setRun] = useState(0)
  const [number, setNumber] = useState(0)
  useEffect(() => {
    if (id !== 'counter-animation' || paused) return
    const clock = setInterval(() => setNumber(n => (n + 2) % 102), 35)
    return () => clearInterval(clock)
  }, [id, paused, run])
  const content = { marquee: '✦ DESIGN     ✦ WEB     ✦ INTERFACE', 'typewriter-effect': 'Olá, mundo!', 'counter-animation': number,
    pulse: <Heart />, 'loading-spinner': '', shimmer: '', 'gradient-animation': 'Degradê animado', 'skeleton-loader': <><i/><i/><i/></> }
  return <><div key={run} className={'loop ' + id} data-running={!paused} style={{ '--play': paused ? 'paused' : 'running' }}>
    <div>{content[id]}</div></div><div className="demo-row"><button onClick={() => setPaused(!paused)}>{paused ? 'Reproduzir' : 'Pausar'}</button>
    <button onClick={() => { setNumber(0); setRun(run + 1); setPaused(false) }}>Repetir</button></div></>
}

function ScrollDemo({ id, reduced }) {
  const frame = useRef(null)
  const effect = useRef(null)
  const [section, setSection] = useState(1)
  useLayoutEffect(() => {
    if (reduced || ['sticky', 'scrollspy'].includes(id)) return
    const context = gsap.context(() => {
      const scroller = frame.current
      const horizontal = id === 'horizontal-scroll'
      gsap.fromTo(effect.current, {
        x: horizontal ? 0 : undefined, y: id === 'parallax' ? -65 : id === 'scroll-trigger' ? 26 : 0,
        opacity: id === 'scroll-trigger' ? 0 : 1, scale: id === 'scroll-linked' ? .5 : 1
      }, {
        x: horizontal ? () => Math.min(0, scroller.clientWidth - 24 - effect.current.scrollWidth) : 0,
        y: id === 'parallax' ? 65 : 0, opacity: 1, scale: 1,
        scrollTrigger: { scroller, trigger: horizontal ? frame.current.querySelector('.scroll-panel') : effect.current,
          start: horizontal ? 'top top' : 'top bottom', end: horizontal ? 'bottom top' : 'bottom center',
          scrub: id !== 'scroll-trigger', toggleActions: 'play none none reverse', invalidateOnRefresh: true }
      })
    }, frame)
    return () => context.revert()
  }, [id, reduced])
  return <div className="demo-list"><div className="browser-bar">● ● ● <span>Role dentro desta janela</span></div>
    <div ref={frame} tabIndex={0} aria-label="Mini página rolável" className={'scroll-frame ' + id}
      onScroll={event => { if (id === 'scrollspy') setSection(Math.min(3, Math.floor((event.currentTarget.scrollTop + 60) / 180) + 1)) }}>
      {id === 'sticky' && <div className="sticky-demo">Cabeçalho preso ao topo</div>}
      {id === 'scrollspy' && <div className="sticky-demo" aria-label="Seção atual">{[1, 2, 3].map(n => <span key={n} aria-current={section === n ? 'true' : undefined}>Seção {n}</span>)}</div>}
      <div className="scroll-panel">Seção 1 <span>↓</span></div>
      <div className="scroll-panel">{id === 'horizontal-scroll' ?
        <div className="scroll-track" ref={effect}>{slides.map(slide => <div key={slide}>{slide}</div>)}</div> :
        <div className="scroll-object" ref={effect}>{id === 'parallax' ? 'Camada em movimento' : 'Seção 2'}</div>}</div>
      <div className="scroll-panel">Seção 3</div>
    </div></div>
}

const controls = {
  'border-radius': ['Raio', 0, 80, 16, 'px'], 'font-weight': ['Peso', 100, 900, 600, '', 100],
  'line-height': ['Altura da linha', 14, 48, 24, 'px'], 'letter-spacing': ['Espaço entre letras', 0, 12, 1, 'px'],
  'shadow-elevation': ['Desfoque da sombra', 0, 60, 18, 'px'], padding: ['Espaço interno', 0, 45, 12, 'px'],
  margin: ['Espaço externo', 0, 45, 12, 'px'], gap: ['Espaço entre itens', 0, 40, 10, 'px'],
  'opacity-transparency': ['Opacidade', 0, 100, 60, '%']
}

export function promptFor(term, settings) {
  if (!settings || term.demoType !== 'playground') return term.promptExample
  const control = controls[term.id]
  const parameter = control ? control[0] + ' de ' + settings.value + control[4] :
    (term.id === 'primary-color' ? settings.color : settings.color + ' e ' + settings.end)
  return term.promptExample + '\nNo exemplo, use ' + parameter + '.'
}

function Playground({ id, onSettings }) {
  const control = controls[id]
  const [value, setValue] = useState(control?.[3] ?? 0)
  const [color, setColor] = useState('#7054ce')
  const [end, setEnd] = useState('#ed9bbc')
  useEffect(() => { onSettings({ value, color, end }) }, [value, color, end, onSettings])
  const styles = {
    'border-radius': { borderRadius: value }, 'font-weight': { fontWeight: value }, 'line-height': { lineHeight: value + 'px' },
    'letter-spacing': { letterSpacing: value }, 'shadow-elevation': { boxShadow: '0 8px ' + value + 'px #190b4e99' },
    padding: { padding: value }, margin: { margin: value }, gap: { gap: value },
    'opacity-transparency': { opacity: value / 100 }, 'primary-color': { background: color },
    'linear-gradient': { background: 'linear-gradient(130deg, ' + color + ', ' + end + ')' },
    'radial-gradient': { background: 'radial-gradient(circle, ' + color + ', ' + end + ')' }
  }
  return <><div className="playground-wrap"><div className={'playground-sample ' + id} style={styles[id]}>
    {id === 'gap' ? <><i/><i/><i/></> : id === 'line-height' ? <>Linha de texto<br/>Linha de texto</> : 'Amostra'}
  </div></div><div className="demo-row">{control ?
    <label>{control[0]} <input type="range" min={control[1]} max={control[2]} step={control[5] ?? 1} value={value} onChange={e => setValue(+e.target.value)} />
      <output>{value}{control[4]}</output></label> : <>
      <label>{id === 'primary-color' ? 'Cor principal' : 'Cor inicial'} <input type="color" value={color} onChange={e => setColor(e.target.value)} /></label>
      {id !== 'primary-color' && <label>Cor final <input type="color" value={end} onChange={e => setEnd(e.target.value)} /></label>}</>}</div></>
}

const comparisons = [
  ['glassmorphism', 'neumorphism', 'claymorphism', 'neo-brutalism', 'flat-design'],
  ['outline-icon', 'filled-icon', 'duotone-icon'],
  ['sharp-corners', 'rounded-corners', 'pill-shape', 'squircle', 'circle-shape'],
  ['pill-button', 'primary-button', 'secondary-button', 'ghost-button', 'outline-button'],
  ['serif-font', 'sans-serif-font', 'monospace-font']
]

export function Sample({ id }) {
  return <div className={'sample ' + id}>{id.endsWith('-icon') ?
    <Heart fill={id === 'outline-icon' ? 'none' : id === 'filled-icon' ? 'currentColor' : '#cbafff'} /> :
    id.endsWith('-font') ? 'Aa' : id.endsWith('-button') ? 'Começar' : <i />}</div>
}

export default function Demo({ term, terms, onSettings, ...props }) {
  const reduced = useReducedMotion()
  if (term.demoType === 'reference') return <Reference term={term} />
  const Component = pendingDemos[term.id] ?? expandedDemos[term.id]
  if (Component) return <div className={'demo-stage demo-' + term.demoType}><Component term={term} {...props} /></div>
  return <div className={'demo-stage demo-' + term.demoType}>
    {term.demoType === 'interactive' && <Interactive term={term} {...props} />}
    {term.demoType === 'loop' && <Loop id={term.id} reduced={reduced} />}
    {term.demoType === 'scroll' && <ScrollDemo id={term.id} reduced={reduced} />}
    {term.demoType === 'playground' && <Playground id={term.id} onSettings={onSettings} />}
    {term.demoType === 'comparison' && <div className="comparisons">
      {comparisons.find(group => group.includes(term.id)).map(id => <div key={id} data-current={id === term.id}>
        <Sample id={id} /><span>{terms.get(id).name}</span></div>)}</div>}
  </div>
}
