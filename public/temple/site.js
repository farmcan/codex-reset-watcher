import {offerIncense} from '../engagement.js?v=temple-2'
// Progressive layer over the existing bilingual dashboard. Nothing here writes quota.
const $ = (sel, root = document) => root.querySelector(sel)
const en = document.documentElement.lang === 'en'
const t = (zh, english) => en ? english : zh
const root = en ? '../' : ''
const titles = {
  wish: t('大殿 · 敲木鱼','Main Hall · Wooden fish'), subscribe: t('钟楼 · 接收提醒','Bell Tower · Alerts'),
  history: t('藏经阁 · 历史记录','Archive · Reset history'), signals: t('天机阁 · 重置动态','Observatory · Updates'),
  system: t('长明灯 · 运行状态','Lantern · Service health'), sources: t('消息来源','Sources'),
  pedal: t('签筒 · 抽个任务','Luck draw · Task ideas'), menu: t('寺院导览','Temple guide'),
  cat: t('祈福树 · 找猫住持','Wish tree · Meet the cat'), quota: t('功德簿 · 个人额度','Ledger · Personal quota')
}
const paths = {
  wish:'M4 18C0 10 7 6 13 8s8 6 6 10s-13 4-15 0ZM3 14l8 1 1-2 2 1-1 2M10 6l3-3 3 2-3 4M15 6l7 5',
  subscribe:'M4 17h16l-2-3V9a6 6 0 0 0-12 0v5ZM10 20q2 3 4 0M12 3V1',
  signals:'M4 5h16v15H4zM8 9h8M8 13h8M8 17h4M8 3v4M16 3v4',
  quota:'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3zM12 6v15M16 9h2M16 13h2M6 9h2M6 13h2',
  history:'M4 10a8.5 8.5 0 1 1 1.5 7M2 6l2 4 4-2M12 7v6l3 2',
  pedal:'M6 10h12l-1 11H7zM8 10 5 4l3-1 3 7M12 10l3-8 3 1-3 7M9 15h6M11 18h2',
  menu:'M3 6h18M3 12h18M3 18h18', close:'M5 5l14 14M5 19 19 5',next:'M9 5l7 7-7 7',
  swap:'M3 7h17l-4-4m5 14H4l4 4', on:'M2 9h4l5-5v16l-5-5H2zM15 8q4 4 0 8M18 5q7 7 0 14',
  off:'M2 9h4l5-5v16l-5-5H2zM16 9l6 6m0-6-6 6',stop:'M8 5v14m8-14v14',play:'M6 4v16l13-8Z',
  roof:'M2 8q3 3 10-5 7 8 10 5-1 5-10 5T2 8ZM3 15q9 4 18 0M6 12v7m12-7v7M3 20h18',
  home:'M12 3l9 9h-3v8H6v-8H3zM10 20v-5h4v5',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  system:'M12 2v3M4 7h16l-2-2H6zM6 7v9h12V7M4 18h16M12 18v4M12 10v3',
  sources:'M12 20V8M9 16h6M8 6q-5 4 0 8m8-8q5 4 0 8M5 3q-8 7 0 14M19 3q8 7 0 14',
  cat:'M3 13V4l6 3h6l6-3v9c0 10-18 10-18 0ZM8 12v1m8-1v1m-5 2h2'
}
const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[key]+'"/></svg>'
const jump = (key, label=titles[key]) => '<button data-open="'+key+'">'+icon(key)+'<span>'+label+'</span></button>'
const ctl = (key, name, title) => '<button data-act="'+key+'" title="'+title+'" aria-label="'+title+'">'+icon(name)+'</button>'
const edition = new URLSearchParams(location.search).get('view')
function chooseTemple(){
  let preference
  try{
    preference=localStorage.getItem('watcher-view')
    if(['temple','classic'].includes(edition)) localStorage.setItem('watcher-view',edition)
  }catch{ /* explicit links also work without storage */ }
  return (edition || preference) !== 'classic'
}
function bindSwitch(link,value){
  // A user can leave the destination before its deferred modules finish loading.
  // Persist on the original click as well as when opening an explicit URL.
  link.addEventListener('click',()=>{
    try{localStorage.setItem('watcher-view',value)}catch{}
  })

  const url = new URL(location.href)
  url.searchParams.set('view',value)
  url.hash=''
  link.href=url.href
}
bindSwitch($('#enter-temple'),'temple')
if(chooseTemple()) mount()
else document.documentElement.classList.add('classic')

