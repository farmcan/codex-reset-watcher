import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const pi = Math.PI
const key = 'watcher-tile-name'

// Raised lotus, seed pod and pearl band inspired by the Tang paving brick
// https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/t20211116_252175.shtml
// Vertical inscriptions on masonry: https://wlj.nanjing.gov.cn/ztzl/mcq/syyj/201704/t20170419_794962.html
// Original geometry. The relief and metalwork are batched into a single draw.
function carving() {
  const parts = []
  function add(geometry, color, x=0, y=0, z=0, angle=0) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone()
    g.deleteAttribute('uv')
    g.rotateZ(angle).translate(x,y,z)
    const rgb = new T.Color(color), n = g.attributes.position.count
    const colors = new Float32Array(n*3)
    for(let i=0;i<n;i++) rgb.toArray(colors,i*3)
    g.setAttribute('color',new T.BufferAttribute(colors,3))
    parts.push(g)
  }
  const copper = 0xb47c41, gold = 0xf4cc81
  add(new RoundedBoxGeometry(.718,.718,.07,2,.016),0x385555)
  add(new RoundedBoxGeometry(.72,.72,.039,1,.01),copper)
  for(const sign of [-1,1]){
    const rail = new T.BoxGeometry(.663,.009,.01)
    for(let k=0;k<4;k++){
      const a=k*pi/2
      add(rail,gold,.33*Math.cos(a),.33*Math.sin(a),sign*.035,a+pi/2)
    }
  }
  const stud = new T.SphereGeometry(.008,8,5)
  for(const x of [-.29,.29]) for(const y of [-.29,.29]){
    add(new T.BoxGeometry(.034,.034,.005),copper,x,y,.037,pi/4)
    add(stud,gold,x,y,.041)
  }
  const hoop=(r,t,color,z)=>add(new T.TorusGeometry(r,t,6,56),color,0,0,z)
  hoop(.302,.005,copper,.037)
  hoop(.271,.004,0x7c9b91,.036)
  const bead = new T.SphereGeometry(.007,7,4)
  for(let k=0;k<48;k++){
    const a=pi*k/24
    add(bead,k%3===0?gold:0xacc3ad,.286*Math.cos(a),.286*Math.sin(a),.037)
  }
  // Curved profiles with a central rib, cupped sides and a tapered tip.
  function petal(radius,width,height) {
    const vertices=[], indices=[]
    for(let i=0;i<=12;i++) for(let j=0;j<=8;j++){
      const t=i/12, u=j/4-1, arc=Math.sin(pi*t)**.67
      const lift=height*arc*(1-.85*u*u+.19*Math.exp(-24*u*u))
      vertices.push(width*arc*u,.039+(radius-.039)*t,.035+lift)
      const n=i*9+j
      if(i&&j)indices.push(n-10,n-9,n,n-10,n,n-1)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    g.setIndex(indices)
    g.computeVertexNormals()
    return g
  }
  const outer=petal(.26,.061,.022),inner=petal(.23,.062,.036)
  for(let k=0;k<8;k++){
    add(outer,0x6a9488,0,0,0,k*pi/4+pi/8)
    add(inner,0xa4bda5,0,0,0,k*pi/4)
  }
  add(new T.CylinderGeometry(.054,.064,.037,24).rotateX(pi/2),copper,0,0,.055)
  hoop(.057,.006,gold,.073)
  for(let k=0;k<6;k++) add(stud,gold,.031*Math.cos(k*pi/3),.031*Math.sin(k*pi/3),.074)
  add(stud,gold,0,0,.075)
  return new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.12}))
}

