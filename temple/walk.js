import * as T from 'three'
import {followCamera} from './follow.js'
import {makePerson} from './people.js'
import {paving} from './pilgrims.js'
import {makeHall} from './hall.js'
import {makeTile} from './tile.js'
import {makeIncense} from './incense.js'

const clamp=T.MathUtils.clamp
const destinations={
  // floor coordinates, then a point at eye level or on the artefact
  hall:[-.414,-4.63,-.414,2.46,-9.46],
  tile:[1.01,-2.62,1.55,1.42,-3.24],
  incense:[-3.046,3.57,-3.046,1.42,2.32],
  tablets:[3.465,-7.12,3.465,2.46,-8.79],
  subscribe:[-8.17,2.31,-8.17,1.99,-.05],
  history:[7.58,.732,7.58,1.99,-.25],
  gate:[0,12.45,0,1.42,-.88]
}
// A walkable footprint for a visitor, with margins around posts, leaves,
// tables and the censer. Use the same bounds for routes and manual movement.
export function clear(x,z){
  const a=Math.abs(x),u=Math.abs(a-7.88)
  if(z>4.03)return z<=16.27&&a<=(z>12.32?1.82:1.21)
  if(z>=1.43 && a<5.57){
    if(a>3.05&&z<2.72)return false
    if((x+2.68)**2+(z-2.32)**2<1.015)return false
    if((a-2.23)**2+(z-1.48)**2<.23)return false
    return (a-4.85)**2+(z-4.02)**2>.168
  }
  if(a>=5.57){
    if(a>9.38)return false
    if(z>3.42)return true
    if(u>.82||z<.46)return false
    if(x<0)return z>1.01
    return z<1.01||z>1.99||u<.305
  }
  if(z>-.17)return a<1.634
  if(z>-.872)return a<4.15
  if(z>-2.398)return a<.45
  if(z< -7.97||a>4.29)return false
  if(z< -7.06&&a<2.71)return false
  if(z< -5.009&&a<1.637)return false
  if(z< -3.084&&z> -5.584&&Math.abs(a-1.74)<.49)return false
  if(z< -6.437&&Math.abs(a-1.64)<.834)return false
  if(Math.abs(a-2.65)<.515&&(Math.abs(z+3.94)<.444||Math.abs(z+6.42)<.529))return false
  return (x+1.56)**2+(z+2.583)**2>.198
}
function visible(ax,az,bx,bz){
  const n=Math.ceil(Math.hypot(ax-bx,az-bz)/.043)
  for(let i=1;i<=n;i++)if(!clear(ax+(bx-ax)*i/n,az+(bz-az)*i/n))return false
  return true
}
// The floor is only 19 x 25 world units. Flood it at 10 cm resolution
// on demand and keep only the corners visible from the previous waypoint.
export function route(x,z,X,Z){
  if(visible(x,z,X,Z))return [[X,Z]]
  const id=(x,z)=>Math.round(x*10)+100+201*(Math.round(z*10)+85)
  const point=i=>[(i%201-100)/10,(Math.floor(i/201)-85)/10]
  const q=new Int32Array(201*252),parent=new Int32Array(q.length)
  const goal=id(X,Z)
  let tail=0
  for(const dx of [0,-.05,.05])for(const dz of [0,.05,-.05]){
    const i=id(x+dx,z+dz),[px,pz]=point(i)
    if(!parent[i]&&clear(px,pz)&&visible(x,z,px,pz)){parent[i]=-1;q[tail++]=i}
  }
  for(let head=0;head<tail&&!parent[goal];head++){
    const i=q[head]
    for(const j of [i+1,i-1,i+201,i-201]){
      if(parent[j]||!clear(...point(j)))continue
      parent[j]=i;q[tail++]=j
    }
  }
  if(!parent[goal])return []
  const path=[[X,Z]]
  for(let i=goal;i>0;i=parent[i])path.push(point(i))
  const result=[]
  while(path.length){
    const i=path.findIndex(p=>visible(x,z,...p))
    if(i===-1)return []
    ;[x,z]=path[i]
    result.push(path[i]);path.length=i
  }
  return result
}