function mount(){
  const app=document.createElement('div')
  app.id='monastery'
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let quiet=false, paused=reduced, world, module3d, fish, ctx, focusKey='', saved=[], lastConfirmation, nextIdea=-1
  try{quiet=localStorage.getItem('watcher-muted')==='yes'}catch{}
  app.innerHTML=`
    <div class="garden">
      <canvas class="sky" aria-hidden="true"></canvas><canvas class="courtyard" aria-hidden="true"></canvas>
      <div class="pins">
        ${jump('subscribe',t('钟楼','Bell Tower'))}
        ${jump('wish',t('敲木鱼','Wooden fish'))}
        ${jump('history',t('藏经阁','Archive'))}
      </div>
    </div>
    <div class="temple-top">
      <button class="identity" data-open="cat"><img alt="" src="${root}brand-${en?'en':'zh'}.png"><span>${t('Codex 重置雷达','Codex Reset Watcher')}</span></button>
      <div class="temple-actions">
        ${ctl('audio','on',t('开关音效','Toggle sound'))}${ctl('pause','stop',t('暂停或继续场景动画','Pause or resume motion'))}
        <a href="${en?'../':'en/'}" class="temple-lang">${t('EN','中文')}</a>
        <a id="to-classic">${icon('swap')}${t('旧版','Classic')}</a>
        ${ctl('guide','menu',titles.menu)}
      </div>
    </div>
    <div class="inscription">
      <h1>${t('重置寺','Reset Temple')}<span aria-hidden="true">祈福</span></h1>
      <button data-open="signals" class="oracle"><i></i><strong>${t('正在核对重置消息','Checking for news')}</strong>${icon('next')}</button>
      <button data-open="signals" class="since"></button>
    </div>
    <div class="temple-bottom">
      <button class="votive" data-open="system">${icon('system')}<span></span></button>
      <nav aria-label="${titles.menu}" class="temple-nav">
        ${jump('signals',t('最新动态','Updates'))}${jump('pedal',t('抽任务签','Draw a task'))}${jump('wish',t('敲木鱼','Tap'))}${jump('subscribe',t('接收提醒','Alerts'))}${jump('quota',t('个人额度','Quota'))}
      </nav>
      <div class="camera"><button data-act="roof" aria-pressed="false" aria-label="${t('赏檐','Roof')}" title="${t('赏檐','Roof')}">${icon('roof')}<span>${t('赏檐','Roof')}</span></button>${ctl('out','minus',t('拉远','Zoom out'))}${ctl('home','home',t('视角复位','Recenter'))}${ctl('in','plus',t('拉近','Zoom in'))}</div>
    </div>
    <section class="walk-ui" aria-label="${t('寺内漫游','Temple walk')}">
      <button data-overview>‹　${t('全景','Overview')}</button>
      <nav aria-label="${t('带我去','Walk to')}">
        ${Object.entries({gate:t('石桥','Bridge'),incense:t('上香','Incense'),hall:t('大殿','Hall'),tile:t('留名','Tile'),tablets:t('牌位','Tablets'),subscribe:t('钟楼','Bell'),history:t('藏经阁','Books')}).map(([k,label])=>'<button data-walk="'+k+'">'+label+'</button>').join('')}
      </nav>
      <button class="walk-stick" aria-label="${t('拖动摇杆行走','Drag joystick to walk')}"><i></i></button>
      <div class="walk-help">
        <span class="keyboard">${t('WASD 行走　·　拖动环顾　·　E 互动','WASD to walk · Drag to look · E to interact')}</span>
        <span class="touch">${t('左手摇杆行走　·　右手滑动环顾','Drag stick to walk · Swipe to look')}</span>
      </div>
      <button data-greet hidden title="${t('与身边的人交谈 · F','Talk to a pilgrim · F')}" aria-label="${t('交谈','Talk')}"><i></i><i></i><i></i></button>
      <aside class="pilgrim-chat" hidden aria-live="polite">
        <strong></strong><button data-bye aria-label="${t('结束交谈','End conversation')}">${icon('close')}</button>
        <p></p><button data-lead></button>
      </aside>
      <button data-stop>${t('停下','Stop')}</button>
      <button data-interact hidden></button>
      <output class="walk-message" hidden aria-live="polite"></output>
    </section>
    <dialog aria-labelledby="room-title">
      <div class="roofline"><button data-act="guide" aria-label="${titles.menu}">${icon('menu')}</button><h2 id="room-title"></h2>${ctl('close','close',t('关闭','Close'))}</div>
      <div id="room-body"></div>
    </dialog>
    <div hidden id="annex">
      <div id="fish">
        <button id="strike" aria-label="${t('敲木鱼，求重置加一','Tap for a reset wish')}"><canvas></canvas></button>
        <button data-act="tap" class="vermilion">${t('敲一下 · 求重置 +1','Tap · +1 wish')}</button>
        <div id="counter"></div>
        <p>${t('木鱼只记心愿，不会消耗重置卡。','Wishes never spend reset credits.')}</p>
        <button data-open="cat"><img width="31" height="31" alt="" src="${root}brand-${en?'en':'zh'}.png">${t('找猫住持 · 看全站祈福','Visit the cat · All wishes')}${icon('next')}</button>
      </div>
      <div id="record-book"></div>
      <div id="bell-note"><strong>${t('请一枚随身铃','Take a bell with you')}</strong>
        <p>${t('选个常用平台，进群或订阅 RSS。离开寺院也能收消息。','Join a group or subscribe to RSS to receive news away from the temple.')}</p>
        <button data-open="system" id="channel-health"></button></div>
      <div id="directory">${['signals','subscribe','wish','history','pedal','cat','quota','sources','system'].map(k=>jump(k)).join('')}
        <a href="${root}temple/credits.txt">${t('模型与字体许可','Credits')}</a>
      </div>
      <div id="account"><p>${t('只在当前浏览器查看自己的额度快照。实际到账情况以官方用量页为准。','Quota snapshots stay in your browser. Check delivery on the official usage page.')}</p>
        <a class="vermilion" href="${root}quota/${en?'?lang=en':''}">${t('打开个人额度看板','Open quota dashboard')} ↗</a>
        <a href="https://chatgpt.com/codex/settings/usage" target="_blank" rel="noopener noreferrer">${t('查看官方 Codex 用量','Official Codex usage')} ↗</a>
      </div>
      <div id="sticks"><div class="slip"></div>
        <button data-act="draw" class="vermilion">${t('再抽一签','Draw again')}</button>
      </div>
    </div>`
  bindSwitch($('#to-classic',app),'classic')
  document.body.append(app)
  const modal=$('dialog',app),body=$('#room-body',app),strike=$('#strike',app)
  document.documentElement.classList.add('temple')
  function setAudio(){
    const button=$('[data-act=audio]',app)
    button.innerHTML=icon(quiet?'off':'on')
    button.setAttribute('aria-pressed',String(!quiet))
    if($('#whip-sound').getAttribute('aria-pressed')===String(quiet))$('#whip-sound').click()
  }
  function sound(bell=false){
    if(quiet||(!window.AudioContext&&!window.webkitAudioContext))return
    try{
      ctx ||= new (window.AudioContext||window.webkitAudioContext)()
      if(ctx.state==='suspended')ctx.resume().catch(()=>{})
      const now=ctx.currentTime+(bell?0:.053)
      const modes=bell?[[227,.12,3.4],[453,.06,2.6],[608,.043,1.6],[898,.027,1.2],[1325,.012,.6]]:
        [[506,.21,.19],[871,.123,.113],[1543,.085,.066],[2353,.068,.037],[3354,.08,.015]]
      for(const [freq,gain,d] of modes){
        const oscillator=ctx.createOscillator(),amp=ctx.createGain()
        oscillator.frequency.setValueAtTime(freq*(bell?1:1.09),now)
        oscillator.frequency.exponentialRampToValueAtTime(freq,now+.019)
        amp.gain.setValueAtTime(0,now)
        amp.gain.linearRampToValueAtTime(gain,now+.003)
        amp.gain.exponentialRampToValueAtTime(.00001,now+d)
        oscillator.connect(amp).connect(ctx.destination)
        oscillator.start(now);oscillator.stop(now+d)
      }
    }catch{ /* sound is optional */ }
  }
  function motion(){
    const b=$('[data-act=pause]',app)
    b.innerHTML=icon(paused?'play':'stop')
    b.setAttribute('aria-pressed',String(paused))
    world?.pause(paused)
  }
  function draw(){
    const cards=[...$('#pedal').querySelectorAll('.pedal-card')]
    if(!cards.length)return
    const i=(nextIdea+1+Math.floor(Math.random()*(cards.length-(nextIdea>=0?1:0))))%cards.length
    nextIdea=i
    const task=cards[i].cloneNode(true)
    $('.slip',app).replaceChildren(task)
  }
  function showFish(){
    if(module3d&&!fish){
      try{fish=module3d.createFish($('canvas',strike));strike.classList.add('carved')}
      catch{ /* retain the still image and accessible button */ }
    }
    $('[data-act=tap]',app).disabled=strike.disabled=$('#like-button').disabled
  }
  function tap(inHall=false){
    if($('#like-button').disabled)return
    if(!paused&&inHall!==true)fish?.knock()
    sound()
    $('#like-button').dispatchEvent(new Event('wooden-wish'))
    if(inHall===true)return true
    const word=document.createElement('span')
    word.textContent=t('功德 +1','Wish +1')
    if(strike.childElementCount>7)strike.lastElementChild.remove()
    strike.append(word)
    setTimeout(()=>word.remove(),680)
  }
  function restore(){
    for(const [n,place] of saved)place.replaceWith(n)
    saved=[]
  }
  const rooms={
    menu:['#directory','footer','.boundary'],wish:['#fish','#whip-feedback','#engagement-note'],
    signals:['.update-status','#latest','#reset-times','#signals'],subscribe:['#bell-note','#subscribe'],
    quota:['#account'],history:['#record-book','#history'],sources:['#sources'],system:['#system'],
    cat:['.hero-visual','.hero-engagement'],pedal:['#sticks','#pedal']
  }
  let hold
  function open(id){
    if(!Object.hasOwn(rooms,id))return
    restore()
    focusKey=id
    modal.dataset.room=id
    $('#room-title').textContent=titles[id]
    for(const selector of rooms[id]){
      const n=$(selector)
      if(!n)continue
      const place=document.createComment('dashboard')
      n.replaceWith(place);body.append(n);saved.push([n,place])
    }
    if(id==='sources'||id==='system')$('details',body).open=true
    if(id==='history')$('#history .section-heading h2').textContent=t('历次核验样本','Audited samples')
    if(id==='pedal'){draw();$('#pedal > details').open=false}
    if(!modal.open)modal.showModal()
    body.scrollTop=0
    if(id==='wish')showFish()
    if(id==='cat')setAudio()
    clearTimeout(hold)
    world?.setVisible(true)
    hold=setTimeout(()=>world?.setVisible(false),1200)
    world?.focus(id)
  }
  const hashRoom=hash=>{
    if(['latest','reset-times','cycles','current-card'].includes(hash))return 'signals'
    if(hash.startsWith('join-'))return 'subscribe'
    return hash
  }
  function roofView(on){
    const button=$('[data-act=roof]',app)
    app.classList.toggle('roof-view',on)
    button.setAttribute('aria-pressed',String(on))
    const label=on?t('全景','Overview'):t('赏檐','Roof')
    $('span',button).textContent=label
    button.setAttribute('aria-label',label)
    button.title=label
    world?.focus(on?'roof':undefined)
  }
  function walk(key){
    if(!world)return
    if(app.classList.contains('roof-view'))roofView(false)
    world.walker.enter(key)
  }
  function exit(){
    world?.walker.leave()
    roofView(false)
    history.replaceState(null,'',location.pathname+location.search)
  }
  function enter(){
    history.pushState(null,'','#hall')
    walk('hall')
  }
  function route(){
    const hash=location.hash.slice(1),id=hashRoom(hash)
    if(!Object.hasOwn(rooms,id)){
      if(modal.open)modal.close()
      if(['hall','walk'].includes(hash)){
        if(!world?.walker.active)walk(hash==='hall'?'hall':null)
      }else{
        world?.walker.leave()
        if(world)roofView(hash==='roof')
      }
      return
    }
    open(id)
    if(hash.startsWith('join-')){
      const channel=document.getElementById(hash)
      if(channel?.matches('details.notification-channel')){
        channel.open=true;channel.scrollIntoView({block:'nearest'})
      }
    }
  }
  function go(key){
    if(!Object.hasOwn(rooms,key))return
    if(key==='subscribe'&&focusKey!=='subscribe')sound(true)
    if(app.classList.contains('roof-view'))roofView(false)
    if(!modal.open)history.pushState(null,'','#'+key)
    else history.replaceState(null,'','#'+key)
    open(key)
  }
  modal.addEventListener('close',()=>{
    if(modal.open)return // close is queued, and a different room may already be open.
    clearTimeout(hold);focusKey='';restore();world?.setVisible(true);world?.focus(location.hash==='#roof'?'roof':undefined)
    if(Object.hasOwn(rooms,hashRoom(location.hash.slice(1)))) history.replaceState(null,'',world?.walker.active?'#walk':location.pathname+location.search)
  })
  modal.addEventListener('click',e=>{
    if(e.target!==modal)return
    const {left,right,top,bottom}=modal.getBoundingClientRect()
    if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)modal.close()
  })
  strike.addEventListener('click',tap)
  const actions={
    roof:()=>{if(app.classList.contains('roof-view'))exit();else {history.pushState(null,'','#roof');roofView(true)}},
    close:()=>modal.close(),guide:()=>go('menu'),tap,draw,home:exit,in:()=>world?.zoom(.19),out:()=>world?.zoom(-.19),
    audio:()=>{quiet=!quiet;setAudio();if(!quiet)sound();try{localStorage.setItem('watcher-muted',quiet?'yes':'no')}catch{}},
    pause:()=>{paused=!paused;motion()}
  }
  app.addEventListener('click',e=>{
    const b=e.target.closest('button,a')
    if(!b)return
    if(world&&b.closest('.pins')&&b.dataset.open==='wish')enter()
    else if(b.dataset.open)go(b.dataset.open)
    else if(b.dataset.act)actions[b.dataset.act]?.()
    else if(b.getAttribute('href')?.startsWith('#')&&Object.hasOwn(rooms,b.hash.slice(1))){
      e.preventDefault();go(b.hash.slice(1))
    }
  })
  window.addEventListener('hashchange',route)
  window.addEventListener('keydown',e=>{
    if(!modal.open&&!document.querySelector('#temple-tile[open]')&&e.key==='Escape'){
      if(world?.walker.active){if(!world.walker.dismiss())exit()}else exit()
    }
  })
  const counter=$('#counter',app)
  const totals=()=>counter.textContent=t('全站已求重置 ','Wishes so far · ')+$('#like-count').textContent+t(' 次','')
  new MutationObserver(totals).observe($('#like-count'),{childList:true})
  totals()
  $('#whip-sound').addEventListener('click',()=>{
    quiet=$('#whip-sound').getAttribute('aria-pressed')==='false'
    try{localStorage.setItem('watcher-muted',quiet?'yes':'no')}catch{}
    $('[data-act=audio]',app).innerHTML=icon(quiet?'off':'on')
    $('[data-act=audio]',app).setAttribute('aria-pressed',String(!quiet))
  })
  const date=new Intl.DateTimeFormat(en?'en-GB':'zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Shanghai',hourCycle:'h23'})
  document.addEventListener('watcher:status',({detail:d})=>{
    const sourceOK=d.source==='healthy'
    const short=sourceOK?d.current||t('暂无新重置预告','No new reset notice'):
      d.source==='stale'?t('消息更新延迟','Updates delayed'):t('暂时无法核对消息','Updates unavailable')
    $('.oracle strong',app).textContent=(d.snapshot?t('快照 · ','Snapshot · '):'')+short
    $('.oracle i',app).classList.toggle('ok',sourceOK)
    const stamp=d.confirmation?.reset_mode==='banked_reset'?t('上次发卡公告','Last credit notice'):t('上次确认','Last confirmed')
    $('.since',app).textContent=d.confirmation?stamp+'  '+date.format(new Date(d.confirmation.created_at))+'  '+t('北京时间','UTC+8'):''
    const warn=!sourceOK||d.overall!=='healthy'
    $('.votive',app).classList.toggle('warn',warn)
    $('.votive span',app).textContent=warn?t('查看运行状态','Check services'):t('监控正常','Monitor online')
    const issues=[]
    for(const [id,state,name] of [['dingtalk',d.ding,t('钉钉','DingTalk')],['feishu',d.feishu,t('飞书','Feishu')],['qq',d.qq,'QQ']]){
      const el=$('#join-'+id+' .channel-label span')
      if(!el)continue
      el.dataset.original ||= el.textContent
      const status=state==='healthy'?'':!state?t('状态未知','Unknown'):t('提醒需关注','Check delivery')
      if(status)issues.push(name)
      el.classList.toggle('issue',Boolean(status))
      el.textContent=status||el.dataset.original
    }
    $('#channel-health').textContent=issues.length?issues.join(' / ')+t(' 提醒需关注 · 查看状态 →',' · Check delivery →'):t('查看各渠道状态 →','Service status →')
    app.classList.toggle('promised',sourceOK&&Boolean(d.announcement))
    if(d.confirmations){
      const shelf=$('#record-book')
      const records=d.confirmations.filter(c=>/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(c.url||''))
      const label=document.createElement('b')
      label.textContent=t('一手确认公告 · 北京时间','First-party confirmations · UTC+8')
      shelf.replaceChildren(label)
      for(const c of records.slice(0,12)){
        const link=document.createElement('a')
        link.href=c.url;link.rel='noreferrer noopener';link.target='_blank'
        const type=c.reset_mode==='banked_reset'?t('重置卡','Credit'):c.reset_mode==='hard_reset'?t('全量重置','Full reset'):t('类型未说明','Unspecified')
        link.textContent=date.format(new Date(c.created_at))+'　'+type+' ↗'
        shelf.append(link)
      }
      shelf.hidden=!records.length
    }
    const signal=d.confirmation
    if(sourceOK&&!signal&&lastConfirmation===undefined)lastConfirmation=0
    if(signal&&sourceOK&&!d.snapshot){
      const at=Date.parse(signal.created_at)
      if(at>lastConfirmation&&Math.abs(Date.now()-at)<3600000&&['hard_reset','banked_reset'].includes(signal.reset_mode)){
        world?.flash(signal.reset_mode)
        sound(true)
      }
      if(Number.isFinite(at))lastConfirmation=Math.max(lastConfirmation||0,at)
    }
  })
  function fallback(){
    app.classList.remove('live','walking','roof-view')
    $('.pins [data-open=wish] span',app).textContent=t('敲木鱼','Wooden fish')
    $('.camera',app).hidden=true
    $('[data-act=pause]',app).hidden=true
    for(const pin of $('.pins',app).children){pin.hidden=false;pin.removeAttribute('style')}
  }
  setAudio();motion();route()
  const canvas=$('.courtyard',app)
  canvas.addEventListener('webglcontextlost',()=>{world?.destroy();world=null;fallback()})
  import('./world.mjs').then(m=>{
    module3d=m
    world=m.startWorld({canvas,sky:$('.sky',app),spots:$('.pins',app),app,offerIncense,tap:()=>tap(true),exit,activate:key=>key==='wish'?enter():go(key)})
    world.pause(paused)
    app.classList.add('live')
    const gate=$('.pins [data-open=wish]',app)
    gate.innerHTML=icon('home')+'<span>'+t('走进大殿','Walk inside')+'</span>'+icon('next')
    if(['#walk','#hall','#roof'].includes(location.hash))route()
    if(focusKey){world.focus(focusKey);clearTimeout(hold);hold=setTimeout(()=>world?.setVisible(false),1200)}
    if(focusKey==='wish')showFish()
  }).catch(error=>{console.warn('Temple still view',error);fallback()})
}