function inscription(en) {
  const paper=document.createElement('canvas')
  paper.width=paper.height=512
  const ctx=paper.getContext('2d')
  const field=ctx.createRadialGradient(220,142,16,258,258,355)
  field.addColorStop(0,'#3c5957');field.addColorStop(1,'#172e32')
  ctx.fillStyle=field;ctx.fillRect(0,0,512,512)
  let seed=1429
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<16000;i++){
    ctx.fillStyle=i%2?'#ffffff10':'#08121a20'
    ctx.fillRect(rand()*512,rand()*512,rand()*3+1,rand()*1.5+1)
  }
  ctx.lineWidth=2;ctx.strokeStyle='#cfb076'
  ctx.strokeRect(13,13,486,486)
  for(let i=0;i<4;i++){
    ctx.beginPath();ctx.moveTo(13,78);ctx.lineTo(32,78);ctx.lineTo(32,32)
    ctx.lineTo(78,32);ctx.lineTo(78,13);ctx.stroke()
    ctx.translate(512,0);ctx.rotate(pi/2)
  }
  const serif='"Songti SC","STSong","Noto Serif CJK SC",serif'
  ctx.fillStyle='#bf432d';ctx.fillRect(391,384,53,68)
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle='#ffe4b3';ctx.font='bold 25px '+serif
  ctx.fillText('重',417,406);ctx.fillText('置',417,433)

  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const ink=canvas.getContext('2d')
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  const plaque=new T.Mesh(new T.PlaneGeometry(.644,.644),new T.MeshBasicMaterial({map:texture}))
  plaque.position.z=-.0356
  plaque.rotation.x=pi
  function paint(name) {
    ink.drawImage(paper,0,0)
    ink.textAlign='center';ink.textBaseline='middle'
    const text=name||(en?'Your name':'待君题名')
    const chars=Array.from(text)
    const vertical=/^[\u3400-\u9fff]+$/.test(text)
    const columns=chars.length>4?2:1
    const rows=Math.ceil(chars.length/columns)
    const size=vertical?Math.min(136,344/rows):92
    ink.font='bold '+size+'px '+serif
    ink.shadowColor='#0d2126';ink.shadowBlur=4;ink.shadowOffsetY=-4
    ink.fillStyle=name?'#ffdf92':'#acb7a2'
    if(vertical) chars.forEach((c,i)=>{
      const column=Math.floor(i/rows)
      const x=256+((columns-1)/2-column)*size*1.32
      ink.fillText(c,x,260+size*(i%rows-(rows-1)/2))
    })
    else {
      if(ink.measureText(text).width>406) ink.font='bold '+Math.floor(size*406/ink.measureText(text).width)+'px '+serif
      ink.fillText(text,256,255,410)
    }
    texture.needsUpdate=true
  }
  paint('')
  return {plaque,paint}
}

// Constructed styles keep the modal separate from the dashboard and obey its
// same-origin stylesheet policy. No innerHTML or remote requests for names.
const styles=`
#temple-tile{box-sizing:border-box;position:fixed;inset:auto 0 max(16px,env(safe-area-inset-bottom));margin:0 auto;width:min(440px,94vw);max-width:none;max-height:90dvh;overflow:auto;background:#fff8e9;color:#35241b;padding:14px 18px 13px;border:1px solid #efdcb4;border-radius:16px;box-shadow:0 12px 52px #1a0f0866;font:14px/1.45 system-ui,sans-serif;text-align:left;color-scheme:light}
#temple-tile::backdrop{background:linear-gradient(#110b0714 50%,#130c073b)}
#temple-tile *{box-sizing:border-box}
#temple-tile form{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:9px;align-items:center;margin:0}
#temple-tile strong{grid-column:1/3;font:700 20px/1.3 var(--song,serif);letter-spacing:.04em}
#temple-tile button{font:600 14px/1.2 system-ui,sans-serif;min-height:40px;cursor:pointer;color:#8a3222;background:none;border:0;border-radius:9px;padding:0 8px;white-space:nowrap}
#temple-tile button[data-tile-close]{justify-self:end;min-height:32px;width:38px;color:#634531;font:24px/1 sans-serif}
#temple-tile button[data-tile-save]{background:#a63723;color:#fffbeb;padding:0 17px}
#temple-tile input{width:100%;min-width:0;height:42px;padding:0 11px;border-radius:8px;border:1px solid #d8bf97;background:#fffdf6;color:#35241b;font:16px/1.3 system-ui,sans-serif}
#temple-tile button:disabled{opacity:.46;cursor:default}
#temple-tile :focus-visible{outline:2px solid #97601b;outline-offset:2px}
#temple-tile small{grid-column:1/-1;font-size:12px;color:#70533b}
@media(max-height:560px) and (min-width:461px){#temple-tile{padding:8px 12px;bottom:max(6px,env(safe-area-inset-bottom));width:min(660px,96vw)}#temple-tile form{grid-template-columns:auto minmax(80px,1fr) auto auto auto;gap:6px}#temple-tile strong{grid-column:auto;font-size:16px}#temple-tile button[data-tile-close]{grid-area:1/5}}
@media(max-width:460px){#temple-tile{padding:10px 12px}#temple-tile form{gap:6px}#temple-tile button[data-tile-save]{padding-inline:11px}}
`

function clean(s){
  return Array.from(s.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,12).join('')
}

