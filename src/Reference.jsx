
const ink = '#302456'
const paper = '#fff'
const violet = '#6745c6'
const line = '#ded5f4'
const light = '#eee8fc'

const rect = (x,y,w,h,fill,r=5) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'
const escapeXml = text => text.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
const type = (x,y,value,size=13,fill=ink) => '<text x="'+x+'" y="'+y+'" font-family="system-ui, sans-serif" font-size="'+size+'" font-weight="650" fill="'+fill+'">'+escapeXml(value)+'</text>'
const bars = (x,y,widths,fill=line) => widths.map((w,i) => rect(x,y+i*13,w,5,fill,2)).join('')
const button = (x,y,text,w=91) => rect(x,y,w,26,violet,6)+type(x+9,y+17,text,10,paper)
const grid = (columns, rows, x=74, y=72, w=328, h=110, gap=8, masonry=false) =>
  Array.from({length:columns*rows},(_,i) => {
    const cw=(w-(columns-1)*gap)/columns
    const ch=(h-(rows-1)*gap)/rows
    const height=masonry ? ch-(i%3)*11 : ch
    return rect(x+i%columns*(cw+gap),y+Math.floor(i/columns)*(ch+gap),cw,height,i%3===0?violet:line)
  }).join('')

const illustrations = {
  header: () => rect(47,62,386,34,violet)+type(60,83,'Marca',12,paper)+type(262,83,'Início    Serviços    Contato',11,paper)+bars(62,112,[174,130,155]),
  'hero-section': () => rect(47,60,386,125,light)+type(68,105,'Seu próximo projeto',24)+bars(69,116,[184])+button(68,134,'Começar'),
  'open-graph': () => rect(98,66,284,116,light)+rect(109,75,262,47,violet)+type(121,104,'Imagem de compartilhamento',15,paper)+type(121,145,'Título da página',15)+type(121,164,'Descrição e endereço do link',11),
  'deep-link': () => button(65,106,'Abrir pedido',105)+type(192,125,'→',23,violet)+rect(245,68,159,111,light)+type(260,102,'Pedido #204',17)+bars(260,116,[122,96,104]),
  footer: () => bars(67,75,[170,108,133])+rect(47,130,386,54,violet)+type(61,157,'© Estúdio     Sobre     Contato',13,paper),
  sidebar: () => rect(47,61,99,125,violet)+type(60,86,'Menu',13,paper)+bars(60,100,[54,64,39],light)+bars(161,83,[170,98,122]),
  container: () => rect(46,64,388,118,light)+rect(114,64,252,118,paper,0)+type(132,101,'Conteúdo centralizado')+bars(132,115,[170,134]),
  'bento-grid': () => rect(65,70,172,107,violet)+rect(246,70,147,50,line)+rect(246,128,68,49,line)+rect(322,128,71,49,line),
  'masonry-layout': () => grid(3,2,74,68,328,117,8,true),
  'grid-layout': () => grid(3,2),
  'split-screen-layout': () => rect(47,61,193,123,light,0)+rect(240,61,193,123,violet,0)+bars(70,103,[112,89,98])+type(292,128,'Imagem',17,paper),
  'two-column-layout': () => grid(2,1),
  'full-bleed-section': () => rect(47,90,386,65,violet,0)+type(150,127,'De ponta a ponta',18,paper)+bars(74,72,[150])+bars(74,168,[180]),
  'z-index-layering': () => rect(94,86,136,85,line)+rect(160,72,136,85,light)+rect(227,62,136,85,violet)+type(248,109,'Camada 3',16,paper),
  navbar: () => rect(52,79,376,43,light)+type(76,106,'Início      Planos      Sobre      Contato',16)+rect(74,114,43,3,violet),
  'hamburger-menu': () => rect(178,66,124,120,light)+bars(215,105,[50,50,50],violet),
  breadcrumb: () => type(79,117,'Início   ›   Catálogo   ›   Produto',18)+bars(79,132,[262]),
  'bottom-navigation': () => rect(52,139,376,43,violet)+type(79,166,'Início       Buscar       Conta',19,paper)+bars(80,86,[180,130]),
  'search-input-autocomplete': () => rect(92,67,290,34,line)+type(106,89,'Pesquisar por “modal”')+rect(92,107,290,72,light)+type(106,130,'Modal')+type(106,156,'Confirmation dialog'),
  'otp-input': () => Array.from({length:6},(_,i)=>rect(83+i*54,96,44,50,light)+type(99+i*54,128,i<4?String(i+1):'·',20)).join(''),
  'pricing-table': () => ['Básico','Pro','Equipe'].map((name,i)=>rect(61+i*121,68,113,116,i===1?line:light)+type(72+i*121,93,name)+type(72+i*121,119,['R$ 0','R$ 29','R$ 69'][i],18)+button(72+i*121,142,'Escolher',87)).join(''),
  'bar-chart': () => [42,71,54,98,79].map((h,i)=>rect(100+i*60,173-h,34,h,i===3?violet:line,3)).join(''),
  'line-chart': () => '<polyline points="78,165 142,125 209,144 274,91 334,110 399,72" fill="none" stroke="'+violet+'" stroke-width="5" stroke-linejoin="round"/>',
  'area-chart': () => '<polygon points="78,165 142,125 209,144 274,91 334,110 399,72 399,173 78,173" fill="'+line+'" stroke="'+violet+'" stroke-width="2"/>',
  'pie-donut-chart': () => '<circle cx="240" cy="120" r="43" fill="none" stroke="'+line+'" stroke-width="27"/><circle cx="240" cy="120" r="43" fill="none" stroke="'+violet+'" stroke-width="27" stroke-dasharray="140 270" transform="rotate(-90 240 120)"/>',
  'empty-state': () => rect(216,69,48,35,light)+type(180,129,'Nenhum item',17)+button(196,145,'Criar item'),
  'cookie-banner': () => rect(56,128,368,53,light)+type(69,158,'Usamos cookies',14)+button(318,141,'Aceitar'),
  'backdrop-overlay': () => rect(47,61,386,124,'#584971')+bars(66,77,[215,110],line)+rect(155,87,170,75,paper)+type(171,111,'Confirme a ação')+button(171,123,'Confirmar'),
  'drop-cap': () => type(77,145,'A',73,violet)+bars(133,94,[242,210,228,190]),
  'gradient-text': () => '<defs><linearGradient id="g"><stop stop-color="#6745c6"/><stop offset="1" stop-color="#d03b82"/></linearGradient></defs>'+type(93,140,'Texto em degradê',32,'url(#g)'),
  'outline-text': () => '<text x="86" y="140" fill="none" stroke="'+violet+'" stroke-width="1.6" font-family="system-ui" font-size="41" font-weight="800">Texto vazado</text>',
  'focus-ring': () => rect(168,92,144,50,violet,10)+rect(172,96,136,42,paper,8)+rect(177,101,126,32,violet,5)+type(207,122,'Continuar',13,paper),
  '404-page': () => type(198,111,'404',40,violet)+type(152,138,'Página não encontrada',15)+button(196,149,'Voltar'),
  'coming-soon-page': () => type(178,101,'Em breve',24)+type(145,127,'O lançamento está chegando')+button(192,144,'Avise-me'),
  'login-screen': () => rect(121,63,237,119,light)+type(137,88,'Entrar na sua conta',15)+bars(137,101,[194,194],line)+button(137,140,'Entrar'),
  'landing-page': () => rect(47,61,386,124,light)+type(66,105,'Organize seu trabalho',24)+button(67,129,'Começar')+grid(2,2,299,81,108,81)
}

