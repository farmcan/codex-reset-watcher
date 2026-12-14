import * as T from 'three'

const pi=Math.PI, sides=[-1,1]
const walnut=0x6a3020, rose=0x9d4c2b, ink=0x301919, lacquer=0x9e3020
const gold=0xf7c064, brass=0xc38a46, jade=0x26625b, blue=0x1c3842
const white=[2032,993,8,8], grain=[512,896,384,128], desktop=[896,896,512,128], painting=[0,0,512,1024]
const floor=[512,0,896,896], record=[1408,0,640,358], trim=[1408,358,640,196]
const windowPaper=[1408,554,256,470], spine=[1664,554,384,200], scrollEnd=[1664,754,192,192]

const silkLamp=[1856,754,192,192], title=[1664,946,192,78]

// A single atlas for the ink landscapes, silk bindings, timber and floor.
// All the painted surfaces are local and deterministic, with no image requests.
function paintAtlas(random){
  const canvas=document.createElement('canvas')
  canvas.width=2048; canvas.height=1024
  const c=canvas.getContext('2d')
  c.fillStyle='white';c.fillRect(0,0,2048,1024)
  function tile([x,y,w,h],fill,paint){
    c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip()
    c.fillStyle=fill;c.fillRect(0,0,w,h);paint(w,h);c.restore()
  }
  function line(x,y,u,v,color,size=1){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=size;c.strokeStyle=color;c.stroke()
  }
  function wash(x,y,r,inside,outside){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,inside);g.addColorStop(1,outside)
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  function text(str,x,y,size,color='#34221c'){
    c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
    c.font='bold '+size+'px STKaiti, KaiTi, "Songti SC", serif'
    Array.from(str).forEach((ch,i)=>c.fillText(ch,x,y+i*size*1.08))
  }
  function seal(x,y){
    c.fillStyle='#ae3220';c.fillRect(x-16,y-16,32,32)
    text('重置',x+7,y-7,12,'#ffeac3');text('寺印',x-7,y-7,12,'#ffeac3')
  }
  function landscape(w,h){
    c.save();c.scale(w/512,h/1024)
    c.fillStyle='#d95d3d';c.beginPath();c.arc(184,331,80,0,2*pi);c.fill()
    for(let i=0;i<100;i++){
      const x=random()*512,y=random()*280+240
      line(x,y,x+random()*118,y,'#fff4d459',random()*2)
    }
    // Five fading ridgelines, reflected mist and foreground conifers.
    for(let layer=0;layer<5;layer++){
      const y=390+layer*130,sign=layer%2?1:-1
      const color=['#8d9890','#668581','#416768','#304f50','#1c353b'][layer]
      const g=c.createLinearGradient(0,y-50,0,y+188)
      g.addColorStop(0,color);g.addColorStop(1,'#f4e5bf')
      c.beginPath();c.moveTo(-1,y+220)
      for(let x=-1;x<=513;x+=2){
        const t=x*.013+layer*3.22
        const v=y+sign*(x-254)*.38+67*Math.cos(t)+20*Math.sin(t*4)+9*Math.cos(t*9)+random()*11
        c.lineTo(x,v)
        if(layer>1&&random()<.18){
          c.fillStyle=color
          const l=random()*(layer*6)
          for(let j=0;j<6;j++)c.fillRect(x-j,v-l+l*j/6,2*j+1,l*.25)
        }
      }
      c.lineTo(514,y+220);c.fillStyle=g;c.fill()
      for(let j=0;j<36;j++){
        const x=random()*512,yy=y+random()*102+91
        line(x,yy,x+25+random()*97,yy,'#ffedc65e',1+random()*3)
      }
    }
    c.fillStyle='#fff9e1c7'
    for(let i=0;i<608;i++){
      const r=1+random()*2
      c.fillRect(random()*512,370+random()*620,r,r)
    }
    for(let i=0;i<6;i++){
      const x=189+i*21,y=441-i*10+random()*22
      line(x-9,y-3,x,y+1,'#394b49',2);line(x,y+1,x+7,y-6,'#394b49',2)
    }
    c.restore()
  }
  tile(painting,'#f3dfb4',(w,h)=>{
    landscape(w,h)
    text('山靜雪深',410,85,54);seal(399,336)
    for(let i=0;i<3800;i++){
      c.fillStyle='#412f1718';c.fillRect(random()*w,random()*h,1,1)
    }
    for(const y of [0,h])wash(w/2,y,w*.72,'#66310b4d','#66310b00')
  })
  tile(record,'#fceac1',(w,h)=>{
    c.save();c.beginPath();c.rect(0,0,285,h);c.clip()
    landscape(245,h);c.restore()
    const grad=c.createLinearGradient(186,0,251,0)
    grad.addColorStop(0,'#fceac100');grad.addColorStop(1,'#fceac1')
    c.fillStyle=grad;c.fillRect(186,0,65,h)
    c.strokeStyle='#ae6d42';c.lineWidth=2;c.strokeRect(30,24,w-60,h-48)
    c.lineWidth=1;c.strokeRect(35,29,w-70,h-58)
    for(let i=0;i<8;i++)line(247+i*30,29,247+i*30,329,'#af603052')
    text('重置紀事',526,80,59)
    text('藏經閣',444,65,23);seal(444,170)
    text('時有更迭',383,66,21);text('卷有始終',352,103,21)
    text('展卷可閱',292,185,21)
    for(const x of [0,w])wash(x,h/2,210,'#ae66123b','#99571900')
  })
  tile(trim,'#1a4c49',(w,h)=>{
    for(const y of [6,17,h-6,h-17])line(0,y,w,y,'#e8b062',y===6?7:3)
    c.translate(w/2,h/2)
    for(const s of sides){
      c.save();c.scale(s,1)
      c.strokeStyle='#daa254';c.lineWidth=5
      for(let i=0;i<3;i++){
        c.beginPath();c.moveTo(55+i*84,27)
        c.bezierCurveTo(104+i*84,28,147+i*84,-48,102+i*84,-48)
        c.bezierCurveTo(66+i*84,-48,72+i*84,6,100+i*84,-14);c.stroke()
        c.beginPath();c.ellipse(102+i*84,38,27,10,-.45,0,2*pi)
        c.fillStyle='#90ae78';c.fill()
      }
      c.restore()
    }
    for(let i=0;i<8;i++){
      c.rotate(pi/4);c.beginPath();c.ellipse(0,26,14,32,0,0,2*pi)
      c.fillStyle='#a94228';c.fill();c.strokeStyle='#ffd388';c.lineWidth=3;c.stroke()
    }
    c.fillStyle='#ffd98b';c.beginPath();c.arc(0,0,15,0,2*pi);c.fill()
  })
  tile(windowPaper,'#ffa855',(w,h)=>{
    wash(w*.4,h*.32,h*.7,'#fffce0','#ffed9200')
    for(let i=0;i<22;i++){
      const x=random()*w,y=random()*h
      line(x-90,y+60,x,y,'#b05c2344',3)
      for(let j=0;j<6;j++){
        c.beginPath();c.ellipse(x+j*6-30,y+j*2,24,4,random()*2-1,0,2*pi)
        c.fillStyle='#9e551f43';c.fill()
      }
    }
  })
  tile(spine,'#fff',(w,h)=>{
    for(let i=0;i<850;i++)line(random()*w,random()*h,w,random()*h,'#2f1a140a',.9)
    for(const y of [6,14,h-6,h-14])line(0,y,w,y,'#26130faa',5)
    for(const x of [27,38,w-27,w-38])line(x,0,x,h,'#53220f80',5)
  })
  tile(scrollEnd,'#ffe6aa',(w,h)=>{
    c.translate(w/2,h/2);c.beginPath()
    for(let i=0;i<490;i++)c.lineTo(i*.2*Math.cos(i/8),i*.2*Math.sin(i/8))
    c.strokeStyle='#a85a2b';c.lineWidth=4;c.stroke()
  })
  tile(silkLamp,'#ff9637',(w,h)=>{
    const g=c.createLinearGradient(0,0,0,h)
    for(const [stop,tone] of [[0,'#c94a1b'],[.16,'#ffad40'],[.38,'#ffe28b'],[.53,'#fff4ba'],[.8,'#ffc559'],[1,'#d6641c']])g.addColorStop(stop,tone)
    c.fillStyle=g;c.fillRect(0,0,w,h)
    for(let i=0;i<h;i+=5)line(0,i,w,i,'#c3633028')
  })
  tile(title,'#f2d9a5',(w,h)=>{
    c.strokeStyle='#5f3e25';c.lineWidth=2;c.strokeRect(7,7,w-14,h-14)
    c.font='bold 34px STKaiti, KaiTi, serif';c.fillStyle='#4c2b1a'
    c.fillText('藏經閣記',26,50)
  })
  function timber(w,h){
    for(let i=0;i<h*2;i++){
      const x=random()*w,y=random()*h
      c.beginPath();c.moveTo(x-330,y)
      c.bezierCurveTo(x-130,y+random()*5,x-10,y-4,x+300,y+random()*5)
      c.lineWidth=random()*1.5;c.strokeStyle=random()<.5?'#31120a22':'#ffdaa41a';c.stroke()
    }
  }
  tile(grain,'#ffefe3',timber)
  tile(desktop,'#a85830',(w,h)=>{
    timber(w,h)
    wash(385,24,136,'#ffd7855a','#ffd78500')
    for(const [x,y,r] of [[50,79,81],[455,30,45],[449,94,49],[153,86,95],[271,79,90],[340,78,74]]){
      wash(x,y,r,'#240c05ee','#220d0200')
    }
    c.strokeStyle='#502211a6';c.lineWidth=1.5;c.strokeRect(6,4,w-12,h-8)
    c.strokeStyle='#eba150a6';c.strokeRect(8,5,w-16,h-10)
  })
  tile(floor,'#351915',(w,h)=>{
    for(let i=0;i<19;i++){
      c.fillStyle=['#ac5831','#9d502e','#a15532','#b06438'][Math.floor(random()*4)]
      c.fillRect(0,i*48+2,w,46);line(0,i*48+3,w,i*48+3,'#d38754',1.5)
      for(let x=random()*410;x<w;x+=404)line(x,i*48,x,i*48+48,'#502118',2)
    }
    timber(w,h)
    // Brocade rug, edged with a continuous key-fret pattern.
    c.fillStyle='#481712';c.fillRect(149,153,598,602)
    c.fillStyle='#8f2f22';c.fillRect(153,157,590,593)
    c.save();c.translate(448,454)
    for(let i=0;i<4;i++){
      c.rotate(pi/2)
      line(-290,-289,290,-289,'#dda654',3)
      line(-261,-261,261,-261,'#dda654',2)
      line(-254,-254,254,-254,'#daa052',1)
      for(let x=-282;x<280;x+=27){
        c.strokeStyle='#daa75b';c.lineWidth=3;c.strokeRect(x,-282,21,15)
        line(x+11,-281,x+11,-274,'#daa75b',3)
      }
    }
    c.restore()
    wash(w/2,h*.38,345,'#170a08de','#160c0b00')
    for(const x of [0,w])wash(x,h*.4,338,'#210e0be8','#210e0b00')
    for(const x of [242,651])for(const y of [265,407])wash(x,y,76,'#160907ee','#16090700')
    // Raking light through the lattice at the doorway.
    c.transform(1,0,-.56,1,0,0);c.fillStyle='#ffd47830'
    for(let i=0;i<5;i++)for(let j=0;j<4;j++)c.fillRect(629+i*92,573+j*86,80,71)
  })
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return map
}

