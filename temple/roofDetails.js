import * as T from 'three'
import {createCurvedRoofGeometry} from './roof.ts'

const pi=Math.PI, both=[-1,1], V=(x,y,z)=>new T.Vector3(x,y,z)
const slate=0x263e4c, dark=0x172a32, red=0xad3622, jade=0x1b6c62, amber=0xcd8740
const gold=0xffc462, snow=0xe7f2ff, timber=0x652922, bronze=0x955b2b
const field=[0,0,1024,1024], beam=[1024,0,1024,228], eaves=[1024,228,1024,172]
const roundel=[1024,400,256,256], fascia=[1280,400,768,256], soffit=[1024,656,1024,352]
const plain=[1032,1010,32,12]

// The cast tile ends, painted lintels and snow on the tile courses share a map.
// The underlying rolls, wing corners, projecting rafters and ridges are solid.
function paintedSurfaces(){
  const art=document.createElement('canvas')
  art.width=2048;art.height=1024
  const c=art.getContext('2d')
  let state=361
  const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
  const fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const circle=(x,y,r,color)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()
  }
  function paint([x,y,w,h],fn){
    c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip()
    fn(w,h);c.restore()
  }
  function flower(x,y,r){
    c.save();c.translate(x,y);c.scale(r,r)
    for(let i=0;i<8;i++){
      c.rotate(pi/4)
      c.beginPath();c.moveTo(0,.05)
      c.quadraticCurveTo(.42,.52,0,.94);c.quadraticCurveTo(-.42,.52,0,.05)
      c.fillStyle=i%2?'#ec722e':'#bf3624';c.fill()
      c.lineWidth=.045;c.strokeStyle='#ffe5a2';c.stroke()
    }
    circle(0,0,.25,'#ffe99e');circle(0,0,.14,'#e29636')
    c.restore()
  }
  paint(field,(w,h)=>{
    // Overlapping dark glaze courses emerge where snow has slid off the eave.
    fill('#355465',0,0,w,h)
    for(let j=0;j<16;j++){
      const g=c.createLinearGradient(0,j*64,0,j*64+64)
      g.addColorStop(0,'#142735');g.addColorStop(.25,'#294357')
      g.addColorStop(.94,'#42677a');g.addColorStop(1,'#8eacbb')
      fill(g,0,j*64,w,64)
    }
    for(let i=0;i<16;i++){
      const g=c.createLinearGradient(i*64,0,i*64+64,0)
      for(const [p,v] of [[0,'#15253096'],[.37,'#547a8f62'],[.52,'#b7cbd58a'],[.7,'#28435938'],[1,'#182e4389']])g.addColorStop(p,v)
      fill(g,i*64,0,64,h)
    }
    const drifts=Array.from({length:16},()=>rnd()*72)
    for(const [offset,col] of [[18,'#172f43a9'],[9,'#99b7ce'],[0,'#e6f4ff']]){
      c.beginPath();c.moveTo(0,0)
      for(let x=0;x<=w;x+=2){
        const a=2*pi*x/w
        const d=drifts[Math.min(15,x>>6)]
        c.lineTo(x,h-95+offset+49*Math.sin(a)+27*Math.cos(3*a)+12*Math.sin(8*a)-d*(1-Math.cos(16*a))*.5+6*Math.sin(83*a))
      }
      c.lineTo(w,0);c.closePath();c.fillStyle=col;c.fill()
    }
    for(let i=0;i<16;i++){
      const g=c.createLinearGradient(i*64,0,i*64+64,0)
      for(const [p,v] of [[0,'#6188b328'],[.44,'#ffffff62'],[.61,'#cbe2fb45'],[1,'#6188b328']])g.addColorStop(p,v)
      fill(g,i*64,0,64,h)
    }
    // Shallow wind combs and uneven runoff, preserving the glazed courses.
    for(let i=0;i<138;i++){
      const x=rnd()*w,y=rnd()*790,r=12+rnd()*116
      const g=c.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,i%3?'#ffffff51':'#6384a227');g.addColorStop(1,'#ffffff00')
      fill(g,x-r,y-r,2*r,2*r)
    }
    for(let i=0;i<2600;i++)circle(rnd()*w,rnd()*h,rnd()*1.8,'#ffffff38')
  })
  paint(beam,(w,h)=>{
    fill('#092e39',0,0,w,h)
    fill('#286e67',5,5,w-10,h-10)
    fill('#0f4752',20,21,w-40,h-42)
    for(const y of [7,18,h-22,h-11])fill('#ffd080',0,y,w,4)
    c.translate(w/2,h/2)
    for(const s of both){
      c.save();c.scale(s,1)
      c.lineWidth=8;c.strokeStyle='#f4b85d'
      for(let i=0;i<3;i++){
        c.beginPath();c.moveTo(85+117*i,43)
        c.bezierCurveTo(142+117*i,29,228+117*i,-75,152+117*i,-68)
        c.bezierCurveTo(108+117*i,-62,117+117*i,-14,150+117*i,-25)
        c.stroke()
        c.fillStyle='#7ab58d';c.beginPath();c.ellipse(165+117*i,42,42,13,-.48,0,2*pi);c.fill()
      }
      c.restore()
    }
    circle(0,0,93,'#e9b458');circle(0,0,88,'#1a413f')
    flower(0,0,83)
  })
  paint(roundel,()=>{
    for(const [r,col] of [[125,'#101e2a'],[118,'#7294a3'],[112,'#294455'],[99,'#dda35c'],[93,'#183641']])circle(128,128,r,col)
    flower(128,128,91)
  })
  paint(eaves,(w,h)=>{
    // Scalloped drip tiles alternate with round lotus antefixes.
    for(let i=0;i<=8;i++){
      c.save();c.translate(i*w/8,0)
      c.fillStyle='#253c47';c.strokeStyle='#658b9b';c.lineWidth=5
      c.beginPath();c.moveTo(-55,35);c.lineTo(55,35)
      c.quadraticCurveTo(53,127,0,158);c.quadraticCurveTo(-53,127,-55,35)
      c.fill();c.stroke()
      c.lineWidth=4;c.strokeStyle='#e4bc76'
      c.beginPath();c.moveTo(-33,86);c.lineTo(0,136);c.lineTo(33,86);c.stroke()
      circle(0,95,9,'#dcb15d')
      c.restore()
    }
  })
  paint(fascia,(w,h)=>{
    fill('#851b18',0,0,w,h)
    for(const [y,d,col] of [[0,36,'#362421'],[34,15,'#f4bb5b'],[53,41,'#1b7368'],[120,105,'#254654'],[225,15,'#fab858']])fill(col,0,y,w,d)
    for(let i=0;i<8;i++){
      const x=96*i+48
      fill('#912b20',x-40,113,80,108);fill('#e2be75',x-35,121,70,92)
      fill('#335c5a',x-30,126,60,82);flower(x,168,31)
    }
  })
  paint(soffit,(w,h)=>{
    fill('#62231e',0,0,w,h)
    for(let i=0;i<8;i++){
      const x=i*128
      fill('#a04028',x+7,0,110,h);fill('#d08243',x+12,0,7,h)
      fill('#7d2a1b',x+32,0,68,h)
    }
    for(const y of [62,h-60])fill('#da9944',0,y,w,5)
  })
  fill('#ffffff',1024,1008,1024,16)
  const map=new T.CanvasTexture(art)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}

