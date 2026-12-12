import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function FormLab({ term }) {
  const [value, setValue] = useState('')
  const [message, setMessage] = useState('')
  const list = useId()
  const id = term.id
  const kinds = { 'email-input': 'email', 'number-input': 'number', 'date-picker': 'date',
    'time-picker': 'time', 'color-picker': 'color', 'file-upload': 'file', 'otp-input': 'text' }
  const isSelect = id === 'select-dropdown' || id === 'multi-select'
  const hasValidation = ['email-input', 'validation-error-state'].includes(id)
  return <form className="lab-wide lab-form" onSubmit={e => { e.preventDefault(); setMessage('Enviado com sucesso.') }}>
    {isSelect ? <label>Fruta <select multiple={id === 'multi-select'} onChange={e => setValue([...e.target.selectedOptions].map(o => o.value).join(', '))}>
      {['Maçã', 'Banana', 'Uva'].map(option => <option key={option}>{option}</option>)}</select></label> :
      <label>{id === 'search-input-autocomplete' ? 'Pesquisar frutas' : id === 'otp-input' ? 'Código de seis dígitos' :
        hasValidation ? 'E-mail' : id === 'placeholder' ? 'Nome de exemplo' : term.name}
      {id === 'textarea' ? <textarea rows={3} onChange={e => setValue(e.target.value)} /> :
        <input type={hasValidation ? 'email' : kinds[id] ?? 'text'} required={hasValidation}
          autoComplete="off" inputMode={id === 'otp-input' ? 'numeric' : undefined} maxLength={id === 'otp-input' ? 6 : undefined}
          placeholder={id === 'placeholder' ? 'Digite seu nome' : undefined}
          list={id === 'search-input-autocomplete' ? list : undefined}
          onInvalid={() => setMessage('Informe um endereço de e-mail válido.')}
          onChange={e => { setValue(e.target.files?.[0]?.name ?? e.target.value); setMessage('') }} />}
    </label>}
    {id === 'search-input-autocomplete' && <datalist id={list}>{['Maçã', 'Melão', 'Manga', 'Uva'].map(v => <option key={v} value={v} />)}</datalist>}
    {id === 'helper-text' && <p>Use de 3 a 12 caracteres.</p>}
    {hasValidation && <button>Validar e-mail</button>}
    {id === 'color-picker' && <div className="lab-color" style={{ background: value || '#000000' }} />}
    <output aria-live="polite">{message || (value ? 'Valor: ' + value : 'Experimente o controle acima.')}</output>
  </form>
}

function ActionLab({ term, copy }) {
  const [active, setActive] = useState(false)
  const [count, setCount] = useState(0)
  const timer = useRef()
  const id = term.id
  useEffect(() => () => clearTimeout(timer.current), [])
  if (id === 'copy-to-clipboard') return <button onClick={() => copy('Texto da demonstração', 'Texto copiado')}>Copiar texto de exemplo</button>
  if (id === 'loading-button') return <button disabled={active} onClick={() => {
    setActive(true); timer.current = setTimeout(() => { setActive(false); setCount(n => n + 1) }, 800)
  }}>{active ? 'Salvando…' : count ? 'Salvo · repetir' : 'Salvar'}</button>
  if (id === 'double-click') return <><button onDoubleClick={() => setCount(n => n + 1)} onKeyDown={e => {
    if (e.key === 'Enter') setCount(n => n + 1)
  }}>Clique duas vezes ou pressione Enter</button><output>{count} ativações</output></>
  if (id === 'long-press') return <><button onPointerDown={e => {
    e.currentTarget.setPointerCapture(e.pointerId); timer.current = setTimeout(() => setCount(n => n + 1), 500)
  }} onLostPointerCapture={() => clearTimeout(timer.current)} onKeyDown={e => {
    if (e.key === ' ' && !e.repeat) { e.preventDefault(); timer.current = setTimeout(() => setCount(n => n + 1), 500) }
  }} onKeyUp={() => clearTimeout(timer.current)} onBlur={() => clearTimeout(timer.current)}>Segure por meio segundo</button><output>{count} ativações</output></>
  if (id === 'disabled-state') return <><button onClick={() => setActive(!active)}>{active ? 'Bloquear' : 'Liberar'} ação</button>
    <button disabled={!active} onClick={() => setCount(n => n + 1)}>Enviar</button><output>{count} envios</output></>
  if (id === 'hover' || id === 'hover-effect' || id === 'focus-ring' || id === 'button-states') return <div className="lab-row">
    <button className="lab-state">Passe o mouse ou use Tab</button><button className="lab-state">Compare este botão</button></div>
  return <><button aria-pressed={id === 'toggle-button' ? active : undefined} onClick={() => {
    setActive(!active); setCount(n => n + 1)
  }}>{id === 'toggle-button' ? (active ? '★ Favorito' : '☆ Favoritar') : id === 'play-button' ? (active ? 'Pausar' : 'Reproduzir') : 'Clique ou toque'}</button>
    <output>{id === 'play-button' ? (active ? 'Reproduzindo a amostra' : 'Amostra pausada') : count + ' ativações'}</output></>
}

