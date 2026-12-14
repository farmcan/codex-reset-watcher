import * as T from 'three'
import {createCurvedRoofGeometry} from './roof.ts'

const v=(...p)=>new T.Vector3(...p)
const snow=0xf2f9ff, frost=0xc9def0
const pi=Math.PI, sides=[-1,1]
const lacquer=0xa92f1e, crimson=0x802218, wood=0x50241d, dark=0x352425, gild=0xf5ba57, bronze=0xb57b38,
      teal=0x19605b, pine=0x1d3841, roof=0x315061, ivory=0xf2dcac, stone=0xbeb5a4
export function randomSeries(x){
  return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}
}

// Collect static architecture by vertex, so thousands of tiles, struts and
// railings share a single render pass and shadow pass.
export function buildCourt(scene) {
  const rand=randomSeries(739)
  let positions=[], normals=[], colors=[], indices=[]
  const cube=new T.BoxGeometry(), cyl=new T.CylinderGeometry(1,1,1,8), sphere=new T.SphereGeometry(1,10,7)
  const quat=new T.Quaternion(), m=new T.Matrix4(), n=new T.Matrix3(), a=v(), b=v(), c=new T.Color()
  const axis=v(0,1,0), unit=v(1,1,1)
  function add(g,color,x,y,z,scale=unit,q=null,shade=0){
    const offset=positions.length/3
    m.compose(a.set(x,y,z),q||quat.identity(),scale)
    n.getNormalMatrix(m)
    c.set(color)
    const p=g.attributes.position, normal=g.attributes.normal
    for(let i=0;i<p.count;i++){
      a.fromBufferAttribute(p,i).applyMatrix4(m)
      b.fromBufferAttribute(normal,i).applyNormalMatrix(n)
      positions.push(a.x,a.y,a.z)
      normals.push(b.x,b.y,b.z)
      const ao=shade?1-shade*(.5-p.getY(i)):1
      colors.push(c.r*ao,c.g*ao,c.b*ao)
    }
    if(g.index)for(const i of g.index.array)indices.push(offset+i)
    else for(let i=0;i<p.count;i++)indices.push(offset+i)
  }
  const box=(x,y,z,w,h,d,col,rot=0)=>add(cube,col,x,y,z,v(w,h,d),rot?quat.setFromAxisAngle(axis,rot):null,.14)
  const ball=(x,y,z,w,h,d,col)=>add(sphere,col,x,y,z,v(w,h,d))
  function pillar(x,y,z,r,h,col,rTop=r,s=8){
    const g=r===rTop&&s===8?cyl:new T.CylinderGeometry(rTop/r,1,1,s)
    add(g,col,x,y+h/2,z,v(r,h,r),null,.25)
  }
  function bar(p1,p2,r,col,depth=0){
    const delta=v().subVectors(p2,p1), length=delta.length(), mid=p1.clone().lerp(p2,.5)
    add(depth?cube:cyl,col,mid.x,mid.y,mid.z,v(r,length+.006,depth||r),quat.setFromUnitVectors(axis,delta.normalize()))
  }
  const polyline=(points,r,col,segments=12,s=5)=>{
    const path=new T.CatmullRomCurve3(points)
    add(new T.TubeGeometry(path,segments,r,s,false),col,0,0,0)
  }
  const tint=(col,d=.14)=>new T.Color(col).multiplyScalar(1+(rand()-.5)*d)
  function lathe(x,y,z,profile,col,s=20){
    add(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),s),col,x,y,z)
  }
  const signs=[]
  function sign(x,y,z,w,h,words){
    box(x,y,z,w+.07,h+.07,.125,wood)
    box(x,y,z+.07,w,h,.035,gild)
    box(x,y,z+.096,w-.07,h-.07,.035,0x172e37)
    signs.push({x,y,z:z+.118,w:w-.1,h:h-.1,words})
  }
  // Low repeating tile ribs follow the two slopes up to the diagonal ridge.
  function canopy(x,y,z,w,d,h,up,pyramid=false,detail=1){
    const top=createCurvedRoofGeometry({width:w,depth:d,rise:h,shape:pyramid?'pyramid':'hip',upturn:up,
      segmentsX:detail?48:20,segmentsZ:detail?30:16})
    const {geometry,heightAt,ridgeHalf:ridge}=top
    const W=w/2,D=d/2
    // Relax the ridge and tighten the sweep of the four eaves.
    const point=(u,t,dy=0)=>v(x+u,y+heightAt(u,t)+dy,z+t)
    add(geometry,roof,x,y,z)
    const ice=geometry.clone(), pos=ice.attributes.position
    for(let i=0;i<pos.count;i++){
      const u=pos.getX(i), t=pos.getZ(i)
      pos.setY(i,pos.getY(i)+.09+.012*Math.sin(3*t+u)+.008*Math.cos(12*u+t*4))
    }
    ice.computeVertexNormals()
    add(ice,snow,x,y,z)
    const r=Math.max(.041,Math.min(.093,w*.013))
    for(const sign of sides){
      for(const front of [true,false]){
        const along=front?W:D,cross=front?D:W
        const at=(u,k,dy)=>front?point(u,sign*k,dy):point(sign*k,u,dy)
        const edge=Array.from({length:17},(_,i)=>at(along*(i/8-1),cross,-r*.76))
        polyline(edge,r*1.58,pine,22,7)
        polyline(edge.map(p=>p.clone().add(v(0,r*1.58,0))),r*.84,snow,32,6)
        polyline(edge.map(p=>p.clone().add(v(0,-r*1.55,0))),r*.51,gild,24)
        polyline(edge.map(p=>p.clone().add(v(0,-r*2.64,0))),r*.8,crimson,24)
        if(!detail)continue
        const count=Math.ceil(along*2/.18)
        for(let i=0;i<count;i++){
          const u=along*((i+.5)*2/count-1)
          const low=front?D*Math.max(0,(Math.abs(u)-ridge)/(W-ridge)):ridge+(W-ridge)*Math.abs(u)/D
          const pts=Array.from({length:6},(_,k)=>at(u,low+(cross-low)*k/5,.01))
          polyline(pts.map(p=>p.clone().add(v(0,.073,0))),.031,tint(0xe0edff,.14),7,4)
          if(i%7===0 && w>6){
            const q=pts.at(-1)
            pillar(q.x,y+heightAt(q.x-x,q.z-z)-.39,q.z,.006,.32,frost,.041,5)
          }
          const tile=pts[5]
          add(cyl,i%4===0?bronze:pine,tile.x,tile.y-.018,tile.z,v(.058,.095,.058),
            quat.setFromAxisAngle(front?v(1,0,0):v(0,0,1),pi/2))
        }
      }
      for(const sz of sides){
        const pts=Array.from({length:12},(_,i)=>point(sign*(ridge+(W-ridge)*i/11),sz*D*i/11,r*.94))
        const tip=pts.at(-1)
        pts.push(tip.clone().add(v(sign*.19,.19,sz*.19)))
        polyline(pts,r*1.52,0x274555,17)
        polyline(pts.map(p=>p.clone().add(v(0,r*1.42,0))),r*.69,snow,17)
        if(detail)for(let j=9;j<=11;j++){
          const p=pts[j], size=r*(1+(j-9)*.25)
          pillar(p.x,p.y+r,p.z,size,size*1.7,bronze,size*.43)
          ball(p.x,p.y+r+size*1.77,p.z,size*.66,size*.69,size*.66,gild)
        }
      }
    }
    if(!pyramid){
      box(x,y+h+.078,z,2*ridge+.28,.205,.21,pine)
      box(x,y+h+.215,z,2*ridge+.32,.066,.23,gild)
      for(const s of sides){
        const xx=x+s*(ridge+.07)
        polyline([v(xx-s*.22,y+h+.1,z),v(xx,y+h+.25,z),v(xx+s*.09,y+h+.49,z),v(xx-s*.075,y+h+.59,z)],.104,bronze,9)
        ball(xx,y+h+.32,z,.094,.095,.125,gild)
      }
      pillar(x,y+h+.24,z,.115,.24,bronze,.058)
      ball(x,y+h+.47,z,.091,.12,.09,gild)
    }
    else{
      pillar(x,y+h,z,.17,.16,gild,.13)
      pillar(x,y+h+.1,z,.11,.86,bronze,.008)
      for(let i=0;i<4;i++)pillar(x,y+h+.17+i*.123,z,.14-i*.019,.053,gild)
    }
  }
  function lantern(x,y,z,k=1){
    pillar(x,y-.23*k,z,.019,.36*k,wood)
    ball(x,y-.44*k,z,.23*k,.29*k,.23*k,0xfe471c)
    for(let i=-1;i<=1;i+=2){
      pillar(x,y-(.46-i*.246)*k,z,.165*k,.045*k,gild)
      pillar(x,y-(.46-i*.202)*k,z,.181*k,.014*k,0xffbc55)
    }
    pillar(x,y-.89*k,z,.036*k,.2*k,0xf23715,.02*k)
    ball(x,y-.772*k,z,.042*k,.052*k,.042*k,gild)
  }
  function bracket(x,y,z,k){
    for(let i=0;i<3;i++){
      box(x,y+i*.124*k,z,k*(.28+.24*i),.129*k,k*(.24+.26*i),[gild,teal,bronze][i])
      for(const s of sides)box(x+s*k*(.1+.109*i),y+(.075+i*.124)*k,z,.118*k,.135*k,(.27+.27*i)*k,i===2?teal:lacquer)
    }
  }
  function rail(x,y,z,len,alongZ,count,red=false){
    const col=red?crimson:0xd7ccb4
    const at=(t,a,b)=>box(x+(alongZ?0:t),y+a,z+(alongZ?t:0),alongZ?b[1]:b[0],b[2],alongZ?b[0]:b[1],b[3])
    at(0,.614,[len,.078,.139,snow])
    at(0,.52,[len,.125,.092,col])
    at(0,.16,[len,.083,.116,col])
    for(let i=0;i<=count;i++){
      const t=len*(i/count-.5)
      at(t,.31,[.137,.137,.68,col])
      at(t,.646,[.176,.176,.069,red?gild:ivory])
      at(t,.706,[.097,.097,.075,red?bronze:stone])
      ball(x+(alongZ?0:t),y+.77,z+(alongZ?t:0),.122,.068,.122,snow)
      if(i<count)for(let j=1;j<4;j++)at(t+len*j/(4*count),.32,[.058,.057,.32,col])
    }
  }
  function steps(x,z,w,h,n,bottom=0){
    for(let i=0;i<n;i++){
      const y=bottom+h*(1-i/n)
      box(x,(y+bottom)/2,z+i*.25,w,y-bottom,.26,tint(stone))
      box(x,y-.03,z+i*.25,w+.05,.068,.31,0xcbd3d8)
      for(const side of sides)ball(x+side*(w*.5-.18),y+.012,z+i*.25,w*(.06+.023*Math.sin(i)),.054,.15,snow)
    }
    for(const s of sides){
      const xx=x+s*w*.5
      bar(v(xx,bottom+h+.1,z-.17),v(xx,bottom+.09,z+n*.25),.21,0xc7bda9,.18)
      box(xx,bottom+.16,z+n*.25,.29,.38,.27,ivory)
    }
  }
  function platform(x,z,y,w,d){
    box(x,(y-.06)/2,z,w,y-.06,d,0xb7a892)
    box(x,y-.1,z,w+.24,.19,d+.24,0xe8d5ae)
    box(x,y-.235,z,w+.1,.086,d+.1,0x807b70)
    box(x,.068,z,w+.21,.13,d+.21,stone)
  }
  function frame(x,z,y,w,d,h,bays,open=false){
    for(const sz of sides){
      const zz=z+sz*d/2
      box(x,y+h-.24,zz,w+.51,.26,.26,teal)
      box(x,y+h-.39,zz,w+.46,.075,.28,gild)
      box(x,y+h-.05,zz,w+.42,.11,.27,lacquer)
      for(let i=0;i<=bays;i++){
        const xx=x+(i/bays-.5)*w
        const r=w>5?.18:.106
        pillar(xx,y,zz,r*1.29,.21,stone)
        pillar(xx,y+.17,zz,r,h-.36,lacquer)
        for(const o of [.232,h-.53,h-.445])pillar(xx,y+o,zz,r*1.08,.045,gild)
        bracket(xx,y+h-.12,zz,.96)
        if(i===bays)continue
        const b=w/bays
        box(xx+b/2,y+h-.25,zz,b*.67,.095,.294,0x2b8280)
        box(xx+b/2,y+h-.25,zz,.117,.12,.305,ivory,pi/4)
        if(!open){
          const xm=xx+b/2,zw=zz-sz*.22
          if(i===(bays-1)/2&&sz===1){
            // Leave the whole centre bay open. The two leaves fold inwards.
            for(const s of sides){
              const u=xm+s*(b/2-.045)
              box(u,y+h*.42,zw-b*.235,.075,h*.84,b*.47,wood)
              for(let j=0;j<3;j++)for(let k=0;k<7;k++)
                ball(u-s*.044,y+.23+k*h*.11,zw-b*(.09+j*.135),.022,.028,.028,gild)
              for(let j=0;j<4;j++)box(u,y+.08+j*h*.258,zw-b*.235,.09,.065,b*.47,bronze)
            }
            box(xm,y+.024,zw,b,.048,.235,bronze)
            box(xm,y+h-.505,zw,b,.19,.24,wood)
            continue
          }
          box(xm,y+(h-.33)/2,zw,b,h-.33,.17,wood)
          for(const s of sides){
            const xf=xm+s*b*.23,a=b*.43
            box(xf,y+h*.39,zw+.16,a,h*.78,.09,crimson)
            box(xf,y+h*.512,zw+.21,a*.86,h*.43,.028,0xf6ae51)
            for(let l=-2;l<=2;l++)box(xf+l*a*.15,y+h*.512,zw+.236,.023,h*.45,.022,wood)
            for(let l=-1;l<=1;l++)box(xf,y+h*(.51+l*.107),zw+.237,a*.94,.038,.025,wood)
            box(xf,y+h*.171,zw+.214,a*.73,h*.155,.037,lacquer)
          }
        }
      }
    }
    for(const s of sides){
      const xx=x+s*w*.5
      if(!open)box(xx,y+h*.44,z,.17,h*.88,d,crimson)
      box(xx,y+h-.21,z,.26,.36,d+.4,teal)
      for(let i=1;i<=(w>9?3:2);i++){
        const zz=z+d*(i/(w>9?4:3)-.5)
        pillar(xx,y,zz,.11,h,lacquer)
        bracket(xx,y+h-.1,zz,.94)
      }
    }
    box(x,y+h+.15,z,w+.84,.22,d+.72,wood)
  }


  // Mountain monastery. The side halls stay distinct at a small scale.
  // Seven bays, four spans in depth and three eaves, after Lingyin's main hall.
  platform(0,-6.41,1,11.58,12.47)
  steps(0,-.09,3.85,1,6)
  frame(0,-6.45,1,10.5,10.4,5.45,7)
  canopy(0,6.53,-6.45,13.18,13.04,2.02,.57)
  for(const [y,w,d,r] of [[7.03,9.36,8.92,1.87],[8.61,8.22,7.43,2.4]]){
    frame(0,-6.45,y,w,d,1.44,7,true)
    box(0,y+.69,-6.45,w,1.34,d,crimson)
    for(let j=-3;j<=3;j++){
      const x=j*w/7
      box(x,y+.54,-6.45+d/2,w/9,.65,.04,wood)
      for(let k=-3;k<=3;k++)box(x+k*w/76,y+.54,-6.41+d/2,w/113,.51,.044,0xffb557)
    }
    canopy(0,y+1.5,-6.45,w+2.5,d+2.02,r,.55)
  }
  sign(0,5.48,-.86,2.96,1.07,'重置寺')
  for(const s of sides){
    for(const k of [1.59,3.15,4.66])lantern(s*k,5.26,-.93,k===1.59?1.78:1.24)
    rail(s*3.98,1,-.32,3.55,false,5)
    rail(s*5.63,1,-5.84,10.87,true,12)
    const x=s*7.88,z=.32
    platform(x,z,.57,4.13,4.16)
    steps(x,2.51,2.1,.57,3)
    frame(x,z,.57,3.04,3.02,2.53,s<0?1:3,s<0)
    if(s<0){
      const z=-.05
      lathe(x,.94,z,[[.84,0],[.85,.095],[.77,.19],[.67,.52],[.63,1.45],[.52,1.63],[.31,1.76],[0,1.79]],0xbb8739)
      for(const [y,r] of [[1.05,.86],[1.27,.755],[1.39,.73],[2.18,.67],[2.27,.67],[2.48,.605]])pillar(x,y,z,r,.046,gild,r,24)
      for(let i=0;i<14;i++){
        const a=i*pi/7
        ball(x+.667*Math.sin(a),1.82,z+.667*Math.cos(a),.053,.06,.053,gild)
      }
      for(const s of sides){
        for(let i=0;i<6;i++){
          const theta=i*Math.PI/3
          const pts=Array.from({length:9},(_,j)=>{
            const a=theta+j*Math.PI/24
            return v(x+.693*Math.sin(a),1.81+s*(.12+.135*Math.sin(j*Math.PI/8)),z+.693*Math.cos(a))
          })
          polyline(pts,.016,gild,10)
        }
      }
      pillar(x,2.7,z,.114,.57,wood)
      bar(v(x-.95,1.36,z-.91),v(x+.95,1.36,z-.91),.138,wood)
      for(const o of [-.67,.67]){
        pillar(x+o,1.37,z-.91,.014,1.84,bronze)
        bar(v(x+o,1.36,z-.91),v(x+o+.08,1.36,z-.91),.145,gild)
      }
    }
    canopy(x,3.19,z,5.28,5.15,1.3,.33,true)
    box(x,4.13,z,2.33,.87,2.33,crimson)
    box(x,4.35,z,2.62,.18,2.62,teal)
    canopy(x,4.49,z,4.13,3.99,1.26,.31,true)
    for(const i of sides)lantern(x+i*1.54,3.04,z+1.75,1.04)
    sign(x,s<0?2.65:2.47,z+1.87,s<0?1.02:1.28,s<0?.4:.45,s<0?'钟楼':'藏经阁')
    // Stone parapets keep the courtyard open to the sky.
    rail(s*6.47,.015,4.28,9.45,false,10)
    rail(s*11.13,.015,-1.8,12.14,true,13)
    box(s*8.27,2.24,-6.56,7.85,.14,.78,snow)
    box(s*8.27,1,-6.56,7.8,2,.35,lacquer)
    box(s*8.27,2.02,-6.56,7.87,.22,.67,pine)
    for(let j=0;j<31;j++)box(s*(4.42+j*.254),2.15,-6.56,.072,.065,.74,roof)
  }
  // Distant pagoda
  for(let i=0;i<5;i++){
    const w=3.25-i*.39, x=6.8, z=-14
    box(x,i*1.52+.8,z,w,1.76,w,crimson)
    for(const s of [-1,0,1]){
      box(x+s*w*.32,i*1.52+.84,z+w/2,.29,.5,.07,wood)
      box(x+s*w*.32,i*1.52+.81,z+w/2+.04,.16,.37,.02,0xffc269)
    }
    canopy(x,i*1.52+1.21,z,w+1.63,w+1.63,1.11,.31,true,0)
  }
  const rocks=new T.DodecahedronGeometry(1,0)
  box(0,-.6,-2,22.6,1.18,13.1,0x798ca4)
  for(let i=-10;i<=10;i++)for(let j=-7;j<5;j++){
    const col=Math.abs(i)<=1?0xbfc6d1:0xcbdbea
    box(i*1.067,-.055,(j-.47)*.99,1.052,.11,.97,tint(col,.14))
  }
  for(const s of sides){
    box(s*1.68,.006,1.96,.12,.04,5.14,snow)
    for(let i=0;i<46;i++){
      const x=s*(2.08+rand()*10),z=4.57+rand()*.66
      add(rocks,tint(0x777668,.6),x,-.64,z,v(.68*rand()+.11,.25+rand()*.4,.55),quat.setFromAxisAngle(axis,i))
    }
    for(let j=0;j<50;j++){
      const x=s*(11.07+rand()*3.2),z=rand()*16.8-11.55
      add(rocks,tint(0x545952,.45),x,-.47,z,v(1+rand(),rand()*2.02+.66,1.15),quat.setFromAxisAngle(axis,j))
      if(j%3)ball(x,.8,z,.85,.75,.84,tint(frost,.57))
    }
    for(const [x,z,k] of [[4.56,.88,1.3],[9.15,-3.9,1.64],[10.28,3.35,.77],[3.32,1.85,.6]]){
      for(let i=0;i<8;i++){
        const r=rand()*.42+.17
        add(rocks,tint(i<5?0xe4f3ff:0x8eb1c2,.7),s*x+(rand()-.5)*1.72,.089,z+(rand()-.5)*.81,v(r*k,r*.85*k,r*k))
      }
    }
    for(let i=0;i<42;i++){
      const x=s*(rand()*9.15+1.9)
      ball(x,.02,4.26-rand()*.26,rand()*.54+.28,rand()*.11+.04,rand()*.34+.16,snow)
      ball(x,.022,rand()*.87+.34,rand()*.68+.3,rand()*.19+.11,rand()*.39+.35,snow)
    }
  }
  // Stone lights, bronze incense burner and wish ribbons.
  function lamp(x,z){
    ball(x,1.19,z,.32,.15,.32,snow)
    for (const [y,r,h,col,t] of [[0,.28,.15,stone,.205],[.14,.14,.46,ivory,.1],[.6,.15,.14,stone,.27],[.73,.24,.31,0xffbd4f,.19],[1.04,.34,.23,pine,.06],[1.25,.09,.16,bronze,.018]])pillar(x,y,z,r,h,col,t,6)
    for(const s of sides)pillar(x+.136*s,.723,z+.156,.021,.34,wood)
  }
  for(const s of sides){
    lamp(2.23*s,1.48);lamp(4.85*s,4.02)
    for(let i=0;i<11;i++){
      const x=4.38*s+(rand()-.5)*2.58,y=2.23+rand()*1.2,z=.99+rand()*.95
      pillar(x,y,z,.01,.76,gild)
      box(x,y-.18,z,.156,.4,.031,i%2?lacquer:0xde321a)
      box(x,y-.145,z+.022,.041,.181,.011,ivory)
    }
  }
  pillar(-2.68,0,2.32,.69,.144,stone,.67,16)
  for(const s of sides)for(const f of sides)pillar(-2.68+.25*s,.13,2.32+.25*f,.061,.35,bronze,.085)
  lathe(-2.68,.33,2.32,[[0,0],[.42,.09],[.59,.25],[.58,.42],[.5,.55],[.62,.59],[.62,.67],[.5,.68],[.49,.59],[0,.6]],0x53614a)
  pillar(-2.68,.91,2.32,.64,.053,gild,.64,20)
  for(const s of sides)polyline([v(-2.68+.54*s,.57,2.32),v(-2.68+.78*s,.79,2.32),v(-2.68+.76*s,1.04,2.32),v(-2.68+.54*s,.96,2.32)],.049,bronze)
  for(let i=0;i<20;i++){
    const a=i*pi/10
    ball(-2.68+.568*Math.sin(a),.62,2.32+.568*Math.cos(a),.06,.061,.061,gild)
  }
  // Arched bridge over the lotus pond
  const arch=t=>v(0,.59*Math.sin(t*pi)-.025,4.33+t*7.67)
  for(let i=0;i<24;i++){
    const p=arch((i+.5)/24)
    for(const s of sides)ball(1.47*s,p.y,p.z,.23+rand()*.29,.045+rand()*.086,.34,snow)
    add(cube,tint(0x946868),0,p.y-.077,p.z,v(3.29,.166,.321),quat.setFromAxisAngle(v(1,0,0),-.242*Math.cos(pi*i/24)))
  }
  for(const s of sides){
    for(let i=0;i<=8;i++){
      const p=arch(i/8)
      pillar(1.51*s,p.y-.32,p.z,.084,1.21,lacquer)
      ball(s*1.51,p.y+1,p.z,.133,.077,.13,snow)
      ball(s*1.51,p.y+.89,p.z,.102,.14,.102,gild)
    }
    for(const h of [-.185,.31,.75]){
      const pts=Array.from({length:11},(_,i)=>arch(i/10).add(v(s*1.51,h,0)))
      polyline(pts,h<0?.18:.073,lacquer,25)
      if(h>.5)polyline(pts.map(p=>p.clone().add(v(0,.079,0))),.063,snow,24)
    }
  }
  for(const s of sides)for(let i=0;i<62;i++){
    const x=s*(2.8+rand()*11),z=i%2?11.91:4.56
    ball(x,-.534,z,.28+rand()*.92,.157+rand()*.31,.54+rand()*.9,tint(snow))
  }
  // The south approach continues to the near shore on tall screens.
  box(0,-.4,18.43,34,.71,12.88,frost)
  for(let i=-2;i<=2;i++)for(let j=0;j<13;j++)box(i*.87,-.04,12.48+j*.97,.85,.08,.948,tint(0xc3d1e2,.34))
  for(const s of sides){
    lamp(2.22*s,12.51)
    rail(2.15*s,0,14.85,3.67,true,5)
    for(let i=0;i<42;i++){
      const x=s*(1.98+rand()*11),z=12.02+rand()*1.26
      add(rocks,tint(i%3?snow:0x838997,.59),x,-.21,z,v(.32+rand()*.52,rand()*.81+.13,.6),quat.setFromAxisAngle(axis,i))
    }
  }
  // Static temple and surrounding terraces
  function batch(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    g.setIndex(indices)
    const mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
    mesh.castShadow=mesh.receiveShadow=true
    scene.add(mesh)
    positions=[]; normals=[]; colors=[]; indices=[]
    return mesh
  }
  batch()
  for(const {x,y,z,w,h,words} of signs){
    const canvas=document.createElement('canvas')
    canvas.width=512;canvas.height=186
    const ctx=canvas.getContext('2d')
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    function paint(){
      ctx.clearRect(0,0,512,186)
      ctx.font='146px TempleBrush, KaiTi, serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffda82'
      ctx.fillText(words,256,100,490);map.needsUpdate=true
    }
    paint(); document.fonts.load('146px TempleBrush',words).then(paint)
    const plaque=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}))
    plaque.position.set(x,y,z);scene.add(plaque)
  }
  // Keep the much finer details out of the first overview render.
  return function detail(build){
    build({box,ball,pillar,bar,polyline,lathe,lantern,bracket,canopy,add})
    return batch()
  }
}
