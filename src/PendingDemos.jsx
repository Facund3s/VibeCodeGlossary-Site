import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { Grid2X2, List, Pause, Play } from 'lucide-react'

function FloatingLabel() {
  return <div className="lab-pair">
    <div><strong>Rótulo flutuante</strong><label className="lab-float">
      <input type="email" placeholder=" " autoComplete="off" /><span>E-mail</span>
    </label></div>
    <div><strong>Placeholder</strong><label className="lab-float">
      <input type="email" aria-label="E-mail com placeholder" placeholder="E-mail" autoComplete="off" />
    </label></div>
  </div>
}

const cards = ['Montanha', 'Oceano', 'Deserto']
function SharedElement() {
  const [selected, setSelected] = useState(null)
  const id = useId()
  const reduced = useReducedMotion()
  return <LayoutGroup id={id}><div className="lab-wide">
    <AnimatePresence initial={false}>
      {selected === null ? <div className="lab-row" key="grid">{cards.map((name, i) =>
        <motion.button layoutId={reduced ? undefined : name} className={'lab-tile tile-' + i} key={name} onClick={() => setSelected(i)}>{name}</motion.button>)}</div> :
        <motion.div layoutId={reduced ? undefined : cards[selected]} className={'lab-tile lab-detail tile-' + selected} key="detail">
          <strong>{cards[selected]}</strong><p>O cartão agora ocupa a área de detalhe.</p>
          <button onClick={() => setSelected(null)}>Voltar à grade</button>
        </motion.div>}
    </AnimatePresence>
  </div></LayoutGroup>
}

function BlurTransition() {
  const [playing, setPlaying] = useState(false)
  const reduced = useReducedMotion()
  const icon = playing ? <Pause /> : <Play />
  return <div className="lab-wide"><div className="lab-pair">
    <div><strong>Com desfoque</strong><div className="lab-icon"><AnimatePresence mode="wait" initial={false}>
      <motion.span key={String(playing)} initial={{ filter: reduced ? 'none' : 'blur(9px)' }}
        animate={{ filter: 'blur(0px)' }} exit={{ filter: reduced ? 'none' : 'blur(9px)' }}
        transition={{ duration: reduced ? 0 : .17 }}>{icon}</motion.span>
    </AnimatePresence></div></div>
    <div><strong>Troca direta</strong><div className="lab-icon">{icon}</div></div>
  </div><button onClick={() => setPlaying(!playing)}>{playing ? 'Pausar' : 'Reproduzir'}</button></div>
}

function Overscroll() {
  const [offset, setOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const drag = useRef(null)
  const timer = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => () => clearTimeout(timer.current), [])
  function beyond(el, delta) {
    return (delta < 0 && el.scrollTop <= 0) || (delta > 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 1)
  }
  function wheel(event) {
    if (!beyond(event.currentTarget, event.deltaY)) return
    setOffset(value => Math.max(-45, Math.min(45, value - event.deltaY * .3)))
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOffset(0), 130)
  }
  return <div className="lab-wide"><p>Role até o fim e continue rolando ou arrastando.</p>
    <div className="lab-overscroll" tabIndex={0} aria-label="Lista elástica" onWheel={wheel}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = e.clientY; setDragging(true) }}
      onPointerMove={e => {
        if (drag.current === null) return
        const delta = drag.current - e.clientY
        drag.current = e.clientY
        if (beyond(e.currentTarget, delta)) setOffset(v => Math.max(-45, Math.min(45, v - delta * .4)))
        else { e.currentTarget.scrollTop += delta; setOffset(0) }
      }}
      onLostPointerCapture={() => { drag.current = null; setDragging(false); setOffset(0) }}
      onKeyDown={e => {
        const delta = e.key === 'ArrowDown' ? 30 : e.key === 'ArrowUp' ? -30 : 0
        if (delta && beyond(e.currentTarget, delta)) { e.preventDefault(); wheel({ ...e, currentTarget: e.currentTarget, deltaY: delta }) }
      }}>
      <div style={{ transform: reduced ? undefined : 'translateY(' + offset + 'px)',
        transition: dragging || reduced ? 'none' : 'transform 220ms cubic-bezier(.2,.8,.2,1)' }}>
        {Array.from({ length: 10 }, (_, i) => <div key={i}>Item {i + 1}</div>)}
      </div>
    </div>
  </div>
}