// Coordinates within the room measure height above the floor, with z left in
// courtyard coordinates. Batch even the cylindrical ends and the opened scroll.
export function buildLibrary(scene){
  let seed=725
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const pos=[],colors=[],uv=[],indices=[]
  const cube=new T.BoxGeometry(), quad=new T.PlaneGeometry(), rod=new T.CylinderGeometry(1,1,1,12)
  const disc=new T.CircleGeometry(1,14), orb=new T.SphereGeometry(1,12,8)
  const v=new T.Vector3(),normal=new T.Vector3(),color=new T.Color()
  const M=new T.Matrix4(),N=new T.Matrix3(),rotation=new T.Euler()
  let frame=new T.Matrix4(),inCabinet=false
  function at(x,y,z,ry,fn,rx=0,rz=0){
    const previous=frame
    frame=previous.clone().multiply(new T.Matrix4().makeRotationFromEuler(rotation.set(rx,ry,rz,'YXZ')).setPosition(x,y,z))
    fn();frame=previous
  }
  function add(g,x,y,z,w,h,d,col,tile=white,lit=false){
    M.makeScale(w,h,d).setPosition(x,y,z).premultiply(frame)
    N.getNormalMatrix(M);color.set(col)
    const start=pos.length/3, a=g.attributes
    const [sx,sy,sw,sh]=tile
    for(let i=0;i<a.position.count;i++){
      v.fromBufferAttribute(a.position,i).applyMatrix4(M)
      normal.fromBufferAttribute(a.normal,i).applyNormalMatrix(N)
      pos.push(v.x,v.y,v.z)
      // Bake warm lamp falloff and occlusion into the batch. No extra lights
      // or per-frame work, and the roof cannot cast a second shadow over it.
      const dx=.74-Math.abs(v.x), dy=1.68-v.y, dz=.05-v.z
      const glow=.175/(.13+dx*dx+dy*dy+dz*dz)
      const side=.72+.23*normal.y+.18*normal.z-.11*normal.x
      let ao=1
      if(inCabinet){
        const depth=Math.min(1.42-Math.abs(v.x),v.z+.727)
        const height=(v.y-.339)%.302
        ao=Math.min(1,.16+depth*2.92)
        if(v.y>.34&&v.y<1.849)ao*=1-Math.max(0,height-.172)*3.8
      }
      const light=lit?1:ao*side*(.52+glow+.24*Math.min(1,v.y)+.14*v.z)
      colors.push(color.r*light,color.g*light*(lit?1:.96-.125*glow),color.b*light*(lit?1:.97-.207*glow))
      uv.push((sx+2+a.uv.getX(i)*(sw-4))/2048,1-(sy+2+(1-a.uv.getY(i))*(sh-4))/1024)
    }
    for(const index of g.index.array)indices.push(start+index)
  }
  const box=(x,y,z,w,h,d,col,tile)=>add(cube,x,y,z,w,h,d,col,tile)
  const panel=(x,y,z,w,h,tile,col=0xffffff,lit=false)=>add(quad,x,y,z,w,h,1,col,tile,lit)
  const cyl=(x,y,z,r,h,col)=>add(rod,x,y,z,r,h,r,col)
  const ball=(x,y,z,w,h,d,col,lit=false)=>add(orb,x,y,z,w,h,d,col,white,lit)
  const horizontal=(x,y,z,w,d,tile,col=0xffffff)=>at(x,y,z,0,()=>panel(0,0,0,w,d,tile,col,true),-pi/2)
  const ring=(x,y,z,r,t,col)=>add(new T.TorusGeometry(r,t,5,24),x,y,z,1,1,1,col)
  horizontal(0,0,.42,2.89,2.82,floor)
  box(0,1.04,-.706,2.84,2.08,.045,walnut,grain)
  for(let i=-2;i<=2;i++)box(i*.18,1,-.674,.166,2,.03,rose,grain)

  // Silk and paper hanging scroll between the bookcases.
  box(0,1.257,-.632,.768,1.53,.031,blue)
  panel(0,1.257,-.613,.746,1.49,grain,0x668276)
  panel(0,1.257,-.61,.639,1.276,white,gold)
  panel(0,1.257,-.607,.624,1.256,painting,0xffecca,true)
  for(const s of sides){
    panel(0,1.257+s*.693,-.608,.725,.097,trim)
    at(0,1.257+s*.76,-.608,0,()=>{
      cyl(0,0,0,.024,.849,ink)
      for(const t of sides)cyl(0,t*.396,0,.026,.034,gold)
    },0,pi/2)
  }

  const silks=[0x488876,0x963e2f,0x305678,0x756158]
  function books(x,y,z,width,count,style){
    for(let i=0;i<count;i++){
      const h=.033+random()*.009
      at(x+(random()-.5)*.017,y+h*.5,z+random()*.014,(random()-.5)*.062,()=>{
        box(0,0,0,width,h,.189,0xffd9a0)
        const cover=silks[style]
        for(const s of sides)box(0,s*(h/2-.002),0,width+.006,.006,.196,cover)
        box(0,0,.099,width,h,.008,cover,spine)
        if(i===count-1){
          horizontal(-width*.16,h*.5+.002,.027,width*.46,.046,title)
          for(let k=0;k<4;k++)box(width*(k*.239-.35),h*.5+.001,-.088,.005,.002,.019,0xe6ba74)
        }
        panel(-width*.21,0,.104,width*.31,h*.57,white,0xffe5a2)
        for(let k=0;k<4;k++)panel(width*(.055+.107*k),0,.104,.005,h*.8,white,0xe7b975)
      })
      y+=h+.001
    }
  }
  function rolls(x,y,z){
    for(let i=0;i<3;i++)for(let j=0;j<3-i;j++){
      const r=.043,px=x+(j-1+i/2)*.087,py=y+r+i*.076,pz=z+random()*.025
      at(px,py,pz,0,()=>{
        cyl(0,0,0,r,.207,0xe9b968)
        cyl(0,.061,0,r+.001,.024,lacquer)
        cyl(0,.114,0,.012,.031,ink)
      },pi/2)
      add(disc,px,py,pz+.104,r,r,1,0xffffff,scrollEnd)
    }
  }
  function cabinet(width,style){
    inCabinet=true
    box(0,.96,.03,width,1.89,.06,ink,grain)
    for(const s of sides){
      box(s*(width/2-.023),.98,.167,.046,1.96,.33,walnut,grain)
      box(s*(width/2-.022),1,.334,.009,1.87,.005,brass)
    }
    for(let i=0;i<=5;i++){
      const y=.34+i*.302
      box(0,y,.167,width-.08,.037,.31,rose,grain)
      box(0,y-.018,.31,width-.082,.016,.034,walnut)
      if(i===5)break
      for(const s of sides){
        const x=s*(width-.08)*.25
        if((i+style*2+(s===1?2:0))%5===0)rolls(x,y+.02,.18)
        else books(x,y+.02,.18,.265+random()*.035,3+Math.floor(random()*4),(style+i+(s===1?1:0))%4)
      }
    }
    box(0,.16,.16,width-.09,.32,.277,walnut)
    for(const s of sides){
      const x=s*(width-.085)/4,w=(width-.109)/2
      box(x,.19,.303,w,.23,.039,rose,grain)
      box(x,.19,.324,w-.036,.189,.011,walnut,grain)
      add(disc,x,.201,.332,.052,.052,1,brass)
      ball(x,.201,.342,.017,.017,.018,gold)
      ring(x,.174,.348,.03,.005,gold)
    }
    box(0,.044,.17,width+.022,.077,.342,rose,grain)
    box(0,1.929,.174,width,.126,.319,rose,grain)
    panel(0,1.929,.336,width-.04,.111,trim)
    box(0,2.014,.176,width+.042,.05,.355,walnut,grain)
    box(0,1.991,.344,width+.017,.011,.014,gold)
    inCabinet=false
  }
  for(const s of sides){
    at(.823*s,0,-.727,0,()=>cabinet(.797,s===1?1:2))
    at(s*1.42,0,.015,-s*pi/2,()=>cabinet(.867,s===1?3:0))
    at(s*.936,0,1.518,pi,()=>{
      box(0,1,.02,.84,2,.04,walnut,grain)
      panel(0,1.273,.042,.71,1.16,windowPaper,0xfaddad,true)
      for(const k of sides){
        box(k*.38,1,.043,.055,2,.066,rose,grain)
        box(0,1.273+k*.59,.051,.72,.041,.052,rose,grain)
      }
      for(let i=-3;i<=3;i++)box(i*.097,1.273,.055,.017,1.16,.026,walnut)
      for(let i=-1;i<=1;i++)box(0,1.273+.311*i,.059,.72,.026,.028,walnut)
      box(0,.345,.058,.67,.546,.017,rose,grain)
      box(0,.345,.071,.611,.485,.016,walnut,grain)
      panel(0,.345,.083,.546,.155,trim)
    })
    at(s*1.42,0,.987,-s*pi/2,()=>{
      box(0,1.015,.022,1.075,2.03,.044,walnut,grain)
      panel(0,1.271,.048,.922,1.312,windowPaper,0xffffff,true)
      for(const n of sides){
        box(n*.461,1,.079,.062,2,.068,rose,grain)
        box(n*.399,1.271,.075,.02,1.32,.039,walnut)
        box(0,1.271+n*.658,.081,.924,.062,.069,rose,grain)
        box(0,1.271+n*.58,.075,.839,.018,.036,walnut)
        for(const k of sides){
          const x=k*.292,y=1.271+n*.47
          box(x,y,.082,.239,.02,.036,walnut)
          box(k*.177,1.271+n*.531,.082,.02,.14,.036,walnut)
          box(x,1.271+n*.444,.083,.02,.298,.036,walnut)
        }
      }
      for(let i=-3;i<=3;i++)box(i*.097,1.271,.077,.016,1.166,.032,walnut)
      for(let i=-1;i<=1;i++)box(0,1.271+.31*i,.078,.823,.017,.035,walnut)
      box(0,.311,.074,.856,.453,.044,rose,grain)
      box(0,.311,.099,.794,.389,.012,walnut,grain)
      panel(0,.312,.109,.732,.218,trim)
    })
  }
  // Carved writing table, angled scroll support, inkstone, brushes and books.
  for(const s of sides){
    for(const k of sides){
      const x=s*.655,z=.07+k*.222
      box(x,.285,z,.09,.57,.091,rose,grain)
      box(x,.297,z,.067,.497,.099,walnut,grain)
      for(const y of [.05,.487]){
        box(x,y,z,.119,.077,.117,walnut,grain)
        box(x,y+.028,z,.123,.012,.121,brass)
      }
      box(x-s*.046,.443,z,.099,.092,.084,rose,grain)
      box(x-s*.091,.469,z,.087,.084,.081,rose,grain)
    }
    box(s*.655,.144,.07,.063,.06,.48,walnut,grain)
    box(s*.674,.498,.07,.057,.139,.486,rose,grain)
    box(s*.656,.293,.344,.009,.346,.004,brass)
  }
  box(0,.51,.285,1.28,.091,.099,walnut,grain)
  for(const s of sides)panel(s*.293,.515,.336,.578,.069,trim)
  box(0,.558,.07,1.462,.037,.541,brass)
  box(0,.593,.07,1.519,.061,.58,rose,grain)
  horizontal(0,.624,.07,1.436,.527,desktop)
  for(const s of sides){
    box(s*.713,.593,.361,.075,.045,.005,brass)
    ball(s*.714,.592,.364,.008,.009,.004,gold)
  }
  at(0,.737,.09,0,()=>{
    box(0,-.022,0,.735,.036,.409,walnut,grain)
    box(0,0,0,.708,.013,.391,0xd7a049)
    horizontal(0,.008,0,.677,.382,record)
    for(const s of sides){
      at(s*.351,.017,0,0,()=>{
        cyl(0,0,0,.041,.383,0xffd997)
        cyl(0,0,0,.022,.468,ink)
        for(const k of sides)cyl(0,k*.203,0,.024,.018,gold)
      },pi/2)
      box(s*.246,-.088,-.117,.047,.12,.053,walnut)
    }
  },.415)
  books(-.553,.625,.134,.257,3,2)
  at(.552,.625,-.067,.15,()=>{
    cyl(0,.086,0,.073,.171,jade)
    for(const y of [.016,.157])cyl(0,y,0,.074,.013,brass)
    cyl(0,.172,0,.062,.006,ink)
    for(let i=-2;i<3;i++)at(i*.013,.104,random()*.046-.025,0,()=>{
      const h=.195+random()*.125
      cyl(0,h/2,0,.008,h,rose)
      cyl(0,h-.01,0,.009,.042,ink)
      cyl(0,h+.01,0,.009,.009,gold)
      ball(0,h+.037,0,.011,.027,.011,0x472722)
    },random()*.23-.09,-i*.13)
  })
  ball(.544,.654,.18,.104,.036,.078,0x323233)
  ball(.55,.678,.18,.079,.013,.06,0x191719)
  box(.586,.69,.206,.023,.013,.091,ink)

  // Ribbed silk lamps on bronze hooks and turned finials.
  for(const s of sides){
    at(s*.748,1.68,.05,0,()=>{
      cyl(0,.431,0,.009,.49,brass)
      for(const y of [.262,.303,.345])ball(0,y,0,.018,.023,.018,gold)
      const profile=[[.061,-.196],[.109,-.164],[.127,-.114],[.135,0],[.127,.114],[.109,.164],[.061,.196]]
      const shade=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),24)
      add(shade,0,0,0,1,1,1,0xffffff,silkLamp,true)
      for(let i=0;i<8;i++)at(0,0,0,i*pi/4,()=>{
        for(let k=1;k<profile.length;k++){
          const [a,b]=profile[k-1],[u,v]=profile[k]
          at(0,(b+v)/2,(a+u)/2+.007,0,()=>cyl(0,0,0,.004,Math.hypot(u-a,v-b)+.002,brass),Math.atan2(u-a,v-b))
        }
      })
      for(const t of sides){
        cyl(0,t*.197,0,.102,.025,walnut)
        cyl(0,t*.183,0,.104,.013,gold)
        cyl(0,t*.218,0,.065,.022,brass)
        ball(0,t*.231,0,.042,.031,.042,ink)
      }
      cyl(0,-.296,0,.007,.099,lacquer)
      ball(0,-.3,0,.024,.031,.024,gold)
      cyl(0,-.388,0,.022,.128,lacquer)
      cyl(0,-.336,0,.024,.016,brass)
    })
  }
  // Four decorated lintels and an octagonal, stepped caisson.
  box(0,2.47,.39,2.91,.043,2.43,blue,grain)
  for(let i=0;i<4;i++)at(0,0,.393,i*pi/2,()=>{
    box(0,2.229,-1.041,2.154,.294,.146,lacquer,grain)
    for(const s of sides){
      panel(.523*s,2.221,-.966,.944,.171,trim)
      box(0,2.22+s*.102,-1.013,2.109,.021,.147,brass)
      box(s*1.045,2.333,0,.075,.148,2.23,walnut,grain)
    }
    for(const x of [-.967,0,.967]){
      for(let j=0;j<3;j++){
        box(x,2.064+j*.131,-.967,.135+.094*j,.067,.175,j===1?lacquer:jade)
        box(x,2.101+j*.131,-.942,.117+.094*j,.011,.145,brass)
      }
      box(x,2.182,-.95,.073,.239,.163,walnut)
    }
  })
  for(let i=0;i<8;i++)at(0,0,.393,i*pi/4,()=>{
    for(let j=0;j<4;j++){
      const r=.932-.157*j
      box(0,2.235+j*.06,-r,r*.831,.074,.167,[jade,lacquer,blue,jade][j])
      box(0,2.192+j*.06,-r,r*.828,.018,.025,gold)
    }
    ball(0,2.373,.21,.096,.055,.189,brass)
    ball(0,2.341,.21,.061,.039,.122,lacquer)
  })
  ball(0,2.314,.393,.132,.074,.132,gold)

  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  const interior=new T.Mesh(g,new T.MeshBasicMaterial({map:paintAtlas(random),vertexColors:true}))
  interior.name='藏经阁'
  interior.position.set(7.88,.58,0)
  scene.add(interior)
  return interior
}