export function makeWalker({scene,crowd,offerIncense,camera,renderer,canvas,detail,app,go,tap,exit,resize}){
  const $=s=>app.querySelector(s),zh=document.documentElement.lang!=='en'
  const action=$('[data-interact]'), stick=$('.walk-stick'), message=$('.walk-message')
  const names=zh?{hall:'敲木鱼',tile:'翻砖留名',incense:'上香 +10',history:'翻阅记录',subscribe:'接收提醒',tablets:'看祈福牌',cat:'找猫住持'}:
    {hall:'Tap woodfish',tile:'Sign tile',incense:'Incense +10',history:'Read archive',subscribe:'Get alerts',tablets:'Blessings',cat:'Meet the cat'}
  let active=false, tile, incense, hall, handlingTile=false, x,z,yaw,pitch,drag,destination,path,stickId
  let joyX=0,joyY=0,steps=0,sway=0,target='',burn=0
  const keys=new Set()
  const follow=followCamera(camera),hero=makePerson('player',0)
  const player=new T.Vector3()
  hero.root.visible=false;scene.add(hero.root)
  let facing=0,clock=0,blessing=0,offering=false,uncertain=false
  function greet(person){
    stop()
    crowd.talk(person)
  }
  $('[data-greet]').onclick=()=>greet()
  function label(){
    if(target==='incense'&&offering)return zh?'记愿中…':'Counting…'
    if(target==='incense'&&uncertain)return zh?'重试记愿':'Retry offering'
    return names[target]||''
  }
  const enabled=()=>active&&!handlingTile&&!$('dialog').open
  function stop(){
    destination=null;path=[];keys.clear();drag=null
    stickId=null;joyX=joyY=0
    stick.firstElementChild.style.transform=''
    delete app.dataset.going
  }
  function manual(){stop();crowd.dismiss();delete app.dataset.arrived}
  function say(str){
    message.textContent=str;message.hidden=false
    clearTimeout(message.timeout);message.timeout=setTimeout(()=>message.hidden=true,1800)
  }
  function travel(key){
    if(!enabled())return
    manual()
    const p=destinations[key]
    path=route(x,z,p[0],p[1])
    if(!path.length){say(zh?'请先向旁边走一步':'Step to the side first');return}
    destination=key;app.dataset.going=key
    for(const b of app.querySelectorAll('[data-walk]'))b.setAttribute('aria-pressed',String(key===b.dataset.walk))
  }
  function enter(key){
    if(!active){
      if(!hall){
        const fine=new T.Group()
        scene.add(fine)
        hall=makeHall(fine,renderer,build=>fine.add(detail(build)))
        hall.root=fine;tile=makeTile(fine,app);incense=makeIncense(scene)
      }
      hall.root.visible=true
      active=true;app.classList.add('walking')
      x=0;z=12.45;yaw=pitch=facing=0;target='';action.hidden=true
      app.dataset.view='third-person'
      follow.reset();hero.root.visible=true
      renderer.shadowMap.needsUpdate=true
      camera.clearViewOffset()
      resize()
    }
    if(key)travel(key)
  }
  function leave(){
    if(!active)return
    active=false;manual();tile.close();handlingTile=false
    hall.root.visible=false;renderer.shadowMap.needsUpdate=true
    hero.root.visible=false;delete app.dataset.view
    app.classList.remove('walking')
    delete app.dataset.place
    camera.rotation.order='XYZ';resize()
  }
  function aim(heading,angle,dt){
    const f=1-Math.exp(-dt*6.8)
    const turn=Math.atan2(Math.sin(heading-yaw),Math.cos(heading-yaw))
    yaw+=clamp(turn*f,-dt*3.7,dt*3.7);pitch+=(angle-pitch)*f
    return Math.abs(turn)<.022&&Math.abs(angle-pitch)<.018
  }
  async function burnIncense(){
    if(offering)return
    if(!uncertain){
      incense.light();burn=30.3;app.dataset.burning='';blessing=2.4
    }
    if(!offerIncense){
      say(zh?'快照仅供体验，心愿未计入':'Preview only · not counted')
      return
    }
    offering=true;action.disabled=true;action.textContent=label()
    try{
      await offerIncense()
      uncertain=false
      if(active)say(zh?'一炷清香 · 功德 +10':'Incense offered · +10 wishes')
    }catch{
      uncertain=true
      if(active)say(zh?'记愿未确认，请重试':'Unconfirmed · retry')
    }finally{
      offering=false;action.disabled=false;action.textContent=label()
    }
  }
  function interact(){
    if(!enabled()||!target||destination||crowd.speaking)return
    stop();crowd.dismiss()
    if(target==='hall'){
      if(tap()){blessing=.69;hall.fish.knock();say(zh?'功德 +1':'Wish +1')}
    }else if(target==='incense'){
      burnIncense()
    }else if(target==='tile'){
      if(Math.hypot(x-1.01,z+2.62)>.06){travel('tile');return}
      handlingTile=true;tile.open()
    }else if(target==='tablets')say(zh?'所愿皆成 · 四季平安':'Peace in every season')
    else go(target)
  }
  app.onTileClose=()=>{handlingTile=false;follow.reset()}
  action.onclick=interact
  for(const b of app.querySelectorAll('[data-walk]'))b.onclick=()=>travel(b.dataset.walk)
  $('[data-overview]').onclick=exit
  $('[data-stop]').onclick=manual
  stick.onpointerdown=e=>{
    if(!enabled())return
    manual();stickId=e.pointerId;stick.setPointerCapture(stickId)
    stick.onpointermove(e)
  }
  stick.onpointermove=e=>{
    if(stickId!==e.pointerId)return
    const r=stick.getBoundingClientRect()
    const dx=e.clientX-r.left-r.width/2,dy=r.top+r.height/2-e.clientY
    const len=Math.max(Math.hypot(dx,dy),r.width*.32)
    joyX=dx/len;joyY=dy/len
    stick.firstElementChild.style.transform='translate('+joyX*r.width*.275+'px,'+(-joyY*r.width*.275)+'px)'
  }
  stick.onlostpointercapture=e=>{
    if(e.pointerId!==stickId)return
    joyX=joyY=0;stickId=null;stick.firstElementChild.style.transform=''
  }
  const moves=['KeyA','KeyW','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowDown','ArrowUp']
  window.addEventListener('keydown',e=>{
    if(!enabled()||e.altKey||e.ctrlKey||e.metaKey)return
    if(e.code==='KeyF'&&!e.repeat&&crowd.near){greet();return}
    if(moves.includes(e.code)){
      crowd.dismiss()
      e.preventDefault();if(destination)manual();keys.add(e.code)
    }else if(e.code==='KeyE'&&!e.repeat)interact()
  })
  window.addEventListener('keyup',e=>keys.delete(e.code))
  window.addEventListener('blur',stop)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  canvas.addEventListener('pointerdown',e=>{
    if(!enabled()||drag||e.button!==0)return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch}
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(Math.hypot(dx,dy)<5&&!drag.moved)return
    drag.moved=true;destination=null;crowd.dismiss();delete app.dataset.going
    const rate=e.pointerType==='touch'?.006:.0043
    yaw=drag.yaw+dx*rate;pitch=clamp(drag.pitch-dy*rate,-.84,.48)
  })
  canvas.addEventListener('lostpointercapture',()=>{drag=null})
  canvas.addEventListener('pointerup',e=>{
    if(!drag||e.pointerId!==drag.id)return
    const click=!drag.moved;drag=null
    if(!click||!enabled())return
    if(crowd.speaking){crowd.dismiss();return}
    const ray=new T.Raycaster(),rect=canvas.getBoundingClientRect()
    ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera)
    const items={hall:[0,2.23,-5.83,.64,.44,.54],tile:[1.55,1.06,-3.24,.365,.095,.365],incense:[-2.68,.94,2.32,.73,.79,.65],history:[7.88,1.32,.09,.67,.53,.46],subscribe:[-7.88,1.82,-.05,.84,.91,.84],cat:[-1.56,1.45,-2.58,.35,.39,.32]}
    for(const [id,[a,b,c,w,h,d]] of Object.entries(items)){
      const hit=ray.ray.intersectsBox(new T.Box3(new T.Vector3(a-w,b-h,c-d),new T.Vector3(a+w,b+h,c+d)))
      if(hit&&id===target){interact();return}
      if(hit&&id!=='cat'&&Math.hypot(x-a,z-c)<5.7){travel(id);return}
    }
    const person=crowd.pick(ray.ray,player)
    if(person){greet(person);return}
    // Picking the ground walks to a reachable point, never through a solid.
    if(ray.ray.direction.y>-.09)return
    const p=new T.Vector3()
    let floor=paving(x,z)
    for(let i=0;i<3;i++){
      ray.ray.at((floor-camera.position.y)/ray.ray.direction.y,p)
      floor=paving(p.x,p.z)
    }
    if(!clear(p.x,p.z)||!visible(x,z,p.x,p.z))return
    manual();path=[[p.x,p.z]];destination='point';app.dataset.going='point'
  })
  function nearby(){
    const dist=(a,b)=>Math.hypot(x-a,z-b)
    if(handlingTile||destination)return ''
    if(dist(1.55,-3.24)<1.49)return 'tile'
    if(dist(-1.56,-2.58)<1.15)return 'cat'
    if(dist(-2.68,2.32)<1.84)return 'incense'
    if(dist(-7.88,-.05)<2.52)return 'subscribe'
    if(dist(7.88,.12)<1.98)return 'history'
    if(dist(0,-5.8)<3.53&&Math.abs(x)<1.76)return 'hall'
    if(dist(3.79,-7.12)<1.44||dist(-3.79,-7.12)<1.44)return 'tablets'
    return ''
  }
  function update(dt,paused){
    tile.update(dt)
    if(burn>0){
      incense.update(dt);burn-=dt
      if(burn<=0)delete app.dataset.burning
    }
    const oldX=x,oldZ=z
    if(handlingTile){yaw=0;pitch=0}
    else if(destination&&enabled()){
      if(path.length){
        const [a,b]=path[0],dx=a-x,dz=b-z,n=Math.hypot(dx,dz)
        const direction=Math.atan2(dx,-dz)
        const tilt=0
        if(n>.02)aim(direction,tilt,dt)
        const speed=clamp(1.38+Math.max(0,z+2)*.18,1.59,2.96)
        const f=n<.02?1:Math.min(1,dt*speed*clamp(Math.cos(direction-yaw)+.28,0,1)/n)
        x+=dx*f;z+=dz*f
        if(f===1)path.shift()
      }else{
        const p=destinations[destination]
        if(!p||aim(Math.atan2(p[2]-x,z-p[4]),0,dt)){
          app.dataset.arrived=destination;destination=null;delete app.dataset.going
        }
      }
    }else if(enabled()){
      const held=(...codes)=>Number(codes.some(k=>keys.has(k)))
      yaw+=dt*1.92*(held('ArrowRight')-held('ArrowLeft'))
      const a=joyX+held('KeyD')-held('KeyA')
      const b=joyY+held('KeyW','ArrowUp')-held('KeyS','ArrowDown')
      const stride=(z<.26?1.76:3.06)*dt/Math.max(1,Math.hypot(a,b)), n=Math.ceil(stride/.046)
      const dx=(a*Math.cos(yaw)+b*Math.sin(yaw))*stride/n
      const dz=(a*Math.sin(yaw)-b*Math.cos(yaw))*stride/n
      if(a||b)for(let i=0;i<n;i++){
        if(clear(x+dx,z))x+=dx
        if(clear(x,z+dz))z+=dz
      }
    }
    const distance=Math.hypot(x-oldX,z-oldZ)
    if(distance&&!destination&&app.dataset.arrived)delete app.dataset.arrived
    if(!destination&&!app.dataset.arrived){
      for(const b of app.querySelectorAll('[data-walk][aria-pressed=true]'))b.setAttribute('aria-pressed','false')
    }
    steps+=distance;clock+=paused&&distance===0?0:dt
    sway+=((distance>0&&!paused?1:0)-sway)*(1-Math.exp(-dt*8))
    const place=z>=4.21?'bridge':z< -1.45&&Math.abs(x)<5.6?'hall':z<2.45&&Math.abs(x)>6?(x<0?'subscribe':'history'):'court'
    if(app.dataset.place!==place)app.dataset.place=place
    const next=nearby()
    if(next!==target){
      target=next
      action.hidden=!target;action.disabled=target==='incense'&&offering;action.textContent=label()
      action.dataset.interact=target
    }
    const floor=paving(x,z)
    const footHeight=Math.abs(x)<1.81 && z>-.16 && z<1.32?
      (6-Math.floor((z+.164)/.25))/6 : floor
    player.set(x,floor+.9,z)
    const direction=distance>.00001?Math.atan2(x-oldX,oldZ-z):destination||(!drag&&app.dataset.arrived&&Math.abs(yaw-facing)<.55)?yaw:facing
    const diff=direction-facing
    facing+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*14))
    hero.root.visible=!handlingTile
    hero.root.position.set(x,footHeight,z);hero.root.rotation.y=-facing
    blessing=Math.max(0,blessing-dt)
    hero.animate(clock,steps*6.48,sway,blessing>0?(target==='hall'?'strike':'pray'):crowd.speaking?'talk':'idle')
    if(handlingTile){
      camera.position.set(1.55,2.42,-2.47);camera.lookAt(1.55,1.42,-3.24);camera.updateMatrixWorld()
    }else follow.update(x,z,floor,yaw,pitch,dt,app.dataset.arrived)
    crowd.update(paused?0:dt,camera,player,true)
  }
  return {enter,leave,update,stop,dismiss:()=>{if(!crowd.speaking)return false;crowd.dismiss();return true},get active(){return active}}
}
