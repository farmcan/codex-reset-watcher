import {makePilgrims} from './pilgrims.js'
import {makeWalker} from './walk.js'
import {createPond} from './pond.js'
import * as T from 'three'
import {buildCourt, randomSeries} from './court.js'
import {makeTree} from './trees.js'
export {createFish} from './fish.js'

function panorama(canvas,w,h) {
  const rand=randomSeries(1134)
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  const width=Math.round(1200*w/h)
  canvas.width=width;canvas.height=1200
  const ramp=(y,end,stops)=>{
    const c=ctx.createLinearGradient(0,y,0,end)
    stops.forEach((s,i)=>c.addColorStop(i/(stops.length-1),s));return c
  }
  ctx.fillStyle=ramp(0,740,['#c1d4e7','#e1e6ef','#f1e7dd','#dee9fa','#c2d6f2'])
  ctx.fillRect(0,0,width,1200)
  const x=width*(w/h<1?.795:.617)
  const halo=ctx.createRadialGradient(x,207,41,x,207,312)
  halo.addColorStop(0,'#ffffdf');halo.addColorStop(1,'#f8e7da00')
  ctx.fillStyle=halo;ctx.fillRect(0,0,width,724)
  ctx.fillStyle='#ffffee';ctx.beginPath();ctx.arc(x,207,67,0,Math.PI*2);ctx.fill()
  // Layered ridges fade into mist, their silhouettes use the same seed on resize.
  for(let i=0;i<5;i++){
    const top=157+i*96
    const pts=Array.from({length:width+1},(_,u)=>top+134+Math.sin(u*.006-i*4.32)*56+Math.sin(u*.016+i*32)*28+Math.cos(u*.027-i)*11+Math.cos(u*.053+i)*6+Math.sin(u*.12)*3+rand()*3+112*Math.sin(Math.PI*u/width))
    for(let j=0;j<6;j++){
      const peak=rand()*width, r=55+rand()*118
      for(let u=0;u<=width;u++)pts[u]-=Math.max(0,Math.pow(1-Math.min(1,Math.abs(u-peak)/r),1.25))*65
    }
    const shade=['#afbbce','#9faec1','#8299b2','#667f98','#465b72'][i]
    const paint=ramp(top,top+335,[shade,shade,'#e0effe'])
    ctx.fillStyle=paint
    ctx.beginPath();ctx.moveTo(0,1200)
    for(let j=0;j<width;j++){
      ctx.lineTo(j,pts[j])
      if(rand()<.22&&i>=2){
        const size=rand()*i*4
        ctx.lineTo(j+size*.18,pts[j]-size)
        ctx.lineTo(j+size*.31,pts[j])
      }
    }
    ctx.lineTo(width,1200);ctx.fill()
    for(let j=0;j<33;j++){
      const xx=rand()*width,yy=top+172+rand()*162
      const fog=ctx.createRadialGradient(xx,yy*8,0,xx,yy*8,260)
      fog.addColorStop(0,'#f0f8ff66');fog.addColorStop(1,'#fff7eb00')
      ctx.save();ctx.scale(1,.125);ctx.fillStyle=fog;ctx.fillRect(xx-260,yy*8-260,520,520);ctx.restore()
    }
  }
  // Small ink strokes for birds crossing the sun.
  ctx.strokeStyle='#445567'
  for(let i=0;i<10;i++){
    const u=width*(w/h<1?.888:.733)+rand()*132-66,y=141+rand()*100+36*Math.sin(i)
    const s=rand()*9+4
    ctx.lineWidth=s/5;ctx.beginPath();ctx.moveTo(u-s,y-s*.37)
    ctx.quadraticCurveTo(u-s*.36,y-s*.35,u,y+s*.21)
    ctx.quadraticCurveTo(u+s*.25,y-s*.42,u+s,y-s*.57);ctx.stroke()
  }
  const data=ctx.getImageData(0,0,width,1200)
  for(let i=0;i<data.data.length;i+=4){const n=rand()*10-5;for(let j=i;j<i+3;j++)data.data[j]+=n}
  ctx.putImageData(data,0,0)
}