export function makeRoofs({add,box,pillar,lathe,polyline,ball}){
  const material=new T.MeshLambertMaterial({
    map:paintedSurfaces(), vertexColors:true, alphaTest:.36, side:T.DoubleSide,
  })
  let pos=[],uv=[],colors=[],indices=[]
  const color=new T.Color()
  function vertex(p,tex,u,v,tint=0xffffff){
    pos.push(p.x,p.y,p.z)
    uv.push((tex[0]+2+u*(tex[2]-4))/2048,1-(tex[1]+2+v*(tex[3]-4))/1024)
    color.set(tint);colors.push(color.r,color.g,color.b)
  }
  function quad(a,b,c,d,tex,tint,u=0,v=1){
    const i=pos.length/3
    vertex(a,tex,u,0,tint);vertex(b,tex,v,0,tint)
    vertex(c,tex,u,1,tint);vertex(d,tex,v,1,tint)
    indices.push(i,i+2,i+1,i+1,i+2,i+3)
  }
  function takeBatch(){
    if(!indices.length)return
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(indices);g.computeVertexNormals()
    pos=[];uv=[];colors=[];indices=[]
    const layer=new T.Mesh(g,material)
    layer.name='琉璃瓦与彩梁'
    layer.castShadow=layer.receiveShadow=true
    return layer
  }

  // Column-top blocks, cross arms and projecting ends. The three successive
  // overhangs support the eave purlin, leaving the door and its plaque clear.
  function brackets(x,y,z,width,depth,bays){
    const k=width>5?1:.79
    for(const front of [true,false])for(const s of both){
      const span=front?width:depth,count=front?bays:width>9?4:3
      const center=(front?depth:width)/2, step=span/count
      const point=(u,h,d)=>front?V(x+u,y+h,z+s*(center+d)):V(x+s*(center+d),y+h,z+u)
      const block=(u,h,d,w,t,b,col)=>{
        const p=point(u,h*k,d*k)
        box(p.x,p.y,p.z,(front?w:b)*k,t*k,(front?b:w)*k,col)
      }
      for(let i=0;i<=count;i++){
        const u=i*step-span/2
        if(i<count){
          const a=u+.045,b=u+step-.045
          quad(point(a,-.096,.161),point(b,-.096,.161),point(a,-.367,.161),point(b,-.367,.161),beam)
        }
        if(!front&&(i===0||i===count))continue
        block(u,-.292,.217,.205,.11,.225,amber)
        block(u,-.197,.281,.433,.092,.238,red)
        block(u,-.111,.33,.172,.091,.526,jade)
        block(u,-.041,.435,.728,.093,.212,red)
        for(const j of both){
          block(u+j*.172*k,-.112,.299,.113,.092,.226,gold)
          block(u+j*.311*k,.024,.44,.112,.086,.206,jade)
        }
        const hw=.068*k
        quad(point(u-hw,-.044*k,.605*k),point(u+hw,-.044*k,.605*k),
          point(u-hw,-.178*k,.605*k),point(u+hw,-.178*k,.605*k),roundel)
      }
    }
  }

  // Roof guardians repeat down the hips in diminishing sizes.
  let finial,bird
  function guardian(p,s,t,k){
    if(!bird){
      const shape=new T.Shape()
      shape.moveTo(-.132,0);shape.lineTo(.092,0);shape.lineTo(.082,.098)
      shape.lineTo(.147,.14);shape.lineTo(.085,.171);shape.lineTo(.038,.239)
      shape.lineTo(-.023,.205);shape.lineTo(-.01,.107)
      shape.quadraticCurveTo(-.106,.086,-.167,.176)
      shape.quadraticCurveTo(-.181,.082,-.112,.048)
      shape.closePath()
      bird=new T.ExtrudeGeometry(shape,{depth:.112,bevelEnabled:false,curveSegments:3})
      bird.translate(0,0,-.056)
    }
    add(bird,amber,p.x,p.y,p.z,V(k,k,k),new T.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(-t,s)))
  }
  // Mirror a single relief of the ridge-swallowing chiwen at both ends.
  function chiwen(x,y,z,s,k){
    if(!finial){
      const outline=new T.Shape()
      outline.moveTo(-.35,0)
      outline.lineTo(.26,0)
      outline.bezierCurveTo(.4,.13,.315,.35,.39,.46)
      outline.quadraticCurveTo(.66,.86,.36,1.02)
      outline.quadraticCurveTo(.46,.76,.23,.68)
      outline.quadraticCurveTo(.04,.58,-.08,.75)
      outline.quadraticCurveTo(-.06,.48,.09,.43)
      outline.lineTo(-.21,.38);outline.lineTo(-.32,.29)
      outline.lineTo(-.24,.22);outline.lineTo(-.09,.16);outline.lineTo(-.34,.11);outline.closePath()
      finial=new T.ExtrudeGeometry(outline,{depth:.235,bevelSegments:1,steps:1,curveSegments:5,bevelSize:.025,bevelThickness:.026})
      finial.translate(0,0,-.1175)
    }
    add(finial,amber,x,y,z,V(k,k,k),new T.Quaternion().setFromAxisAngle(V(0,1,0),s<0?pi:0))
    const p=(u,h,a)=>V(x+s*u*k,y+h*k,z+a*k)
    for(const t of both){
      const face=(u,h)=>p(u,h,t*.167)
      polyline([face(-.23,.29),face(.025,.34),face(.209,.283),face(.248,.45),face(.086,.566)],.026*k,gold,8)
      polyline([face(.28,.196),face(.331,.377),face(.314,.512),face(.186,.622)],.024*k,bronze,8)
      const eye=face(-.092,.255)
      ball(eye.x,eye.y,eye.z,.067*k,.067*k,.026*k,dark)
      ball(eye.x,eye.y,eye.z+t*.02*k,.031*k,.031*k,.011*k,gold)
    }
    polyline([p(-.019,.647,0),p(.158,.522,0),p(.379,.606,0),p(.433,.779,0)],.046*k,bronze,7)
    polyline([p(.15,.63,0),p(.32,.68,0),p(.404,.79,0),p(.356,1.012,0)],.038*k,snow,6)
  }

  function canopy(x,y,z,w,d,h,up,pyramid=false,detail=1,skirt=false){
    const gable=!pyramid&&!skirt, W=w/2,D=d/2
    const k=detail?Math.min(1,w/7.3):.48
    const {geometry,heightAt,ridgeHalf:R}=createCurvedRoofGeometry({
      width:w,depth:d,rise:h,shape:gable?'xieshan':pyramid?'pyramid':'flatHip',upturn:up,
      segmentsX:detail?30:12,segmentsZ:detail?24:12,
    })
    const point=(u,t,dy=0)=>V(x+u,y+heightAt(u,t)+dy,z+t)
    add(geometry,detail?timber:snow,x,y,z)

    const spring=D-W+R
    if(pyramid&&detail&&w<5){
      // Paint on the short wooden drum below the pavilion finial.
      for(const s of both)for(let i=-1;i<=1;i++){
        const c=x+i*.77
        quad(V(c-.38,y-.06,z+s*1.314),V(c+.38,y-.06,z+s*1.314),
          V(c-.38,y-.218,z+s*1.314),V(c+.38,y-.218,z+s*1.314),beam)
        box(c,y-.366,z+s*1.174,.62,.258,.023,timber)
        for(let j=-2;j<=2;j++)box(c+j*.108,y-.373,z+s*1.193,.064,.187,.017,0xfaa748)
      }
    }
    for(const s of both)for(const front of [true,false]){
      const along=front?W:D,cross=front?D:W
      const at=(u,t,h=0)=>front?point(u,s*t,h):point(s*t,u,h)
      const edge=(u,offset,dy)=>{
        const p=at(u,cross,dy)
        if(front)p.z+=s*offset
        else p.x+=s*offset
        return p
      }
      if(!detail){
        const path=Array.from({length:15},(_,j)=>edge(along*(j/7-1),0,-.065))
        polyline(path,.072,slate,14,5)
        polyline(path.map(p=>p.add(V(0,.086,0))),.042,snow,14,4)
        continue
      }
      const count=Math.ceil(2*along/(.222*k))
      const pitch=2*along/count
      const near=front?s>0:x*s<0
      // Fit each roll from the eave to the relevant line of intersection.
      const start=u=>{
        const a=Math.abs(u)
        if(gable) return front ? (a<=R?0:spring+a-R) : Math.max(R+.0003,W-D+a)
        const diagonal=front?D*Math.max(0,(a-R)/(W-R)):R+(W-R)*a/D
        return skirt?Math.max(cross-2.23,diagonal):diagonal
      }
      const rows=gable?14:skirt?5:7, steps=near?4:2
      const stride=rows+1
      // Adjacent courses repeat in atlas space, sharing vertices everywhere
      // except texture seams. Roll crests lift above the wind-scoured channels.
      for(let first=0;first<count;first+=16){
        const length=Math.min(count-first,16)
        for(let i=0;i<=length*steps;i++){
          const u=-along+pitch*(first+i/steps),lo=start(u)
          const arc=(1-Math.cos(2*pi*i/steps))*.5
          const drift=.016*Math.sin(3*u)+.012*Math.cos(7*u+z)
          for(let j=0;j<=rows;j++){
            const f=j/rows,t=lo+(cross-lo)*f
            const bank=.093+drift+.023*Math.sin(5*t+u)+.019*Math.cos(t*3-u*2.3)
            const amount=Math.min(1,Math.max(0,(.99-f)*6))
            const rise=bank*amount*k+arc*(.305-.206*amount)*pitch
            const index=pos.length/3
            vertex(at(u,t,rise+.013*k),field,i/steps/16,f)
            if(i&&j)indices.push(index-stride-1,index-stride,index,index-stride-1,index,index-1)
          }
        }
      }

      // Carpenter's fascia, tile mouths, fanned rafters and soffit boards.
      const inset=Math.min(1.36,Math.min(W,D)*.49)
      for(let i=0;i<count;i++){
        const a=-along+pitch*i,b=a+pitch,u=a+pitch*.5
        const A=(o,h)=>edge(a,o*k,h*k), B=(o,h)=>edge(b,o*k,h*k)
        const from=(i%8)/8, to=from+.125
        quad(A(0,.025),B(0,.025),A(0,-.29),B(0,-.29),fascia,0xffffff,from,to)
        quad(A(.026,.071),B(.026,.071),A(.026,-.151),B(.026,-.151),eaves,0xffffff,from,to)
        const r=.417*pitch
        quad(edge(u-r,.049*k,.005+r),edge(u+r,.049*k,.005+r),
          edge(u-r,.049*k,.005-r),edge(u+r,.049*k,.005-r),roundel)
        const inner=(u,h)=>at(u*(1-inset/along),cross-inset,h*k)
        quad(A(-.014,-.179),B(-.014,-.179),inner(a,-.174),inner(b,-.174),soffit,0xffffff,from,to)
        if(near){
          // A rolled return behind the lotus face keeps the glazed ends
          // visibly thick even when seen from directly under the eaves.
          const lip=(n,d)=>edge(u+.934*r*Math.cos(n*pi/4),d*k,.005+.934*r*Math.sin(n*pi/4))
          for(let j=0;j<8;j++)quad(lip(j,0),lip(j+1,0),lip(j,.048),lip(j+1,.048),plain,slate)
          const f=(du,h)=>edge(u+du,-.063*k,h*k)
          const g=(du,h)=>inner(u+du,h)
          const rw=.18*pitch
          quad(f(-rw,-.238),f(rw,-.238),g(-rw,-.232),g(rw,-.232),plain,red)
          for(const side of both){
            const du=side*rw
            quad(f(du,-.135),g(du,-.123),f(du,-.238),g(du,-.232),plain,side===1?timber:amber)
          }
        }
      }
    }

    // Sloping hanging ridges meet the corner hips. The two lower roofs
    // terminate at the upper walls, so they have no independent crest.
    if(gable){
      box(x,y+h+.133*k,z,2*R+.075*k,.284*k,.257*k,slate)
      box(x,y+h+.21*k,z,2*R+.17*k,.058*k,.289*k,gold)
      box(x,y+h+.307*k,z,2*R+.213*k,.139*k,.305*k,dark)
      const num=Math.max(3,Math.round(2*R/.85)),dx=2*R/num
      for(const s of both)for(let i=0;i<num;i++){
        const a=x-R+i*dx,b=a+dx,u=z+s*.132*k
        quad(V(a,y+h+.174*k,u),V(b,y+h+.174*k,u),V(a,y+h+.018*k,u),V(b,y+h+.018*k,u),beam)
      }
      const cap=Array.from({length:21},(_,i)=>V(x+R*(i/10-1),y+h+(.378+.017*Math.sin(i*1.53))*k,z))
      polyline(cap,.088*k,snow,20,6)
      for(const s of both){
        chiwen(x+s*R,y+h+.071*k,z,s,k)
        const end=point(s*(R+.001),0,.04)
        const span=2*spring
        box(end.x,end.y,z,.27*k,.145*k,span,slate)
        box(end.x,end.y+.082*k,z,.247*k,.041*k,span,gold)
        for(let j=-5;j<=5;j++){
          const t=spring*j/6
          const p=point(s*R,t)
          box(end.x+s*.056*k,(p.y+end.y)*.5,z+t,.069*k,Math.max(.02,p.y-end.y),.073*k,j===0?gold:red)
        }
        for(const t of both){
          const path=Array.from({length:13},(_,i)=>point(s*R,t*spring*i/12,.1*k))
          polyline(path,.118*k,slate,12,6)
          polyline(path.map(p=>p.clone().add(V(s*.107*k,-.097*k,0))),.043*k,gold,12)
          polyline(path.map(p=>p.clone().add(V(0,.099*k,0))),.058*k,snow,12)
        }
      }
    }else if(!skirt){
      const scale=detail?k:.45
      lathe(x,y+h,z,[[.261,0],[.201,.132],[.104,.187],[.114,.247],[.223,.306],[.172,.372],[.095,.413],[.037,.968],[0,1.18]]
        .map(([r,a])=>[r*scale,a*scale]),bronze,10)
      for(let i=0;i<4;i++)pillar(x,y+h+(.454+.095*i)*scale,z,(.149-i*.022)*scale,.042*scale,gold)
      ball(x,y+h+.889*scale,z,.094*scale,.146*scale,.094*scale,gold)
    }else{
      for(const s of both){
        const r=point(0,s*(D-1.99),.106)
        box(x,r.y,r.z,w-3.82,.133,.139,slate)
        box(x,r.y+.068,r.z,w-3.86,.056,.131,snow)
        const p=point(s*(W-1.94),0,.084)
        box(p.x,p.y,z,.14,.146,d-3.9,slate)
      }
    }
    for(const s of both)for(const t of both){
      const start=gable?spring:skirt?D-2.05:0
      const path=Array.from({length:13},(_,i)=>{
        const q=start+(D-start)*i/12
        return point(s*(gable?W-D+q:R+(W-R)*q/D),t*q,.091*k)
      })
      const end=path.at(-1)
      path.push(end.clone().add(V(s*.125*k,.229*k,t*.125*k)))
      path.push(end.clone().add(V(s*.156*k,.387*k,t*.156*k)))
      polyline(path,.125*k,slate,16,6)
      polyline(path.slice(0,14).map(p=>p.clone().add(V(0,.113*k,0))),.062*k,snow,16,5)
      if(!detail)continue
      for(let i=0;i<(pyramid?2:3);i++){
        const q=path[11-2*i].clone()
        q.y+=.135*k
        guardian(q,s,t,(1.07-.17*i)*k)
      }
      // Wing beam and carved terminal returned over the four corner bells.
      const under=path.slice(5,14).map(p=>p.clone().add(V(0,-.298*k,0)))
      polyline(under,.101*k,red,9,6)
      polyline(under.map(p=>p.clone().add(V(0,-.074*k,0))),.043*k,gold,9)
      const tip=path.at(-1)
      const curl=tip.clone().add(V(-s*.09*k,.186*k,-t*.09*k))
      polyline([tip.clone().add(V(-s*.208*k,-.269*k,-t*.208*k)),tip,curl],.062*k,gold,6)
      ball(tip.x,tip.y,tip.z,.121*k,.102*k,.12*k,slate)
      ball(curl.x,curl.y,curl.z,.058*k,.059*k,.058*k,amber)
      const bx=end.x-s*.081*k,bz=end.z-t*.081*k,by=end.y-.29*k
      pillar(bx,by-.218*k,bz,.015*k,.23*k,bronze)
      lathe(bx,by-.435*k,bz,[[.109,0],[.086,.026],[.066,.134],[.03,.164],[0,.169]]
        .map(([r,a])=>[r*k,a*k]),gold,8)
      pillar(bx,by-.567*k,bz,.012*k,.181*k,bronze)
      box(bx,by-.627*k,bz,.073*k,.14*k,.023*k,red,pi/4)
    }
  }
  return {canopy,brackets,takeBatch}
}