function MenuTrial({ slow }) {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  return <div><strong>{slow ? 'Abertura em 900 ms' : 'Abertura imediata'}</strong>
    <button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Fechar' : 'Abrir'} menu {slow ? 'lento' : 'rápido'}</button>
    <div className="lab-menu-slot"><AnimatePresence>
      {open && <motion.ul initial={{ opacity: slow && !reduced ? 0 : 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: slow && !reduced ? .9 : 0 }}><li>Editar</li><li>Duplicar</li><li>Compartilhar</li></motion.ul>}
    </AnimatePresence></div></div>
}
function FrequentUse() {
  return <div className="lab-pair"><MenuTrial slow /><MenuTrial /></div>
}

function Fitts() {
  const start = useRef(0)
  const [round, setRound] = useState(null)
  const [results, setResults] = useState({})
  return <div className="lab-wide"><div className="lab-row">
    {['Grande e perto', 'Pequeno e longe'].map((name, i) => <button key={name} onClick={() => { start.current = performance.now(); setRound(i) }}>{name}</button>)}
  </div><div className="lab-target-field">{round !== null && <button
    className={'lab-target target-' + round} aria-label="Acertar alvo" onClick={() => {
      setResults({ ...results, [round]: Math.round(performance.now() - start.current) }); setRound(null)
    }}>●</button>}</div>
    <p role="status">Grande e perto: {results[0] ?? '—'} ms · Pequeno e longe: {results[1] ?? '—'} ms</p>
  </div>
}

const choices = ['Editar', 'Duplicar', 'Mover', 'Arquivar', 'Exportar', 'Imprimir', 'Enviar', 'Salvar', 'Marcar', 'Filtrar', 'Copiar', 'Renomear']
function ChoiceTrial({ count }) {
  const [started, setStarted] = useState(false)
  const [result, setResult] = useState(null)
  const start = useRef(0)
  const labels = count === 4 ? ['Salvar', ...choices.slice(0, 3)] : choices
  return <div><strong>{count} opções</strong>
    <button onClick={() => { start.current = performance.now(); setStarted(true); setResult(null) }}>Encontrar Salvar ({count})</button>
    {started && <div className="lab-row">{labels.map(label => <button key={label} data-highlight={count === 4 && label === 'Salvar'} onClick={() => {
      if (label === 'Salvar') { setResult(Math.round(performance.now() - start.current)); setStarted(false) }
    }}>{label}</button>)}</div>}
    {result !== null && <p role="status">Escolha em {result} ms</p>}</div>
}
function Hick() {
  return <div className="lab-pair"><ChoiceTrial count={12} /><ChoiceTrial count={4} /></div>
}

function Doherty() {
  const [complete, setComplete] = useState(null)
  const [busy, setBusy] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  return <div className="lab-wide"><div className="lab-row">
    {[100, 400, 900].map(delay => <button key={delay} aria-disabled={busy} onClick={() => {
      if (busy) return
      setBusy(true); setComplete(null)
      timer.current = setTimeout(() => { setComplete(delay); setBusy(false) }, delay)
    }}>{delay} ms</button>)}
  </div><p role="status">{complete ? 'Resposta após ' + complete + ' ms' : 'Compare quanto tempo cada ação leva para responder.'}</p></div>
}

function Segments({ labels, icons, selected, onChange }) {
  return <div className="lab-segments" style={{ '--segments': labels.length, '--segment': selected }} role="group" aria-label={icons ? 'Formato da lista' : 'Período'}>
    {labels.map((label, i) => <button key={label} aria-label={label} aria-pressed={i === selected} onClick={() => onChange(i)}>
      {icons ? icons[i] : label}</button>)}
  </div>
}
function SegmentedControl() {
  const [period, setPeriod] = useState(0)
  const [view, setView] = useState(0)
  return <div className="lab-wide">
    <Segments labels={['Dia', 'Semana', 'Mês']} selected={period} onChange={setPeriod} />
    <p role="status">{['Hoje: 2 eventos', 'Esta semana: 7 eventos', 'Este mês: 21 eventos'][period]}</p>
    <Segments labels={['Lista', 'Grade']} icons={[<List />, <Grid2X2 />]} selected={view} onChange={setView} />
    <div className={'lab-agenda view-' + view}>{['Reunião', 'Revisão', 'Entrega'].map(item => <span key={item}>{item}</span>)}</div>
  </div>
}

export const pendingDemos = {
  'floating-label': FloatingLabel,
  'shared-element-transition': SharedElement,
  'blur-transition': BlurTransition,
  'overscroll-rubber-band-scrolling': Overscroll,
  'frequent-use-animation-rule': FrequentUse,
  'fitts-law': Fitts,
  'hick-law': Hick,
  'doherty-threshold': Doherty,
  'segmented-control': SegmentedControl
}
