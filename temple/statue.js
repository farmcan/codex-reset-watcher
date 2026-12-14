import * as THREE from 'three'

// Camera-space gilt and satin finishes. In a shaded hall they keep their
// reflected window highlights without needing another light or an HDR file.
function finish(gilt, silk) {
  const size = 128, pixels = new Uint8Array(size * size * 4)
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const x = 2 * (i + .5) / size - 1, y = 2 * (j + .5) / size - 1
    const r = Math.min(1, Math.hypot(x, y))
    const spot = (a, b, w, h) => Math.exp(-(((x-a)/w)**2 + ((y-b)/h)**2))
    const k = 4 * (i + j * size)
    const fill = .72 + .25*y - .085*x - .17*r*r + .22*spot(-.32,.2,.52,.53)
    const sky = .40*spot(-.35,.45,.225,.18) + .47*spot(-.41,.47,.106,.099)
      + .35*spot(.77,.15,.105,.43) + .44*spot(.24,.86,.49,.063)
    const bounce = .32*spot(.13,-.78,.70,.11) + .15*spot(-.85,-.03,.10,.44)
    const rim = .54*Math.pow(r,14)
    const light = fill + (gilt ? sky + bounce + rim : (sky+rim+bounce)*.27)
    const soft = .77 + .16*y - .08*x - .16*r*r + .15*spot(-.3,.25,.67,.47) + .5*sky + .38*bounce + .29*rim
    const rgb = silk ? [56+233*soft, 3+224*soft, -49+176*soft+90*sky] : gilt ? [51+228*light, -22+234*light, -74+190*light+90*sky]
      : [43+211*light, 22+221*light, 16+224*light]
    for (let c=0;c<3;c++) pixels[k+c] = Math.max(0, Math.min(255, rgb[c]))
    pixels[k+3] = 255
  }
  const map = new THREE.DataTexture(pixels,size,size)
  map.colorSpace = THREE.SRGBColorSpace
  map.minFilter = map.magFilter = THREE.LinearFilter
  map.needsUpdate = true
  return new THREE.MeshMatcapMaterial({matcap:map, vertexColors:true, side:THREE.DoubleSide})
}

export function makeCatStatue() { return sculpture(true) }
export function makeStatue() { return sculpture(false) }