// Render at most 30 frames/s at rest. The shadow map only changes on build.
export function startWorld({canvas,sky,spots,activate,app,tap,offerIncense,exit}){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.needsUpdate=true
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,1,.3,95)
  const sunlight=new T.DirectionalLight(0xfff4de,2.19)
  sunlight.position.set(-13,17,8)
  sunlight.castShadow=true
  sunlight.shadow.mapSize.set(2048,2048)
  Object.assign(sunlight.shadow.camera,{left:-17,right:17,top:16,bottom:-16,near:1,far:52})
  sunlight.shadow.normalBias=.017
  sunlight.shadow.bias=-.00021
  scene.add(sunlight,new T.HemisphereLight(0xc6e1ff,0xaebcd7,1.63))
  scene.fog=new T.Fog(0xe1edf9,33.5,52)
  const detail=buildCourt(scene)
  const rand=randomSeries(2131)
  const trees=new T.Group();scene.add(trees)
  const sideTrees=[]
  const plants=[
    ['gold',-6.26,-2.83,1.56],['red',6.36,-2.41,1.41],
    ['pine',-5.41,-16.34,1.46],['pine',3.69,-16.2,1.45],
    ['red',-10.5,-2.98,1.48],['gold',10.44,-2.67,1.51],
    ['pine',-10.81,2.45,.87],['pine',10.5,2.69,.81],
    ['gold',-11.6,5.68,1.09],['red',11.8,5.68,1.21],
    ['pine',-9.85,-8.66,1.38],['gold',9.03,-7.37,1.21],
    ['pine',-5.81,14.86,.85],['gold',5.18,15.86,.75],['pine',-13,-7,1.8],['pine',13,-6.6,1.6]
  ]
  for(const [kind,x,z,scale] of plants){
    const tree=makeTree(kind,Math.floor(rand()*169738))
    tree.scale.setScalar(scale);tree.position.set(x,z>5&&z<10?-.75:0,z)
    tree.rotation.y=rand()*6
    tree.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})
    if(Math.abs(x)<7&&z<0&&z>-5)sideTrees.push(tree)
    trees.add(tree)
  }
  const ground=new T.Mesh(new T.CircleGeometry(42,60),new T.MeshLambertMaterial({color:0xd9e7ef}))
  ground.rotation.x=-Math.PI/2;ground.position.y=-1.31;scene.add(ground)
  const shore=new T.Mesh(new T.BoxGeometry(28,1,8),new T.MeshLambertMaterial({color:0xdfedff}))
  shore.position.set(0,-.5,-10);scene.add(shore)
  const pond=createPond(scene)
  const dummy=new T.Object3D()
  // Warm contact shadows are independent of the sun direction.
  const ao=document.createElement('canvas');ao.width=ao.height=128
  const ctx=ao.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64)
  gradient.addColorStop(0,'#221713b7');gradient.addColorStop(.62,'#28191967');gradient.addColorStop(1,'#28191900')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
  const disc=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(ao),transparent:true,depthWrite:false}))
  for(const [x,z,w,d] of [[0,-2.3,15,9],[-7.88,.32,7.8,7.8],[7.88,.32,7.8,7.8],[-2.68,2.32,2.3,1.9],[-4.5,.86,4.2,2.4],[4.5,.86,4.2,2.4],[-2.25,1.5,1.26,1.26],[2.25,1.5,1.26,1.26]]){
    const plane=disc.clone();plane.rotation.x=-Math.PI/2;plane.position.set(x,.009,z);plane.scale.set(w,d,1);scene.add(plane)
  }
  // A bank of snowflakes outside the covered bays. Never snow inside.
  const flake=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.84,depthWrite:false})
  const falling=new T.InstancedMesh(new T.CircleGeometry(1,6),flake,1480)
  const flakes=Array.from({length:falling.count},()=>{
    const x=rand()*36-18,z=rand()*31-10
    return [x,rand()*15,z,.61+rand()*.73,.013+.033*rand()**2]
  })
  scene.add(falling);falling.frustumCulled=false
  let horizon
  function horizonView(){
    if(!horizon){
      const art=document.createElement('canvas')
      panorama(art,4,1)
      const tex=new T.CanvasTexture(art)
      tex.colorSpace=T.SRGBColorSpace
      horizon=new T.Mesh(new T.CylinderGeometry(41,41,57,96,1,true),new T.MeshBasicMaterial({side:T.BackSide,map:tex,fog:false}))
      horizon.position.y=5;scene.add(horizon)
    }
    horizon.visible=true
  }
  const home={x:0,y:2.31,z:0,angle:.084,tilt:.341,zoom:1}
  let focused
  const pos={...home}, target={...home}
  const locations={wish:[0,3.51,-.55],subscribe:[-7.88,3.41,1.65],history:[7.88,3.41,1.65],pedal:[-2.68,1.37,2.32]}
  const stops=Object.entries(locations).map(([id,p])=>[id,new T.Vector3(...p),spots.querySelector('[data-open="'+id+'"]')])
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let width,height,base,active=true,paused=reduced.matches,changed=true,drag,prev=0,frame,elapsed=0,boost=0,kind='',first=true
  const crowd=makePilgrims(scene,app)
  const walker=app&&makeWalker({scene,crowd,offerIncense,camera,renderer,canvas,detail,app,tap,exit,go:activate,resize})
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight
    if(!width||!height)return
    const aspect=width/height
    base=Math.max(39.6,Math.min(43,53.5/aspect))
    camera.aspect=aspect
    // Browser bars shorten the visible iPhone viewport. Keep enough sky for
    // both status lines even on short portrait screens and square tablets.
    const portraitWidth=Math.max(11.85,aspect*25.9)
    camera.fov=aspect<1?2*Math.atan(portraitWidth/(base*aspect))*180/Math.PI:32
    if(aspect<1){home.tilt=.49;home.angle=.03;home.y=4.03}
    else {home.tilt=.223;home.angle=.066;home.y=7.54}
    if(focused)focus(focused)
    if(first||target.zoom===1){Object.assign(pos,home);Object.assign(target,home)}
    first=false
    camera.near=walker?.active ? .035 : .3
    if(walker?.active){
      camera.fov=aspect<.84?78:68
      horizonView()
    }else if(horizon)horizon.visible=false
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8,1960/width))
    renderer.setSize(width,height,false)
    panorama(sky,width,height)
    scene.fog.near=walker?.active?13:base+1.9;scene.fog.far=walker?.active?33:base+18.5
    changed=true
  }
  function focus(id){
    if(walker?.active){walker.stop();return}
    const p=locations[id]
    focused=id
    if(!p)Object.assign(target,home)
    else Object.assign(target,{x:p[0]*.92,y:p[1]-.43,z:p[2],zoom:width>height?1.83:2.19,tilt:.25,angle:-p[0]*.032})
    if(id==='roof'){
      const reach=width>=height?Math.max(18.8,29.2/camera.aspect):Math.max(20,16.9/(2*camera.aspect*Math.tan(T.MathUtils.degToRad(camera.fov/2))))
      Object.assign(target,{x:0,y:8.99,z:-6.45,angle:.538,tilt:.264,zoom:base/reach})
    }
    if(id==='subscribe'&&width>=1000){
      Object.assign(target,{x:-7.88,y:2.42,z:.5,zoom:base/14.5,tilt:.13,angle:.112})
    }
    if(id==='history'&&width>=1150)Object.assign(target,{angle:-.21,x:7.88,y:2.85,z:.6,zoom:base/14.5})
    changed=true
  }
  function pointer(e){
    if(!walker?.active&&e.isPrimary&&e.button===0){
      drag={x:e.clientX,y:e.clientY,angle:target.angle,tilt:target.tilt}
      canvas.setPointerCapture(e.pointerId)
    }
  }
  canvas.addEventListener('pointerdown',pointer)
  canvas.addEventListener('pointermove',e=>{
    if(!drag||!e.isPrimary)return
    target.angle=Math.max(-.86,Math.min(.86,drag.angle-(e.clientX-drag.x)*.0046))
    target.tilt=Math.min(.73,Math.max(.21,drag.tilt+(e.clientY-drag.y)*.002))
    changed=true
  })
  canvas.addEventListener('pointercancel',()=>{drag=null})
  canvas.addEventListener('pointerup',e=>{
    if(!e.isPrimary||!drag)return
    const click=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8;drag=null
    if(!click||focused==='roof')return
    const ray=new T.Raycaster()
    const rect=canvas.getBoundingClientRect()
    ray.setFromCamera({x:(e.clientX-rect.left)/width*2-1,y:1-(e.clientY-rect.top)/height*2},camera)
    let chosen,nearest=Infinity
    for(const [id,center] of stops){
      const half=id==='wish'?[4.35,3.5,3.1]:id==='pedal'?[.87,1.13,.86]:[2.35,3,2.31]
      const origin=center.clone()
      origin.z-=id==='wish'?2.7:id==='pedal'?0:1.33
      const hit=ray.ray.intersectBox(new T.Box3().setFromCenterAndSize(origin,new T.Vector3(...half).multiplyScalar(2)),new T.Vector3())
      if(hit&&hit.distanceTo(camera.position)<nearest){chosen=id;nearest=hit.distanceTo(camera.position)}
    }
    if(chosen)activate(chosen)
    else focus()
  })
  function tick(time){
    frame=requestAnimationFrame(tick)
    if(!active||document.hidden||!height)return
    if(!changed&&(walker?.active?time-prev<1000/59:paused||time-prev<1000/29))return
    const dt=Math.min(.1,(time-prev)/1000)
    prev=time
    if(!paused)elapsed+=dt
    if(walker?.active){
      walker.update(dt,paused)
      sky.style.transform='scale(1.06)'
      changed=false
    }else{
      let moving=false
      for(const k in pos){
        const diff=target[k]-pos[k]
        if(Math.abs(diff)<.0003||reduced.matches)pos[k]=target[k]
        else {pos[k]+=diff*(1-Math.exp(-dt*(drag?26:7.8)));moving=true}
      }
      changed=moving
      const {angle,tilt,x,y,z,zoom}=pos
      const dist=base/zoom, reach=dist*Math.cos(tilt)
      camera.position.set(x+Math.sin(angle)*reach,y+Math.sin(tilt)*dist,z+Math.cos(angle)*reach)
      const aside=focused==='subscribe'&&width>=1000||focused==='history'&&width>=1150
      if(aside)camera.setViewOffset(width,height,width*.233,0,width,height)
      else if(camera.view?.enabled)camera.clearViewOffset()
      camera.lookAt(x,y,z);camera.updateMatrixWorld()
      crowd.update(paused?0:dt,camera,null,false)
      for(const [id,point,tag] of stops){
        if(!tag)continue
        const ndc=point.clone().project(camera)
        tag.style.left=(ndc.x+1)*50+'%'
        tag.style.top=(1-ndc.y)*50+'%'
        tag.hidden=Math.abs(ndc.x)>.98||Math.abs(ndc.y)>.97
      }
      sky.style.transform='scale(1.06) translateX('+angle*3+'%)'
    }
    // Winter foliage is visible through the south door when looking back.
    // Hide the garden when looking into the sanctuary to save overdraw.
    const inside=walker?.active&&app.dataset.place==='hall'
    trees.visible=!inside||Math.cos(camera.rotation.y)<.35
    for(const tree of sideTrees)tree.visible=!inside
    falling.visible=trees.visible
    const t=elapsed
    pond(t)
    boost=Math.max(0,boost-dt)
    sunlight.intensity=2.19+Math.min(1,boost)*.82
    dummy.quaternion.copy(camera.quaternion)
    if(falling.visible)flakes.forEach(([lx,ly,lz,rate,size],i)=>{
      const x=lx+Math.sin(t*rate+i)*.57, y=15-((ly+t*rate)%15), z=lz+.33*Math.sin(t+i)
      const a=Math.abs(x)
      const roof=(a<6.45&&z<-.04&&y<7.34)||(Math.abs(a-7.88)<2.47&&Math.abs(z-.32)<2.46&&y<3.7)
      dummy.position.set(x,y,z)
      dummy.scale.setScalar(roof?0:size*(walker?.active?Math.min(1,dummy.position.distanceTo(camera.position)*.088):1))
      dummy.updateMatrix();falling.setMatrixAt(i,dummy.matrix)
    })
    falling.instanceMatrix.needsUpdate=true
    renderer.render(scene,camera)
  }
  const ro=new ResizeObserver(resize);ro.observe(canvas)
  resize();tick(performance.now())
  document.fonts.ready.then(()=>{changed=true})
  return {focus,walker,setVisible(visible){active=visible;changed=true},
    pause(p){paused=p;changed=true},
    flash(type){if(!paused){boost=3;kind=type}},
    zoom(s){target.zoom=focused==='roof'?Math.max(1,Math.min(4.3,target.zoom+2.3*s)):Math.max(.91,Math.min(1.79,target.zoom+s));changed=true},
    destroy(){walker?.leave();ro.disconnect();cancelAnimationFrame(frame);renderer.dispose()}}
}
