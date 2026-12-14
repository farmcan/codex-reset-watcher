import * as T from 'three'
import { makeStatue, makeCatStatue } from './statue.js'
import { createFish } from './fish.js'
import { buildLibrary } from './library.js'
import { randomSeries } from './court.js'

const pi=Math.PI, sides=[-1,1], vec=(...p)=>new T.Vector3(...p)
const jade=0x177472, dark=0x321617, red=0xa21e12, gold=0xf7bd53, brass=0xb37422, teal=0x07373c
const wishes=['四季平安','福慧双增','阖家吉祥','所愿皆成','诸事顺遂','广结善缘','风调雨顺','国泰民安','金榜题名']
const verse=['月印禅池万念空','莲开净土尘心静','半盏明灯照客心','一声清磬醒千梦']

// One canvas atlas for all inscriptions and the floral frieze. Lines are
// separate geometry so close lettering stays legible on the gilded woodwork.
function calligraphy(scene){
  const c=document.createElement('canvas'), g=c.getContext('2d')
  c.width=c.height=2048
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const cells=new Map(),positions=[],uv=[]
  const cell=(key,x,y,w,h)=>cells.set(key,[x,y,w,h])
  verse.forEach((k,i)=>cell(k,i*144,0,140,1080))
  wishes.forEach((k,i)=>cell(k,600+102*i,0,96,500))
  cell('佛光普照',600,520,1152,304)
  cell('回头是岸',600,840,1024,240)
  cell('floral',0,1100,1536,220)
  cell('lotus',0,1330,716,716)
  cell('window',734,1330,512,716)
  cell('carpet',1260,1330,768,716)
  function paint(){
    g.clearRect(0,0,2048,2048)
    for(const [word,[x,y,w,h]] of cells){
      if(/^[a-z]/.test(word)) continue
      const vertical=h>w
      g.textAlign='center';g.textBaseline='middle'
      g.font=Math.floor(Math.min(w,h)*.91)+'px TempleInk,KaiTi,serif'
      for(const [i,ch] of [...word].entries()){
        const a=x+w*(vertical?.5:(i+.5)/word.length), b=y+h*(vertical?(i+.52)/word.length:.55)
        g.fillStyle='#712509';g.fillText(ch,a+1,b+4)
        g.fillStyle='#ffdf84';g.fillText(ch,a,b)
      }
    }
    function flower(x,y,r){
      g.save();g.translate(x,y)
      for(let j=0;j<3;j++){
        const size=r*(1-j*.27)
        g.rotate(pi/12);g.fillStyle=['#379888','#aa361b','#f18d3f'][j]
        g.strokeStyle='#ffcd79';g.lineWidth=r*.016
        for(let i=0;i<12;i++){
          g.rotate(pi/6);g.beginPath();g.moveTo(0,0)
          g.bezierCurveTo(-size*.25,-size*.49,-size*.15,-size*.78,0,-size)
          g.bezierCurveTo(size*.15,-size*.78,size*.25,-size*.49,0,0)
          g.fill();g.stroke()
        }
      }
      g.fillStyle='#fed882';g.beginPath();g.arc(0,0,.14*r,0,2*pi);g.fill();g.restore()
    }
    g.fillStyle='#0c4348';g.fillRect(0,1100,1536,220)
    for(let j=0;j<6;j++){
      const x=128+256*j
      flower(x,1210,89)
      for(const s of sides){
        g.strokeStyle='#ebb571';g.lineWidth=4;g.beginPath()
        g.moveTo(x,1210+s*96);g.bezierCurveTo(x+145*s,1210+101*s,x+152*s,1210-66*s,x+98*s,1210-24*s)
        g.stroke()
      }
    }
    g.fillStyle='#0b4246';g.fillRect(0,1330,716,716)
    flower(358,1688,346)
    const light=g.createLinearGradient(0,1330,0,2046)
    light.addColorStop(0,'#7a331c');light.addColorStop(.28,'#d59053');light.addColorStop(.69,'#ffe795');light.addColorStop(1,'#bc6131')
    g.fillStyle=light;g.fillRect(734,1330,512,716)
    g.strokeStyle='#59281a';g.lineWidth=12
    for(let i=0;i<=4;i++)for(let j=0;j<=5;j++){
      const x=734+i*128,y=1330+j*143
      g.beginPath();g.moveTo(x-51,y);g.lineTo(x-51,y+57);g.lineTo(x+51,y+57);g.lineTo(x+51,y-57)
      g.lineTo(x-51,y-57);g.closePath();g.stroke()
    }
    g.fillStyle='#892319';g.fillRect(1260,1330,768,716)
    for(let j=0;j<12;j++)for(let i=0;i<13;i++){
      g.strokeStyle='#ae4430';g.lineWidth=1.7
      g.beginPath();g.moveTo(1260+64*i,1330+62*j);g.lineTo(1292+64*i,1361+62*j);g.lineTo(1260+64*i,1392+62*j);g.stroke()
    }
    for(let i=0;i<3;i++){
      g.strokeStyle=i===1?'#462727':'#f6ad4b';g.lineWidth=i===1?24:4
      g.strokeRect(1266+18*i,1336+18*i,756-i*36,704-i*36)
    }
    for(const x of [1284,2004])for(let i=0;i<14;i++)flower(x,1356+i*51,13)
    map.needsUpdate=true
  }
  paint();document.fonts.load('120px TempleInk',verse.join('')+wishes.join('')).then(paint)
  function panel(word,x,y,z,w,h,ry=0,rx=0){
    const [u,v,a,b]=cells.get(word),q=new T.Euler(rx,ry,0,'YXZ')
    for(const [i,j] of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){
      const p=vec((i-.5)*w,(j-.5)*h,0).applyEuler(q)
      positions.push(x+p.x,y+p.y,z+p.z);uv.push((u+2+(a-4)*i)/2048,1-(v+2+(b-4)*(1-j))/2048)
    }
  }
  function finish(){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    scene.add(new T.Mesh(geo,new T.MeshBasicMaterial({map,alphaTest:.32})))
  }
  return {panel,finish}
}