function MenuLab({ term }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState('Início')
  const id = term.id
  const options = id === 'language-switcher' ? ['Português', 'English', 'Español'] :
    id === 'user-menu' ? ['Perfil', 'Preferências', 'Sair'] : ['Início', 'Explorar', 'Conta']
  const collapse = ['hamburger-menu', 'mega-menu', 'user-menu', 'language-switcher'].includes(id)
  return <div className="lab-wide">
    {collapse && <button aria-expanded={open} onClick={() => setOpen(!open)}>{id === 'hamburger-menu' ? '☰ Menu' : id === 'user-menu' ? 'Minha conta' : id === 'language-switcher' ? 'Trocar idioma' : 'Abrir categorias'}</button>}
    {(!collapse || open) && <nav aria-label={term.name} className={'lab-row lab-nav ' + id}>{options.map(option => <button key={option}
      aria-current={selected === option ? 'page' : undefined} onClick={() => { setSelected(option); setOpen(false) }}>{option}</button>)}</nav>}
    <p role="status">Área atual: {selected}</p>
  </div>
}

function StateLab({ term }) {
  const [state, setState] = useState(false)
  const id = term.id
  const config = {
    'cookie-banner': ['Aceitar cookies', 'Preferências salvas.', 'Este site usa cookies opcionais.'],
    'empty-state': ['Adicionar item', 'Primeiro item adicionado.', 'Nada por aqui ainda.'],
    'error-state': ['Tentar novamente', 'Conexão restabelecida.', 'Não foi possível carregar.'],
    'success-state': ['Salvar alterações', '✓ Alterações salvas', 'Existem alterações pendentes.'],
    alert: ['Dispensar aviso', 'Aviso dispensado.', 'Atenção: há uma atualização disponível.'],
    'inline-message': ['Validar', '✓ Campo validado', 'Preencha o campo antes de enviar.'],
    'chat-widget': ['Abrir conversa', 'Olá! Como podemos ajudar?', 'Atendimento disponível'],
    banner: ['Fechar comunicado', 'Comunicado fechado.', 'Novidade: versão 2 disponível.'],
    'announcement-bar': ['Ocultar anúncio', 'Anúncio ocultado.', 'Frete grátis nesta semana.'],
    'close-button': ['Fechar painel ×', 'Painel fechado.', 'Este painel pode ser fechado.']
  }[id]
  return <div className="lab-wide">
    <div className="lab-feedback" data-active={state} role="status">{state ? config[1] : config[2]}</div>
    <button onClick={() => setState(!state)}>{state ? 'Reiniciar exemplo' : config[0]}</button>
  </div>
}

const effects = {
  bounce: { y: [0, -36, 0, -12, 0] }, 'spring-animation': { x: [0, 46, 29, 39, 35, 0] },
  'fade-in-out': { opacity: [1, 0, 1] }, 'slide-in': { x: [-90, 0] },
  'zoom-in-scale': { scale: [.45, 1.25, 1] }, flip: { rotateY: [0, 180, 360] },
  rotate: { rotate: [0, 360] }, shake: { x: [0, -10, 10, -8, 8, 0] },
  'micro-interaction': { scale: [1, .86, 1.15, 1] },
  duration: { x: [0, 55, 0] }, delay: { x: [0, 55, 0] }, easing: { x: [0, 55, 0] }
}
function MotionLab({ term }) {
  const [run, setRun] = useState(0)
  const [speed, setSpeed] = useState(600)
  const reduced = useReducedMotion()
  const timing = ['duration', 'delay', 'easing'].includes(term.id)
  return <div className="lab-wide">
    <div className="lab-motion"><motion.div key={run} className="lab-color"
      animate={run && !reduced ? effects[term.id] : {}}
      transition={{ duration: term.id === 'delay' ? .6 : speed / 1000, delay: term.id === 'delay' ? speed / 1000 : 0,
        ease: term.id === 'easing' && speed < 600 ? 'linear' : 'easeInOut' }}>◆</motion.div></div>
    {timing && <label>{term.id === 'easing' ? (speed < 600 ? 'Linear' : 'Aceleração suave') : speed + ' ms'}
      <input aria-label="Ajustar tempo do efeito" type="range" min={150} max={1200} step={50} value={speed} onChange={e => setSpeed(+e.target.value)} /></label>}
    <button onClick={() => setRun(run + 1)}>Repetir efeito</button>{reduced && run > 0 && <p role="status">Movimento reduzido ativo. Reprodução {run}.</p>}
  </div>
}