const categoryIllustrations = {
  'estrutura-e-layout': term => type(65,92,term.name,16)+grid(3,1,65,108,350,60),
  navegacao: term => rect(60,72,360,37,light)+type(70,95,'Início     Explorar     Conta')+type(73,145,term.name,17),
  'botoes-e-acoes': term => button(83,107,'Continuar',110)+rect(207,107,190,26,light)+type(216,125,term.name,12),
  'formularios-e-inputs': term => type(92,91,term.name,16)+rect(92,103,296,35,light)+type(104,126,'Preencha este campo',12)+bars(92,149,[176]),
  'componentes-de-conteudo': term => rect(75,69,330,112,light)+type(90,101,term.name,17)+bars(90,115,[235,190],violet),
  'feedback-estados-e-overlays': term => rect(78,93,324,53,light)+type(93,124,term.name,16),
  cores: term => [violet,'#9a7fe4','#cbb9f3','#f7eafc'].map((color,i)=>rect(66+i*87,102,80,55,color)).join('')+type(67,90,term.name,16),
  tipografia: term => type(80,127,'Aa',47,violet)+type(163,113,term.name,19)+bars(165,126,[177,140]),
  'forma-borda-e-espacamento': term => rect(63,88,354,72,light)+rect(81,102,94,43,violet,12)+type(190,130,term.name,17),
  'icones-emojis-e-midia': term => rect(82,86,65,65,light)+type(102,127,'✦',27,violet)+type(164,124,term.name,17),
  'efeitos-e-estilos-visuais': term => rect(68,72,344,100,light)+rect(105,91,270,61,line,10)+type(121,126,term.name,18),
  'animacoes-e-transicoes': term => type(78,98,term.name,17)+bars(79,132,[320],violet)+[80,185,291,397].map(x=>'<circle cx="'+x+'" cy="134" r="7" fill="'+violet+'"/>').join(''),
  'interacoes-e-gestos': term => rect(80,86,94,58,light)+type(100,120,'Ação',15)+type(187,120,'→  '+term.name,17),
  'responsivo-e-acessibilidade-visual': term => rect(71,85,338,65,light)+type(89,124,term.name,17),
  'design-web-e-mobile': term => rect(73,69,334,111,light)+type(88,96,term.name,16)+bars(90,115,[185,138,158])+rect(306,108,79,55,violet),
  'padroes-de-pagina-e-funcoes': term => type(68,94,term.name,18)+grid(3,1,68,108,344,56)
}

export default function Reference({ term }) {
  const illustration = illustrations[term.id] ?? categoryIllustrations[term.category]
  const source = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 210">'+rect(0,0,480,210,light,0)+
    rect(46,28,388,162,paper,10)+rect(46,28,388,25,line,7)+
    [58,69,80].map(x=>'<circle cx="'+x+'" cy="40" r="2.5" fill="'+violet+'"/>').join('')+
    illustration(term)+'</svg>'
  return <figure className="reference">
    <img src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source)} alt={'Ilustração de ' + term.name} />
    <figcaption><strong>O que observar.</strong> {term.short}{term.referenceReason && <p>{term.referenceReason}</p>}</figcaption>
  </figure>
}