export function makeTile(scene, app) {
  const en=document.documentElement.lang==='en'
  const t=(zh,english)=>en?english:zh
  const root=new T.Group()
  const {plaque,paint}=inscription(en)
  root.name='lotus-tile'
  root.position.set(1.55,1.04,-3.24)
  root.rotation.x=-pi/2
  root.add(carving(),plaque)
  scene.add(root)
  let dialog, input, save, clear, note, saved='', progress=0, active=false
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const hint=t('只保存在当前浏览器，其他访客看不到。','Only saved in this browser. Other visitors cannot see it.')
  function preview(){
    const name=clean(input.value)
    paint(name)
    save.disabled=!name||name===saved
    clear.disabled=!saved&&!name
    note.textContent=hint
  }
  function store(name){
    try {
      if(name) localStorage.setItem(key,name)
      else localStorage.removeItem(key)
    } catch {
      note.textContent=t('浏览器不允许保存，请检查存储设置。','Storage is blocked. Check your browser settings.')
      return
    }
    saved=input.value=name
    preview()
    note.textContent=name?t('已刻好，仅自己可见。','Inscribed in this browser only.'):t('题名已抹去。','Inscription cleared.')
  }
  function keyboard(){
    const viewport=window.visualViewport
    if(!viewport)return
    const lift=innerHeight-viewport.height-viewport.offsetTop
    dialog.style.bottom=lift>20?(lift+6)+'px':''
    dialog.style.maxHeight=Math.max(90,viewport.height-20)+'px'
  }
  function buildDialog(){
    const sheet=new CSSStyleSheet()
    sheet.replaceSync(styles)
    document.adoptedStyleSheets=[...document.adoptedStyleSheets,sheet]
    dialog=document.createElement('dialog')
    dialog.id='temple-tile'
    dialog.setAttribute('aria-labelledby','tile-heading')
    const form=document.createElement('form')
    dialog.append(form)
    const append=(tag,attrs,text='')=>{
      const el=document.createElement(tag)
      for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v)
      el.textContent=text
      form.append(el)
      return el
    }
    append('strong',{id:'tile-heading'},t('莲纹砖 · 留名','Lotus tile'))
    const dismiss=append('button',{type:'button','data-tile-close':'','aria-label':t('关闭','Close'),autofocus:''},'×')
    input=append('input',{id:'tile-name',type:'text',maxlength:'24',autocomplete:'off',spellcheck:'false',
      placeholder:t('题名，最多 12 字','Name, up to 12 characters'),'aria-label':t('题名','Your name'),'aria-describedby':'tile-note'})
    clear=append('button',{type:'button','data-tile-clear':''},t('抹去','Clear'))
    save=append('button',{type:'submit','data-tile-save':''},t('刻下','Inscribe'))
    note=append('small',{id:'tile-note',role:'status'},hint)
    form.onsubmit=e=>{e.preventDefault();if(!save.disabled)store(clean(input.value))}
    input.oninput=e=>{
      if(e.isComposing)return
      if(Array.from(input.value).length>12)input.value=clean(input.value)
      preview()
    }
    input.oncompositionend=()=>{input.value=clean(input.value);preview()}
    clear.onclick=()=>store('')
    dismiss.onclick=close
    dialog.oncancel=e=>{e.preventDefault();close()}
    dialog.onclose=()=>{if(!dialog.open)close()}
    dialog.onkeydown=dialog.onkeyup=e=>e.stopPropagation()
    dialog.onclick=e=>{
      if(e.target!==dialog)return
      const b=dialog.getBoundingClientRect()
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()
    }
    document.body.append(dialog)
  }
  function open(){
    if(active)return
    if(!dialog)buildDialog()
    try{saved=clean(localStorage.getItem(key)||'')}catch{saved=''}
    input.value=saved
    preview()
    dialog.showModal()
    active=true
    keyboard()
    window.visualViewport?.addEventListener('resize',keyboard)
    window.visualViewport?.addEventListener('scroll',keyboard)
  }
  function close(){
    if(!active)return
    active=false
    window.visualViewport?.removeEventListener('resize',keyboard)
    window.visualViewport?.removeEventListener('scroll',keyboard)
    if(dialog.open)dialog.close()
    input.value=''
    paint(saved)
    app.onTileClose?.()
  }
  function update(dt){
    if(progress===Number(active))return
    progress=reduced.matches?Number(active):T.MathUtils.clamp(progress+(active?1:-1)*dt/.82,0,1)
    const s=progress*progress*(3-2*progress)
    root.position.y=1.04+.38*s+.215*Math.sin(pi*s)
    root.rotation.x=-pi/2-s*(pi/2+Math.atan2(1,.77))
  }
  return {open,update,close}
}