function ScrollLab({ term }) {
  const frame = useRef()
  const reduced = useReducedMotion()
  const id = term.id
  return <div className="lab-wide">
    <div className="lab-row">{[0, 1, 2].map(i => <button key={i} onClick={() => frame.current.scrollTo({
      top: i * 150, behavior: reduced || id === 'anchor-link' ? 'instant' : 'smooth'
    })}>{i === 0 ? 'Topo' : 'Seção ' + (i + 1)}</button>)}</div>
    <div className="lab-scroll-frame" tabIndex={0} ref={frame} aria-label="Área de rolagem">
      {id === 'sticky-header' && <div className="sticky-demo">Cabeçalho fixo</div>}
      {[1, 2, 3].map(n => <div key={n} className="lab-scroll-section">Seção {n}</div>)}
    </div>
  </div>
}

const layoutSamples = {
  'grid-layout': { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' },
  'bento-grid': { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' },
  'two-column-layout': { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)' },
  'split-screen-layout': { display: 'grid', gridTemplateColumns: '1fr 1fr' },
  'responsive-design': {}, breakpoint: {}, 'mobile-first': {}, container: {}, 'full-bleed-section': {},
  'visual-hierarchy': {}, alignment: {}, proximity: {}, 'negative-space': {}, whitespace: {},
  'truncate-ellipsis': {}, 'line-clamp': {}, 'text-alignment': {}, 'text-scaling': {}
}
function LayoutLab({ term }) {
  const [size, setSize] = useState(54)
  const id = term.id
  const textDemo = ['truncate-ellipsis', 'line-clamp', 'text-alignment', 'text-scaling', 'visual-hierarchy'].includes(id)
  const responsive = ['responsive-design', 'breakpoint', 'mobile-first'].includes(id)
  const style = responsive ? { gridTemplateColumns: size >= 60 ? 'repeat(3, 1fr)' : '1fr' } : layoutSamples[id]
  return <div className="lab-wide">
    <label>{id === 'text-scaling' || id === 'visual-hierarchy' ? 'Tamanho do texto' : 'Ajuste da amostra'}
      <input type="range" min={28} max={100} value={size} onChange={e => setSize(+e.target.value)} /><output>{size}%</output></label>
    <div className={'lab-layout ' + id} style={{ ...style, '--lab-grid-align': size < 50 ? 'start' : size < 75 ? 'center' : 'end', '--lab-align': size < 50 ? 'left' : size < 75 ? 'center' : 'right', '--lab-gap': size / 4 + 'px', '--lab-font': size / 3 + 'px',
      width: ['text-scaling', 'visual-hierarchy', 'text-alignment', 'alignment', 'proximity', 'negative-space', 'whitespace'].includes(id) ? '100%' : size + '%' }}>
      {textDemo ? <div><strong>Um título que pode ocupar pouco espaço</strong><p>Este texto é comprido de propósito. Mude o controle para observar o resultado em uma área mais estreita.</p></div> :
        ['A', 'B', 'C'].map(n => <span key={n}>{n}</span>)}
    </div>
  </div>
}


const visualStyles = {
  'conic-gradient': n => ({ background: 'conic-gradient(from ' + n * 3.6 + 'deg, #a78bfa, #38bdf8, #f472b6, #a78bfa)' }),
  'mesh-gradient': n => ({ background: 'radial-gradient(at ' + n + '% 30%, #f472b6, transparent 58%), radial-gradient(at 80% 70%, #38bdf8, #4c1d95 75%)' }),
  'gradient-text': n => ({ color: 'transparent', backgroundImage: 'linear-gradient(' + n * 3.6 + 'deg, #8b5cf6, #db2777, #0284c7)', backgroundClip: 'text' }),
  'outline-text': n => ({ color: 'transparent', WebkitTextStroke: Math.max(1, n / 20) + 'px var(--accent)' }),
  'text-shadow': n => ({ textShadow: '2px 3px ' + n / 4 + 'px #8b5cf6' }),
  'inner-shadow': n => ({ boxShadow: 'inset 0 4px ' + n / 3 + 'px #39266a' }),
  'dashed-border': n => ({ border: Math.max(1, n / 14) + 'px dashed var(--accent)' }),
  border: n => ({ border: Math.max(1, n / 14) + 'px solid var(--accent)' }),
  'aspect-ratio': n => ({ aspectRatio: String(.5 + n / 40), width: 'min(180px, 100%)', minHeight: 0 }),
  'clip-path': n => ({ clipPath: 'polygon(0 0, 100% 0, ' + (100 - n / 2) + '% 100%, 0 100%)', background: 'var(--accent-bg)', color: 'white' }),
  mask: n => ({ maskImage: 'linear-gradient(to right, black ' + n + '%, transparent)', background: 'var(--accent-bg)', color: 'white' }),
  'backdrop-blur': n => ({ backdropFilter: 'blur(' + n / 6 + 'px)', background: '#ffffff18', color: 'white' }),
  'glow-neon-effect': n => ({ boxShadow: '0 0 ' + n / 3 + 'px #b95cff, inset 0 0 ' + n / 5 + 'px #b95cff', border: '2px solid #cc92ff' }),
  'grid-dot-background': n => ({ backgroundImage: 'radial-gradient(var(--accent) 1px, transparent 2px)', backgroundSize: (5 + n / 5) + 'px ' + (5 + n / 5) + 'px' }),
  'image-filter': n => ({ filter: 'grayscale(' + n + '%)', background: 'linear-gradient(135deg, #db2777, #38bdf8 50%, #84cc16)' })
}
function VisualLab({ term }) {
  const [value, setValue] = useState(38)
  return <div className="lab-wide"><label>Intensidade ou posição
    <input type="range" min={0} max={100} value={value} onChange={e => setValue(+e.target.value)} /><output>{value}%</output></label>
    <div className={'lab-visual ' + term.id}><div style={visualStyles[term.id](value)}>Amostra</div></div>
  </div>
}

export const expandedDemos = {
  'text-input': FormLab, 'email-input': FormLab, 'number-input': FormLab, textarea: FormLab,
  'select-dropdown': FormLab, 'multi-select': FormLab, 'date-picker': FormLab, 'time-picker': FormLab,
  'color-picker': FormLab, 'file-upload': FormLab, 'search-input-autocomplete': FormLab, placeholder: FormLab,
  label: FormLab, 'helper-text': FormLab, 'validation-error-state': FormLab,
  'copy-to-clipboard': ActionLab, 'loading-button': ActionLab, 'disabled-state': ActionLab, 'toggle-button': ActionLab,
  'double-click': ActionLab, 'long-press': ActionLab, 'click-tap': ActionLab, 'hover': ActionLab, 'hover-effect': ActionLab,
  'focus-ring': ActionLab, 'button-states': ActionLab,
  navbar: MenuLab, 'nav-link': MenuLab, 'hamburger-menu': MenuLab, 'mega-menu': MenuLab, 'user-menu': MenuLab,
  'bottom-navigation': MenuLab, 'language-switcher': MenuLab,
  'cookie-banner': StateLab, 'empty-state': StateLab, 'error-state': StateLab, 'success-state': StateLab,
  alert: StateLab, 'chat-widget': StateLab, banner: StateLab, 'announcement-bar': StateLab, 'close-button': StateLab,
  ...Object.fromEntries(Object.keys(effects).map(id => [id, MotionLab])),
  'sticky-header': ScrollLab, 'anchor-link': ScrollLab, 'smooth-scroll': ScrollLab, 'back-to-top-button': ScrollLab,
  ...Object.fromEntries(Object.keys(layoutSamples).map(id => [id, LayoutLab])),
  ...Object.fromEntries(Object.keys(visualStyles).map(id => [id, VisualLab]))
}