export function makeHall(scene,renderer,detail){
  const rand=randomSeries(1244)
  const {panel,finish}=calligraphy(scene)
  const lights=[]
  detail(({box,bar,lathe,pillar,ball,bracket,polyline,canopy,lantern})=>{
    function beam(x,y,z,w,h=.31){
      box(x,y,z,w,h,.31,teal)
      for(const s of sides)box(x,y+s*h*.5,z,w+.02,.043,.354,gold)
      for(const s of sides)panel('floral',x,y,z+s*.159,w,h*.92,s<0?pi:0)
    }
    function couplet(x,y,z,h,text,w=.425){
      box(x,y,z,w+.065,h+.1,.104,brass)
      box(x,y,z+.04,w,h,.06,0x241713)
      for(const s of sides){
        box(x+s*(w*.5-.02),y,z+.073,.008,h-.035,.01,gold)
        box(x,y+s*(h*.5-.02),z+.073,w-.04,.01,.01,gold)
      }
      panel(text,x,y,z+.082,w*.91,h*.938)
    }
    function glow(x,y,z,d){lights.push([x,y,z,d])}
    function candle(x,y,z,k){
      lathe(x,y,z,[[.152,0],[.158,.036],[.1,.063],[.034,.17],[.05,.39],[.147,.435],[.151,.473],[0,.473]].map(([r,h])=>[r*k,h*k]),gold,14)
      pillar(x,y+.47*k,z,.057*k,.27*k,0xf2250b)
      pillar(x,y+.74*k,z,.009,.03,dark)
      ball(x,y+.82*k,z,.037*k,.085*k,.037*k,0xfff4a8)
      glow(x,y+.822*k,z,.462*k)
    }
    function hangingLamp(x,y,z,k){
      pillar(x,y,z,.012,6.32-y,brass)
      for(let j=0;j<16;j++){
        const t=pi*j/8,c=Math.cos(t),s=Math.sin(t)
        ball(x+.258*c*k,y-.378*k,z+.258*s*k,.08*k,.36*k,.08*k,0xff8d27)
        if(j%2===0)bar(vec(x+c*.32*k,y-.11*k,z+s*.32*k),vec(x+c*.32*k,y-.66*k,z+s*.32*k),.012,brass)
      }
      for(const [r,h] of [[.18,0],[.31,-.065],[.34,-.105],[.34,-.64],[.31,-.69],[.18,-.76],[.096,-.795]])
        pillar(x,y+h*k,z,r*k,.05*k,brass,r*k,12)
      pillar(x,y-1.15*k,z,.04*k,.35*k,red,.023*k)
      ball(x,y-.85*k,z,.071,.072,.071,gold)
      glow(x,y-.372*k,z,1.21*k)
    }
    function tablet(x,y,z,index){
      box(x,y+.034,z,.354,.066,.246,brass)
      box(x,y+.09,z,.318,.053,.21,red)
      box(x,y+.348,z,.262,.463,.132,gold)
      box(x,y+.354,z+.014,.216,.44,.135,red)
      ball(x,y+.584,z,.127,.105,.062,brass)
      ball(x,y+.605,z+.049,.083,.068,.033,red)
      ball(x,y+.614,z+.083,.036,.033,.01,gold)
      for(const s of sides){
        ball(x+s*.118,y+.541,z,.044,.081,.072,brass)
        box(x+s*.105,y+.353,z+.094,.013,.46,.01,gold)
      }
      panel(wishes[index%wishes.length],x,y+.36,z+.092,.145,.403)
    }
    // Depth is in four spans. Keep the centre clear of columns.
    box(0,6.441,-6.46,10.58,.1,10.4,dark)
    for(const s of sides)box(s*5.201,3.751,-6.45,.11,5.48,10.31,0x6b241a)
    box(0,3.69,-11.32,10.49,5.42,.11,0x631e15)
    for(let i=-3;i<=3;i++)for(let j=0;j<7;j++){
      const x=i*1.5,z=-2.01-j*1.48
      box(x,6.342,z,1.47,.08,1.45,teal)
      box(x,6.286,z,1.286,.044,1.28,gold)
      panel('lotus',x,6.258,z,1.247,1.243,0,pi/2)
    }
    for(let j=0;j<5;j++)beam(0,6.054,-1.34-2.47*j,10.61)
    for(const s of sides){
      const x=s*2.65
      box(x,5.95,-6.41,.28,.33,10.29,teal)
      for(const z of [-3.94,-6.49,-9.19]){
        pillar(x,1,z,.354,.17,0x625142,.31,16)
        pillar(x,1.151,z,.316,.13,brass,.225,16)
        pillar(x,1.28,z,.228,4.54,red,.212,20)
        for(const y of [1.29,1.35,5.14,5.24,5.41])pillar(x,y,z,.24,.043,gold,.24,16)
        bracket(x,5.417,z,1.33)
      }
      for(const [z,i,h] of [[-6.23,s<0?0:1,3.42],[-.977,s<0?2:3,3.42]]){
        couplet(z< -2?x:s*2.25,3.236,z,h,verse[i])
      }
      for(const z of [-3.3,-5.18,-7.9,-10.13]){
        hangingLamp(s*3.87,5.5,z,1.25)
        box(s*5.114,3.58,z,.187,5.27,.21,0x632213)
        panel('window',s*5.13,3.69,z+.99,1.71,2.68,-s*pi/2)
      }
      for(const j of [1,2,3]){
        const x=s*j*1.5
        panel('window',x,3.7,-1.56,1.297,2.42,pi)
        box(x,1.74,-1.557,1.44,1.24,.068,red)
        for(const k of [-1,1])box(x+k*.663,3.54,-1.59,.094,4.94,.106,brass)
      }
      // Two freestanding banks of lotus plaques, with short stepped shelves.
      const tx=s*3.84
      box(tx,2.59,-9.15,2.25,3.14,.25,dark)
      for(const o of sides)pillar(tx+o*1.071,1,-8.99,.068,3.38,red)
      for(let i=0;i<4;i++){
        const y=1.34+.748*i
        box(tx,y-.044,-8.87,2.16,.087,.55,0x621c10)
        box(tx,y-.026,-8.59,2.19,.026,.029,gold)
        for(let j=0;j<5;j++)tablet(tx+(j-2)*.394,y,-8.789,i*5+j+(s>0?5:0))
      }
      beam(tx,4.28,-8.89,2.33,.267)
      for(let j=0;j<4;j++)candle(s*4.67,1,-4.78-j*.76,1.16)
      for(let j=s===1?1:0;j<3;j++){
        const x=s*1.74,z=-3.57-j*.756
        pillar(x,1.045,z,.34,.087,0x762519,.368,24)
        pillar(x,1.129,z,.378,.028,brass,.366,24)
        pillar(x,1.156,z,.363,.08,0xd6531f,.285,24)
      }
    }
    // Dressed stone, narrow grout joints and the woven central runner.
    box(0,1.002,-6.47,10.52,.02,10.42,0x3d2116)
    for(let j=-6;j<=6;j++)for(let k=0;k<13;k++){
      const a=.86+rand()*.27
      box(j*.801,1.022,-1.876-k*.76,.793,.026,.751,new T.Color(0x846453).multiplyScalar(a))
    }
    for(let i=0;i<3;i++)panel('carpet',0,1.041,-2.56-i*1.775,2.081,1.775,0,-pi/2)
    // Tall lotus pedestal, low offering table, bronze vases and fruit.
    for(const [y,w,h,d,col] of [[1.112,5.17,.19,3.22,dark],[1.249,5.07,.117,3.08,gold],[1.425,4.92,.3,2.86,red],[1.611,5.21,.1,3.18,brass],[1.69,5.26,.066,3.27,dark]])
      box(0,y,-9.53,w,h,d,col)
    panel('floral',0,1.42,-8.092,4.9,.26)
    for(const x of [-4.45,-2.45,-1.84,1.84,2.45,4.45]){
      pillar(x,1.046,-10.94,.2,5.17,brass,.16,20)
    }
    for(let j=0;j<35;j++)box((j-17)*.282,3.63,-11.18,.033,5.1,.084,brass)
    for(const s of sides){
      hangingLamp(s*1.826,5.706,-7.651,1.43)
      hangingLamp(s*1.46,5.77,-3.84,.92)
      for(const [x,z] of [[1.64,-7.43],[1.28,-7.43],[2.02,-7.43]]){
        candle(x*s,1.037,z,x===1.64?2.6:2.15)
      }
      const x=s*1.155
      for(const z of [-5.476,-6.137]){
        box(x,1.428,z,.102,.78,.102,dark)
        box(x,1.111,z,.16,.1,.154,brass)
        box(x,1.62,z,.165,.045,.154,brass)
      }
      const u=s*1.133
      lathe(u,1.86,-5.951,[[.127,0],[.135,.05],[.103,.08],[.164,.226],[.126,.33],[.072,.39],[.063,.47],[.098,.51],[.074,.514],[.056,.41]],jade)
      for(const h of [.03,.27,.485])pillar(u,1.86+h,-5.951,h>.33?.087:.151,.028,gold,h>.33?.09:.146,20)
      for(let i=-2;i<=2;i++){
        const a=u+i*.129,b=2.754+rand()*.274,z=-5.95+rand()*.21
        polyline([vec(u,2.321,-5.951),vec((a+u)*.5,2.611,z),vec(a,b,z)],.009,0x604c23)
        for(let j=0;j<6;j++)ball(a+.04*Math.sin(j*1.045),b+.046*Math.cos(j*1.045),z,.04,.04,.035,i%2?0xffc9a8:0xf64838)
        ball(a,b,z+.024,.017,.016,.026,gold)
      }
      pillar(.806*s,1.86,-5.55,.198,.066,brass,.215,20)
      for(let j=0;j<4;j++)ball(.81*s+.098*Math.sin(j*2.09),j===3?2.121:2.008,-5.55+.088*Math.cos(j*2.09),.081,.084,.083,0xff8b19)
    }
    box(0,1.752,-5.801,2.7,.125,1.11,red)
    box(0,1.827,-5.801,2.75,.067,1.174,brass)
    box(0,1.659,-5.433,2.32,.23,.091,dark)
    panel('floral',0,1.644,-5.379,2.145,.199)
    for(const [y,z,word,dir] of [[5.52,-3.654,'佛光普照',1],[5.213,-1.81,'回头是岸',-1]]){
      box(0,y,z,2.41,.698,.123,gold);box(0,y,z+.028*dir,2.339,.644,.131,teal)
      panel(word,0,y,z+.102*dir,2.186,.561,dir<0?pi:0)
      for(const s of sides)pillar(s*.888,y+.343,z,.023,6.35-y-.343,brass)
    }
    // Details to look back at across the bridge.
    for(const s of sides){
      box(s*7.5,1.09,18.73,11.61,2.18,.29,red)
      box(s*7.5,2.256,18.73,11.86,.166,.68,teal)
      box(s*7.5,2.392,18.73,11.91,.13,.706,0xeef7ff)
      pillar(s*1.76,0,18.59,.184,3.67,red)
      lantern(s*1.186,3.116,18.17,1.24)
      bracket(s*1.76,3.45,18.59,1.13)
    }
    beam(0,3.34,18.59,4.87)
    canopy(0,3.76,18.59,5.94,3.14,1.32,.435)
    for(const s of sides){
      const x=-7.88+s*1.131
      lantern(x,2.945,1.423,.72)
      glow(x,2.61,1.425,.62)
    }
    for(const z of [-.833,.14,1.135])beam(-7.88,2.951,z,3.11,.18)
  })
  finish()
  const main=makeStatue()
  main.position.set(0,1.726,-9.487);main.scale.setScalar(1.702);scene.add(main)
  const cat=makeCatStatue()
  cat.scale.setScalar(.288);cat.position.set(-1.56,1.038,-2.583);scene.add(cat)
  const group=new T.Group()
  group.position.set(0,1.862,-5.817);group.scale.setScalar(.247);scene.add(group)
  const fish=createFish(null,{renderer,group})
  buildLibrary(scene)
  const c=document.createElement('canvas')
  c.width=c.height=128
  const g=c.getContext('2d'),grad=g.createRadialGradient(64,64,0,64,64,64)
  for(const [v,col] of [[0,'#ffec9ee0'],[.25,'#ff9e4588'],[.56,'#ff89172b'],[1,'#ff590000']])grad.addColorStop(v,col)
  g.fillStyle=grad;g.fillRect(0,0,128,128)
  const m=new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,transparent:true,depthWrite:false})
  for(const [x,y,z,d] of lights){
    const sprite=new T.Sprite(m);sprite.scale.set(d,d,1);sprite.position.set(x,y,z+.21*d);scene.add(sprite)
  }
  const warm=new T.PointLight(0xffbc76,6.6,8,1.54)
  warm.position.set(-1.14,4.47,-4.92);scene.add(warm)
  const bellLight=new T.PointLight(0xffd69b,3.4,4,1.8)
  bellLight.position.set(-8.79,2.35,1.67)
  scene.add(bellLight)
  return {fish}
}