function sculpture(cat) {
  const group = new THREE.Group()
  group.name = cat ? 'Cat abbot' : 'Sakyamuni'
  const {PI, sin, cos, sqrt, pow, abs, max} = Math
  const tau = 2 * PI, sides = [-1,1]
  const V = (x,y,z) => new THREE.Vector3(x,y,z)
  const ell = (n, p) => Math.sign(n)*pow(abs(n), p)
  const arc = (n, fn) => Array.from({length:n},(_,i)=>fn(i/(n-1)))
  const mix = (x,y,t) => x+(y-x)*t
  const gold = 0xfff7d1, amber = 0xf2b454, bronze = 0xb56b2e, light = 0xfffffc
  const red = 0xd53c22, wine = 0x8a2019, ink = 0x351513, teal = 0x15756b
  const metal = 0, satin = 1, glow = 2, skin = 3
  // Surfaces join the same indexed buffers as they're built. Repeated shapes
  // (beads, petals, rays) don't create separate meshes or render passes.
  const batches = (cat?[0,1,2]:[0,1,2,3]).map(()=>({p:[], c:[], ix:[]}))
  const color = new THREE.Color()
  function surface(m, paint, w, h, point, shade) {
    const {p,c,ix} = batches[m], start = p.length / 3
    color.set(paint)
    for(let j=0;j<=h;j++) for(let i=0;i<=w;i++) {
      const u = i/w, v = j/h, a = start+j*(w+1)+i, b=a+w+1
      const pos = point(u,v)
      const f = shade ? shade(u,v,pos) : 1
      p.push(pos[0],pos[1],pos[2]); c.push(color.r*f,color.g*f,color.b*f)
      if(i<w && j<h) ix.push(a,a+1,b,b,a+1,b+1)
    }
  }
  function bead(m,col,p,rx,ry=rx,rz=rx,n=10) {
    surface(m,col,n,Math.ceil(n*.62),(u,v)=>{
      const a=tau*u, b=PI*(v-.5)
      return [p[0]+rx*sin(a)*cos(b), p[1]+ry*sin(b), p[2]+rz*cos(a)*cos(b)]
    })
  }
  function sweep(m,col,points,r,steps=16,sides=6,relief=1) {
    const path = new THREE.CatmullRomCurve3(points.map(p=>V(...p)))
    const frames=path.computeFrenetFrames(steps,false)
    const centers=path.getSpacedPoints(steps)
    surface(m,col,sides,steps,(u,v)=>{
      const j=Math.round(v*steps), w=typeof r==='function'?r(v):r
      return centers[j].clone().addScaledVector(frames.normals[j],w*cos(tau*u))
        .addScaledVector(frames.binormals[j],w*relief*sin(tau*u)).toArray()
    })
  }
  function round(m,col,r,y,z,w,zScale=1) {
    surface(m,col,48,6,(u,v)=>{
      const d=r+w*cos(v*tau)
      return [d*sin(u*tau),y+w*sin(v*tau),z+zScale*d*cos(u*tau)]
    })
  }
  function turned(m,col,rows,depth=.72) {
    surface(m,col,48,rows.length-1,(u,v)=>{
      const [r,y]=rows[Math.round(v*(rows.length-1))]
      return [r*sin(u*tau),y,r*depth*cos(u*tau)]
    })
  }

  // Bronze foot, a narrow band of lacquer, then two staggered ranks of lotus
  // petals. Each petal has a folded spine, turned lip and a pointed tip.
  turned(metal,amber,[[0,0],[.748,0],[.797,.02],[.80,.042],[.773,.075],[.69,.099],[.63,.172],[.74,.258],[.725,.39],[0,.39]])
  turned(satin,teal,[[.77,.059],[.761,.093],[.72,.123],[.725,.148]])
  round(metal,gold,.777,.06,0,.018,.72)
  round(metal,light,.727,.126,0,.013,.72)
  for(let k=0;k<44;k++)bead(metal,light,[.754*sin(k*tau/44),.091,.548*cos(k*tau/44)],.016,.017,.015,5)
  for(const rank of [0,1]){
    const count=rank?14:16
    for(let k=0;k<count;k++){
      const a=tau*(k+(rank?0:.5))/count
      const petal=(u,v,raise=0)=>{
        const q=2*u-1, t=rank?v:1-v, fullness=Math.sin(PI*t)
        const b=a+q*(.088*(1-t)+.198*pow(fullness,.8)+.005)
        const r=(rank?.68:.694)+.168*t+.115*fullness-.118*q*q*fullness
          +.034*pow(1-abs(q),5)*fullness +raise
        const y=(rank?.232:.273)+(rank?.247:-.146)*t+.008*fullness*(1-q*q)
        return [r*sin(b),y,.72*r*cos(b)]
      }
      surface(metal,rank?gold:amber,8,8,petal,(u,v)=>.6+.4*(rank?v:1-v)-.19*pow(abs(2*u-1),4))
      if(rank){
        for(const offset of [.06,.94])sweep(metal,light,arc(7,t=>petal(offset,.15+.84*t,.007)),.006,7,4)
      }
    }
  }
  turned(satin,wine,[[.695,.353],[.735,.405],[.708,.443],[.59,.464],[0,.464]])
  round(metal,gold,.71,.424,0,.017,.72)

  if(cat) catAbbot()
  else {
    const offsets=batches.map(b=>b.p.length)
    buddha()
    batches.forEach(({p},j)=>{
      for(let i=offsets[j]+1;i<p.length;i+=3)p[i]=.43+.925*(p[i]-.43)
    })
  }

  function buddha() {
    const {exp,min}=Math
    const bell=t=>exp(-t*t)
    const ease=x=>min(1,max(0,x))
    const curve=rows=>y=>{
      const n=rows.length-1
      let i=0
      while(i<n-1 && y>rows[i+1][0])i++
      const [a,b,c,d]=[rows[max(0,i-1)],rows[i],rows[i+1],rows[min(n,i+2)]]
      const span=c[0]-b[0], t=ease((y-b[0])/span)
      return b.slice(1).map((_,k)=>{
        const j=k+1
        const m=(c[j]-a[j])*span/(c[0]-a[0]),p=(d[j]-b[j])*span/(d[0]-b[0])
        return mix(b[j],c[j],t*t*(3-2*t)) + t*(1-t)*((1-t)*m-t*p)
      })
    }
    // Section through mandible, temples and occiput. All the facial planes,
    // including the bridge, nostrils, eyelids and lip bow, share one skin.
    const skull=curve([
      [1.668,.001,.096,.098],[1.681,.076,.027,.181],[1.711,.132,-.08,.217],
      [1.755,.172,-.157,.231],[1.826,.21,-.195,.246],[1.91,.229,-.211,.25],
      [2.009,.231,-.22,.252],[2.096,.223,-.216,.251],[2.174,.204,-.196,.219],
      [2.24,.148,-.128,.152],[2.287,0,.004,.008]
    ])
    const lid=t=>1.952+.011*t-.016*sin(t*PI)
    const brow=t=>2.016+.025*sin(PI*t*.98)-.012*t
    const mouth=t=>1.791+.006*bell((t-.32)/.25)+.012*t*t
    const relief=(x,y)=>{
      const q=abs(x),f=(a,b,w,h)=>bell((q-a)/w)*bell((y-b)/h)
      const t=(q-.036)/.126,eye=lid(t), k=mouth(q/.075)
      return .020*f(.121,1.876,.075,.062) + .011*f(.026,1.804,.093,.050)
        +.016*f(.01,1.731,.065,.033)-.005*f(.03,1.754,.051,.009)
        -.025*f(.098,1.971,.068,.041)+.013*f(.09,eye+.016,.051,.020)
        -.006*f(.096,eye,.051,.005)+.014*f(.092,brow((q-.019)/.173),.075,.028)
        +.042*f(0,1.929,.032,.090)+.047*f(0,1.876,.031,.032)
        +.032*f(.036,1.867,.019,.018)-.007*f(.027,1.851,.012,.006)
        +.006*f(.013,1.829,.007,.016)+.014*f(.02,k+.011,.042,.010)
        +.015*f(.014,k-.011,.042,.012)-.008*f(.064,1.803,.014,.014)
    }
    const face=(x,y,offset=0)=>{
      const [w,back,front]=skull(y)
      const c=sqrt(max(0,1-(x/max(.001,w))**2))
      const z=mix(back,front,.5+.5*c)+c*relief(x,y)+offset
      return [x,y-.085*z,z+.085*(y-1.915)]
    }
    for(const forward of [true,false]) {
      surface(skin,gold,forward?76:18,forward?78:23,(u,v)=>{
        const y=1.668+v*.619,a=(u-.5)*PI,[w,back,front]=skull(y),x=sin(a)*w
        if(forward)return face(x,y)
        const z=mix(back,front,.5-.5*cos(a))
        return [x,y-.085*z,z+.085*(y-1.915)]
      },(u,v,p)=>.94+.06*sin(v*PI)-.24*bell((v-.01)/.074))
    }
    const carbon=0x301b17, hair=0x233147
    for(const s of sides){
      const line=(paint,width,get,m=satin)=>{
        sweep(m,paint,arc(18,t=>face(...get(t))),t=>width*sin(t*PI)**.54,20,6)
      }
      line(carbon,.0055,t=>[s*(.033+t*.131),lid(t),.003])
      line(0x9d571e,.0025,t=>[s*(.043+t*.114),lid(t)+.016*sin(t*PI),.002])
      line(0x4c2b1e,.0059,t=>[s*(.016+.173*t),brow(t),.003])
      line(0x793d16,.0033,t=>[s*(.016+t*.026),1.852+.004*sin(PI*t),.003])
      // Long fleshy lobes with a hollow pinna and a raised outer helix.
      const ear=(a,t)=>{
        const shape=pow(sin(t*PI),.34)
        const w=(.029+.021*t-.008*sin(tau*t))*shape
        const x=.213+.044*t+w*sin(a)+.007*sin(PI*t)
        const z=.022+.037*shape*cos(a)-.073*(t-.5)
          -.021*bell((t-.68)/.18)*max(0,cos(a))**4
        return [s*x,1.674+.342*t,z]
      }
      surface(skin,gold,18,17,(u,v)=>ear((u-.5)*tau,v))
      sweep(metal,gold,arc(15,t=>ear(-.2+1.31*sin(t*PI),.37+.59*t)),t=>.009*sin(t*PI)**.35,18,6)
      sweep(skin,amber,arc(14,t=>ear(-.41+.87*sin(t*PI),.26+.59*t)),t=>.006*sin(t*PI)**.44,15,6)
    }
    for(const s of sides)surface(satin,s>0?0x993b23:0xc75d39,32,5,(u,v)=>{
      const t=abs(u*2-1),dy=s*v*(s>0?.014:.017)*pow(sin(PI*u),.75)
      return face((u-.5)*.141,mouth(t)+dy,.0024)
    })
    sweep(satin,0x67271c,arc(18,t=>face((t-.5)*.15,mouth(abs(t*2-1)),.004)),t=>.0028*sin(PI*t),18,5)
    bead(metal,light,face(0,2.038,.004),.015,.015,.01,14)
    bead(satin,0xab2414,face(0,2.038,.012),.009,.009,.005,10)

    // Blue-black spiral locks, rising in offset bands to the crown.
    const cap=(a,t)=>{
      const h=max(0,cos(a)), b=min(0,cos(a))
      const y0=1.981+.123*h**.51+.127*b+.017*sin(PI*h)**2
      const p=t*1.57, r=.246*cos(p)*(.997+.033*sin(PI*t))
      return [r*sin(a),mix(y0,2.319,sin(p)),.008+.008*t+.279*cos(p)*cos(a)]
    }
    surface(satin,hair,44,14,(u,v)=>cap((u-.5)*tau,v))
    for(let j=0;j<6;j++){
      const count=[23,22,21,19,15,11][j]
      for(let i=0;i<count;i++){
        const a=(i+.5*(j%2))*tau/count,t=j*.145
        const pos=cap(a,t)
        bead(satin,j%2===0?0x34425d:0x2e3e56,pos,.037,.035+.008*(1-cos(a)),.037,6)
      }
    }
    bead(satin,hair,[0,2.303,.025],.14,.102,.148,18)
    for(let j=0;j<3;j++){
      const n=[14,11,7][j],r=[.128,.106,.062][j]
      for(let i=0;i<n;i++){
        const a=(i+j*.5)*tau/n
        bead(satin,0x32435d,[r*sin(a),2.323+j*.039,.027+r*cos(a)],.032,.032,.032,6)
      }
    }
    bead(metal,gold,[0,2.416,.03],.054,.033,.055,14)
    bead(satin,0xa32111,[0,2.438,.03],.037,.026,.037,14)
    // Chest and neck form one continuous surface under the wrap. Three
    // scalloped creases become narrower as they approach the chin.
    const trunk=curve([
      [.56,.421,.268],[.8,.379,.251],[1,.339,.247],[1.174,.349,.239],
      [1.343,.393,.248],[1.452,.409,.217],[1.514,.371,.184],
      [1.542,.264,.174],[1.575,.17,.161],[1.62,.152,.157],[1.691,.149,.157],[1.788,.173,.164]
    ])
    const chest=(a,y,d=0)=>{
      const [w,r]=trunk(y)
      const c=cos(a),h=y+.025*c
      const crease=.0045*(bell((h-1.591)/.009)+bell((h-1.627)/.009)+bell((h-1.662)/.009))
      return [(w+d-crease)*sin(a),y,-.021+(r+d-crease)*c
        +max(0,c)*(.022*bell((y-1.393)/.083)*bell((abs(a)-.445)/.51)
        +.010*bell((y-1.482-.064*abs(a))/.029)-.011*bell(a/.123)*bell((y-1.51)/.05))]
    }
    surface(skin,gold,40,42,(u,v)=>chest((u-.5)*tau,1.140+.635*v**.65),
      (u,v,p)=>.88+.115*v-.6*ease((p[1]-1.574)*7))
    const drape=(a,v,d=0)=>{
      const c=max(0,cos(a))
      const top=1.541-.228*c**2.36+.153*sin(a)*c-.012*(1-c)
      const y=mix(.64,top,v)
      const pleat=(1-v)*5.28+.04*sin(7*a)+.18*(1-v)*sin(a*2)
      const wave=.019*sin(pleat*tau)+.005*sin(pleat*tau*2+.5)
      return chest(a,y,.042+d+wave*(.35+c*.65)+.013*sin(9*a+.94*v))
    }
    surface(metal,0xffdb92,48,47,(u,v)=>drape((u-.5)*tau,v),(u,v)=>.81+.19*sin((1-v)*5.28*tau))
    // Turned hems with an inset line of cinnabar lacquer.
    const border=(fn,col=amber,n=30,width=.061)=>{
      surface(metal,col,n,5,(u,v)=>fn(u,width*v,.006+.008*sin(v*PI)))
      const stitch=(u,v)=>fn(u,width*v,.017)
      surface(satin,0x9c311b,n,2,(u,v)=>stitch(u,.156+.598*v))
      surface(metal,0xffdd80,n*2,2,(u,v)=>{
        const q=.47+.158*cos(PI*n*u)
        return fn(u,width*(q+.069*(v-.5)),.019)
      })
      for(const v of [0,.125,.878]){
        const dark=v===.125
        sweep(dark?satin:metal,dark?wine:light,arc(n,t=>fn(t,width*v,.012)),dark?.003:.006,n,5)
      }
    }
    border((u,v,d)=>drape((u-.5)*3.5,1-v,d),0xffd784,40,.072)
    // Nested arcs fall from each shoulder. The overlap continues behind
    // the upraised forearm. A fan of cloth spreads across the crossed shins.
    for(const s of sides){
      const lapel=(u,v,d=0)=>{
        const q=1-v, wide=s>0
        const a=s*(mix(wide?-.87:.2,1.62,q**1.55)+u*(.87-.38*v))
        const y=mix(1.499,.69,v)-.065*u*v+.047*sin(PI*v)*u
        const depth=.080+.017*(wide?1:0)+.041*sin(PI*u)**.7+.018*sin(tau*(u*2.55+.25*v))*sin(PI*u)**.6
        return chest(a,y,(depth+d)*(.42+.58*sin(PI*v)**.55)*ease(12*v))
      }
      surface(metal,s>0?0xffe7b2:0xffd58a,19,30,(u,v)=>lapel(u,v),(u,v)=>.73+.27*sin(u*PI))
      border((t,b,d)=>lapel(b,t,d),0xffcc77,30,.135)
    }
    // Pleated skirt covering the folded legs.
    surface(metal,0xffe0a0,60,17,(u,v)=>{
      const a=(u-.5)*tau, b=PI*(v-.5), h=ell(sin(b),.83)
      const f=pow(max(0,cos(b)),.61),q=sin(a)
      const folds=.013*cos(a*12-h*2)+.012*sin(a*19+h)+.021*cos(PI*h*2.8+q*6)
      const w=.756*f
      return [(w+folds*f)*q,.603+.186*h+.023*cos(2*a),(.47+folds)*f*cos(a)]
    },(u,v)=>.66+.33*v)
    for(const s of sides){
      const pin=(u,t)=>{
        const b=(u-.5)*tau, f=sin(t*PI)**.61
        const x=.726*cos(t*2.02),z=.058+.405*sin(t*PI*.625)
        const crease=t+.05*cos(b)-.046*sin(b)
        const r=f*(.189+.021*cos(crease*tau*5.1)-.032*t+.008*cos(5*b+3*t))
        return [s*(x+.108*f*cos(b)),.583+.063*t+r*sin(b)+.041*sin(PI*t),z+r*cos(b)]
      }
      surface(metal,0xffe9b1,22,30,pin,(u,v)=>.83+.13*sin(u*tau))
      // The ends of the folded robe and an upturned foot on each shin.
      const foot=(u,t)=>{
        const a=(u-.5)*tau,r=(.071+.011*sin(PI*t*3))*sin(PI*t)**.55
        return [s*(.154+.366*t),.744+.025*sin(PI*t)+.051*t+r*sin(a),.367-.095*t+1.25*r*cos(a)]
      }
      surface(skin,gold,18,18,foot)
      for(let i=0;i<5;i++){
        const k=i/4,r=.021-.006*k
        bead(skin,gold,[s*(.482-.051*k),.811-.041*k,.244+.136*k],.045-.008*k,r,r,8)
      }
    }
    const fan=(u,v,d=0)=>{
      const q=u*2-1,f=sin(PI*v)
      const pleat=(.027*sin(5.7*PI*q+.34*v)+.009*cos(11.4*PI*q+.74*v))*(1-.43*v)
      return [(.418-.24*v)*q,.442+.426*v+.029*abs(q)+.024*cos(4*q)*v-.019*pleat,
        .573+.089*f-.16*v**6-.13*q*q*(1-.48*v)+pleat+d]
    }
    surface(metal,0xffdf94,54,16,fan,(u,v)=>.797+.172*sin(5.7*PI*(2*u-1)+.34*v))
    border(fan,0xffd271,54,.112)
    for(const s of sides){
      // The broad sleeves are pleated along their length. An oblique cuff
      // at each wrist leaves the recessed lining just visible.
      const lifted=s===-1
      const arm=new THREE.CatmullRomCurve3([
        V(s*.274,1.487,-.019),V(s*.401,1.377,.006),V(s*.475,1.146,.065),
        V(s*.487,.944,.163),...(lifted ?
        [V(-.461,.912,.272),V(-.392,.998,.386),V(-.343,1.144,.419)] :
        [V(.462,.879,.277),V(.365,.878,.372),V(.239,.89,.433)])
      ])
      const sleeve=(u,t,d=0)=>{
        const a=(u-.5)*tau,r=(.109+.067*sin(PI*t)**.63+.021*t+
          .015*cos(6*a+2*t)+.007*sin(10*a+t)+.008*sin(18*t+2*a))*min(1,sqrt(t*7))
        const p=arm.getPoint(t), tangent=arm.getTangent(t)
        const side=V().crossVectors(tangent,V(0,0,1)).normalize()
        const out=V().crossVectors(side,tangent)
        const drop=.117*bell((t-.59)/.216)+.03*t
        return p.addScaledVector(side,(r+d)*sin(a)).addScaledVector(out,(r+d)*cos(a))
          .add(V(0,-drop*(1-.39*cos(a)),0)).toArray()
      }
      surface(metal,0xffde9d,28,32,(u,v)=>sleeve(u,v),(u,v)=>.799+.19*cos(6*(u-.5)*tau+2*v))
      surface(metal,0xa25623,36,5,(u,v)=>sleeve(u,1,-.183*v))
      border((u,t,d)=>sleeve(u,1-t,d),0xffc369,40,.079)
    }
    // Hands. The left rests palm-up and the right turns toward the viewer.
    const hand=(coords,rx,ry,rz,roll=0)=>{
      surface(skin,gold,20,12,(u,v)=>{
        const a=(u-.5)*tau,b=(v-.5)*PI
        const x=rx*ell(cos(b)*sin(a),.7),y=ry*ell(sin(b),.81)
        return [coords[0]+x*cos(roll)-y*sin(roll),coords[1]+y*cos(roll)+x*sin(roll),coords[2]+rz*ell(cos(b)*cos(a),.74)]
      })
    }
    const finger=(points,r=.021)=>{
      sweep(skin,gold,points,t=>r*(1-.24*t+.068*cos(4*PI*t)),13,8)
      bead(skin,gold,points.at(-1),r*.78,r*.78,r*.78,8)
    }
    sweep(skin,gold,[[-.364,.978,.401],[-.342,1.107,.426],[-.332,1.216,.435]],t=>.084-.029*t,12,16)
    hand([-.334,1.272,.445],.087,.113,.043,-.021)
    for(let i=0;i<4;i++){
      const x=-.394+i*.039,y=[1.473,1.514,1.534,1.514][i]
      finger([[x,1.321,.442],[x-.004,1.393,.444],[x+.002,y-.042,.456],[x+.011,y,.473]],.0205+.0006*i)
    }
    finger([[-.291,1.234,.453],[-.25,1.286,.467],[-.222,1.339,.487],[-.222,1.376,.502]],.029)
    sweep(skin,gold,[[.349,.886,.367],[.238,.884,.441],[.111,.90,.469]],t=>.077-.021*t,12,16)
    hand([.077,.896,.487],.113,.043,.082,.027)
    for(let i=0;i<4;i++){
      const z=.436+.037*i,x=[-.156,-.179,-.164,-.133][i]
      finger([[.015,.892,z],[-.047,.893,z+.007],[x+.044,.909,z+.014],[x,.932,z+.009]],.0195)
    }
    finger([[.134,.897,.531],[.079,.92,.563],[.032,.954,.576],[-.001,.973,.576]],.026)

  }


  function catAbbot() {
    // A turned tail peeps out behind the right knee and curls back on itself.
    const tail = new THREE.CatmullRomCurve3([
      V(.38,.56,-.12), V(.68,.555,-.01), V(.846,.647,.055), V(.936,.85,.08),
      V(.902,1.009,.089), V(.801,1.03,.102), V(.77,.942,.131)
    ])
    const curl = tail.getPoints(42).map(p=>p.toArray())
    sweep(metal,gold,curl,t=>.089-.023*t,40,14)
    bead(metal,gold,curl.at(-1),.067)
    for(const i of [13,22,31]) sweep(metal,amber,curl.slice(i,i+3),.092-i*.00054,3,12)

    // Cross-legged seated silhouette. A rippled hem pools over the front of
    // the seat where the robe curves around the knees.
    surface(satin,red,54,18,(u,v)=>{
      const a=u*tau, h=PI*(v-.5), f=pow(max(0,cos(h)),.67)
      const folds=.032*cos(11*a+2*h)+.016*cos(18*a+sin(h*3))
      const x=.705*f*sin(a)
      return [x,.618+.202*ell(sin(h),.76)-.038*cos(2*a)*f,.03+(.478+folds)*f*cos(a)]
    },(u,v)=>.56+.44*v+.12*cos(11*tau*u+v*5))
    for(const s of sides) {
      const bend=(x,y,z)=>[s*x,y,z]
      const hem=[bend(.685,.603,.122),bend(.61,.55,.273),bend(.43,.509,.414),bend(.253,.487,.498),bend(0,.478,.528)]
      sweep(metal,gold,hem,.021)
      sweep(metal,amber,hem.map(([x,y,z])=>[x,y+.045,z+.013]),.008)
      // The two rear paws are tucked between the folded shins.
      surface(metal,gold,24,12,(u,v)=>{
        const t=u*tau,b=(v-.5)*PI, x=.139*ell(sin(t)*cos(b),.86)
        return [s*(.389+x),.695+.084*sin(b)+.17*x,.456+.079*cos(t)*cos(b)-.42*x]
      })
      for(let i=0;i<2;i++) sweep(metal,bronze,arc(5,t=>bend(.35+.067*i+.016*t,.711-.067*t+i*.008,.547-.026*i)),.005,5,5)
    }
    // Crossed lapels with an inset pattern of folds along the shoulder.
    const body=(a,t,raise=0)=>{
      const f=1-.47*t*t+.032*sin(12*a+3.1*t)*sin(PI*t)
      return [(.51*f+raise)*sin(a),.624+.85*t,(.372*f+raise)*cos(a)+.008]
    }
    surface(satin,red,42,18,(u,v)=>body((u-.5)*tau,v),(u,v)=>.84-.28*pow(v,6)+.11*sin(12*tau*u+3.1*v))
    for(const s of sides){
      const lapel=(t,w)=>body(s*(1.12-1.78*t+w),.963-.841*t,.024+(s>0?.018:0))
      surface(satin,s<0?0xe48026:0xaa291c,6,24,(u,v)=>lapel(v,(u-.5)*.49))
      for(const k of [-1,1])sweep(metal,gold,arc(20,t=>lapel(t,k*.242)),.014,25)
    }
    // Bell sleeves sweep from the shoulder to the raised paws. The outer
    // surface is pleated and finishes with a double border and recessed cuff.
    for(const s of sides){
      const arm = new THREE.CatmullRomCurve3([
        V(s*.21,1.31,.014),V(s*.408,1.15,.121),V(s*.485,.933,.213),
        V(s*.42,.81,.343),V(s*.26,.871,.404),V(s*.19,.943,.442)
      ])
      const sleeve=(u,t,raised=0)=>{
        const a=tau*u,r=.155+.066*sin(PI*t)-.014*t+.016*sin(6*a+3*t)*sin(PI*t)+raised
        const p=arm.getPoint(t), normal=V(s*cos(t*PI-.32),sin(t*PI-.32),0)
        const tangent=arm.getTangent(t)
        normal.addScaledVector(tangent,-normal.dot(tangent)).normalize()
        const cross=V().crossVectors(tangent,normal)
        return p.addScaledVector(normal,r*cos(a)).addScaledVector(cross,r*sin(a)).toArray()
      }
      surface(satin,red,26,22,(u,v)=>sleeve(u,v),(u,v)=>.81+.16*sin(tau*6*u+3*v))
      surface(metal,gold,32,6,(u,v)=>sleeve(u,.905+v*.095,.007+.005*sin(v*PI)))
      surface(satin,wine,32,3,(u,v)=>sleeve(u,.999,-v*.135))
      for(const t of [.86,.973])sweep(metal,light,arc(25,u=>sleeve(u,t,.012)),.009,32,5)
      sweep(metal,gold,[[s*.243,.828,.413],[s*.188,.945,.451],[s*.106,1.074,.519]],.074,9,10)
      const paw=(a,t)=>{
        const r=.103*pow(max(0,sin(t*PI)),.44)
        return [s*(.082+.114*pow(1-t,3)+r*sin(a)),.892+.389*t,.445+.078*sin(PI*t*.7)+r*cos(a)]
      }
      surface(metal,gold,22,15,(u,v)=>paw(tau*u,v),(u,v)=>.83+.17*v)
      for(const i of [-1,1])sweep(metal,bronze,arc(7,t=>paw(i*.357,.985-t*.21)),t=>.006*sin(PI*t),8,5)
    }
    // Polished sandalwood beads are individually strung on a hanging curve.
    const necklace = new THREE.CatmullRomCurve3([
      V(-.285,1.354,.19),V(-.383,1.235,.331),V(-.402,1.042,.468),
      V(-.343,.86,.562),V(0,.676,.582),V(.343,.86,.562),V(.402,1.042,.468),
      V(.383,1.235,.331),V(.285,1.354,.19)
    ])
    sweep(satin,ink,necklace.getPoints(30).map(p=>p.toArray()),.015,38,5)
    const pearls = necklace.getSpacedPoints(22)
    pearls.forEach((p,i)=>{
      const size=i===11?.061:.043
      bead(i===11?metal:satin,i===11?light:i%6===2?teal:0x572117,p.toArray(),size,size,size,10)
      if(i<22)bead(metal,light,p.clone().lerp(pearls[i+1],.5).toArray(),.016,.016,.016,6)
    })
    bead(satin,teal,[0,.676,.634],.034,.034,.016)
    for(let i=-3;i<=3;i++)sweep(satin,i%3===0?wine:red,
      [[0,.628,.583],[i*.012,.562,.584],[i*.017,.477,.564]],.011,6,4)
    bead(metal,gold,[0,.598,.582],.046,.021,.043)

    // The face is a single softly squared profile, wider below the temples.
    // Cheek domes, muzzle and the bridge of the nose are displaced in the skin.
    const faceZ=(x,y)=>{
      const h=(y-1.755)/.444, w=.597*(1-.1*h+.04*Math.exp(-10*(h+.28)**2))
      const d=pow(max(0,1-pow(abs(h),2.34)-pow(abs(x/w),2.25)),1/2.25)
      const pillow=(a,b,p,q)=>Math.exp(-(((abs(x)-a)/p)**2+((y-b)/q)**2))
      return .03+d*(.458+.050*pillow(.085,1.622,.122,.077)
        +.041*pillow(.29,1.655,.155,.103)+.023*pillow(0,1.72,.088,.114))
    }
    surface(metal,gold,68,36,(u,v)=>{
      const a=(u-.5)*tau,h=ell(sin((v-.5)*PI),2/2.34)
      const w=.597*(1-.1*h+.04*Math.exp(-10*(h+.28)**2))
      const x=w*ell(sin(a),2/2.25)*pow(max(0,1-pow(abs(h),2.34)),1/2.25)
      const y=1.755+.444*h
      return [x,y, cos(a)>=0?faceZ(x,y):.06-faceZ(x,y)]
    },(u,v)=>.74+.26*Math.min(1,v*2.5))
    function engraving(points,col,width,m=satin){
      const coords=points.map(([x,y])=>[x,y,faceZ(x,y)+.004])
      sweep(m,col,coords,t=>width*pow(max(0,sin(PI*t)),.39),16,7)
    }
    for(const s of sides){
      // Pinched ears with a thick rolled rim, inset pink-bronze inner bowl.
      const ear=(u,v)=>{
        const a=u*tau, width=.227*pow(1-v,.72)+.002
        const x=.367+.132*v+width*sin(a)
        const z=.017+.051*v+(.149*pow(1-v,.59)+.004)*cos(a)
        return [s*x,1.924+.407*v+.065*sin(a)*(1-v),z]
      }
      surface(metal,gold,22,15,ear)
      const shell=(u,v)=>{
        const rim=sin(PI*v)**.56
        const a=(u-.5)*2.03*rim, t=.213+.652*v
        const [x,y,z]=ear(a/tau,t)
        return [x,y,z+.009+.009*(2*u-1)**2]
      }
      surface(satin,0xd35c40,16,18,shell,(u,v)=>.60+.37*v+.15*(u-.5))
      for(const k of [0,1])sweep(metal,light,arc(12,t=>shell(k,t)),t=>.013*pow(sin(t*PI),.5),16,5)
      const side=(points,col,w,m)=>engraving(points.map(([x,y])=>[s*x,y]),col,w,m)
      side([[.097,1.814],[.151,1.782],[.246,1.77],[.332,1.788],[.373,1.819]],ink,.022)
      side([[.141,1.881],[.208,1.911],[.3,1.89]],amber,.013,metal)
      side([[0,1.658],[.009,1.614],[.06,1.582],[.122,1.589],[.166,1.628]],ink,.014)
      for(let i=0;i<3;i++){
        const y=1.636+(i-1)*.046
        side([[.306,y],[.405,y+(i-1)*.013],[.527,y+(i-1)*.043]],0x8c411b,.009)
      }
      side([[.184,2.153],[.143,2.07],[.117,2.018]],amber,.027,metal)
    }
    engraving([[0,2.19],[0,2.105],[0,1.993]],amber,.032,metal)
    surface(satin,0x672118,24,12,(u,v)=>{
      const width=.07*pow(max(0,sin(PI*v)),.44)*(.54+.78*v)
      return [width*sin(tau*u),1.63+.075*v,.536+width*.55*cos(tau*u)]
    })
    bead(metal,light,[-.019,1.684,.568],.012,.005,.007,8)

  }

  // Openwork sun disk. Every scallop is a curled strip with a raised ridge.
  // A soft falloff on a rear disk lights the filigree only, never the scene.
  const haloY=1.493
  const radial=(a,r,z)=>[r*sin(a),haloY+r*cos(a),z]
  function ring(r,t,col,z=-.536,m=metal) {
    surface(m,col,84,6,(u,v)=>radial(tau*u,r+t*cos(tau*v),z+t*sin(tau*v)))
  }
  if(!cat) {
    // The walking camera sees the figure from below, so leave breathing
    // room above the crown and add a second sunburst around the face.
    const corona=(a,r,z)=>[r*sin(a),1.878+r*cos(a),z]
    for(const r of [.513,.547]){
      surface(metal,gold,72,6,(u,v)=>corona(u*tau,r+.009*sin(v*tau),-.481+.009*cos(tau*v)))
    }
    for(let i=0;i<72;i++){
      const a=i*tau/72
      surface(glow,i%3===0?0xffda79:0xe6a545,1,1,(u,v)=>corona(a+(u-.5)*.015,.392+v*(i%3===0?.204:.157),-.478))
    }
  }
  ring(.742,.025,amber);ring(.781,.009,0xffe699,-.514,glow)
  ring(.961,.022,gold);ring(.992,.007,0xffdda1,-.535,glow)
  for(let i=0;i<40;i++){
    const a=i*tau/40
    const leaf=(u,t)=>{
      const q=2*u-1, k=sin(t*PI)
      return radial(a+.053*t+.078*q*k**.74,.776+.188*t,-.533+.048*k*(1-abs(q)))
    }
    surface(metal,i%2===0?gold:amber,4,7,leaf,(u,v)=>.63+.37*(1-abs(2*u-1)))
    sweep(glow,0xffedaa,arc(7,t=>leaf(.5,t)),.0045,6,3)
    const l=i%5===0?.123:i%2===0?.080:.053
    const ray=(u,t)=>radial(a+.008*t+(u-.5)*.054*pow(1-t,.85),.958+l*t,-.528+.018*sin(PI*u))
    surface(metal,gold,3,4,ray)
    bead(glow,0xffe9a6,radial(a,.963+l,-.52),.010,.010,.010,5)
    bead(metal,light,radial(a,.739,-.51),.019,.019,.019,5)
  }
  for(const [i,data] of batches.entries()){
    const g=new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(data.p,3))
    g.setAttribute('color',new THREE.Float32BufferAttribute(data.c,3))
    g.setIndex(data.ix);g.computeVertexNormals()
    const mat=i===glow?new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}):finish(i===metal,i===skin)
    const item=new THREE.Mesh(g,mat)
    item.name=['Carved gilt','Vermilion and jade','Halo inlay','Brushed gold'][i]
    group.add(item)
  }
  const haze=new THREE.CircleGeometry(1.07,80), falloff=new Uint8Array(96*96*4)
  for(let i=0;i<96*96;i++){
    const r=Math.hypot(i%96-47.5,Math.floor(i/96)-47.5)/48
    const power=Math.min(1,.32*(1-r*r)+.62*Math.exp(-(((r-.76)/.17)**2)))
    falloff.set([255,145,33,Math.round(255*max(0,power)*Math.min(1,max(0,1-r)*10))],4*i)
  }
  const map=new THREE.DataTexture(falloff,96,96)
  map.minFilter=map.magFilter=THREE.LinearFilter;map.colorSpace=THREE.SRGBColorSpace;map.needsUpdate=true
  const aura=new THREE.Mesh(haze,new THREE.MeshBasicMaterial({map,transparent:true,opacity:.56,depthWrite:false,blending:THREE.AdditiveBlending}))
  aura.position.set(0,haloY,-.595);aura.name='Halo bloom';group.add(aura)
  return group
}
