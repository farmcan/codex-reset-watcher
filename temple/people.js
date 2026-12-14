import * as T from 'three'

const {PI,sin,cos,sqrt,abs,min,max,pow}=Math, tau=2*PI
const V=(x,y,z)=>new T.Vector3(x,y,z)
const edge=(x,a,b)=>max(0,min(1,(x-a)/(b-a)))
const arc=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)))
const soft=(x,n)=>Math.sign(x)*pow(abs(x),n)
const sides=[-1,1]
const ensembles=[
  [0x276875,0xc0dbd6,0x892631],[0x483b63,0xefd0a8,0xb86954],
  [0x904332,0xe7b450,0x243350],[0x315142,0xd3bd83,0x92512a],
  [0xe6cfac,0x79533f,0x316476],[0x375480,0xa1c5d5,0x733840],
  [0xa45c70,0xffddd0,0x3a4265],[0x895324,0xebb84a,0x164b4a]
]
const gold=0xf6c159, cream=0xfff0cf, ink=0x22171b, jade=0x1e9683, vermilion=0xdb2119
const cloth=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
let shade
function shadow(){
  if(!shade){
    const pixels=new Uint8Array(32*32*4)
    for(let i=0;i<1024;i++){
      const r=((i%32-15.5)**2+(Math.floor(i/32)-15.5)**2)/256
      pixels.set([255,255,255,Math.round(140*max(0,1-r)**2)],i*4)
    }
    const map=new T.DataTexture(pixels,32,32)
    map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
    shade=new T.Mesh(new T.PlaneGeometry(.71,.54),new T.MeshBasicMaterial({
      color:0x381e2b,map,transparent:true,depthWrite:false}))
    shade.rotation.x=-PI/2;shade.position.y=.007;shade.name='Foot shadow'
  }
  const copy=shade.clone()
  copy.material=shade.material.clone()
  return copy
}

export function makePerson(role,seed=0) {
  const hero=role==='player', monk=role==='monk', keeper=role==='keeper'
  const variant=abs(Math.trunc(seed)), style=variant%6
  const bun=hero||(!monk&&!keeper&&(style===0||style===4)), hat=keeper||(!monk&&!hero&&style===2)
  const knit=!monk&&!hero&&!keeper&&(style===1||style===5)
  const [coat,trim,accent]=hero?[0xd3201b,cream,0x8f151f]:monk?
    [variant%2?0xcc641a:0xe7a635,0xf5c260,0x982814]:keeper?
    [variant%2?0x365641:0x263e53,0xe4a246,0x753a2d]:ensembles[(variant*3+Math.floor(variant/6))%8]
  const hair=[0x25191b,0x2c2429,0x3c2822,0x362023,0x21202b][variant%5]
  const face=hero?0xffd2ae:[0xe6aa7b,0xfcd1b2,0xd89168,0xfac394][variant%4]
  const pants=hero?0x202943:monk?0x6f341d:0x282734
  const boots=hero?0x442022:monk?0x4c3730:0x3b2927
  const root=new T.Group()
  root.name=role+' '+variant
  root.add(shadow())
  const bones=[],pos=[],colors=[],joint=[],weights=[],idx=[],paint=new T.Color()
  const pelvisY=.607,kneeY=.332,ankleY=.057,shoulderY=1.005
  function bone(parent,name,x,y,z){
    const b=new T.Bone()
    b.name=name;b.userData.index=bones.length;b.userData.rest=V(x,y,z)
    b.position.copy(b.userData.rest)
    if(parent){b.position.sub(parent.userData.rest);parent.add(b)}
    bones.push(b)
    return b
  }
  const hips=bone(null,'Pelvis',0,0,0)
  const body=bone(hips,'Torso',0,pelvisY,0), head=bone(body,'Head',0,1.103,0)
  const scarf=bone(body,'Scarf',.08,1.023,.123), cape=bone(body,'Coat hem',0,.834,.068)
  const limbs=sides.map(s=>{
    const thigh=bone(hips,'Thigh',s*.082,pelvisY,0),shin=bone(thigh,'Shin',s*.082,kneeY,0)
    const foot=bone(shin,'Foot',s*.082,ankleY,0)
    const upper=bone(body,'Shoulder',s*.163,shoulderY,0),elbow=bone(upper,'Elbow',s*.163,.806,0)
    const hand=bone(elbow,'Wrist',s*.163,.612,0)
    return {s,thigh,shin,foot,upper,elbow,hand}
  })
  const broom=bone(hips,'Broom',0,0,0), mallet=bone(hips,'Mallet',0,0,0)
  // Each cloth seam can feather across two joints. Everything from the
  // boots to the ornaments shares one indexed, vertex-coloured skin.
  function grid(parent,col,n,h,fn,tone,wrap=true){
    const start=pos.length/3, length=wrap?n:n+1
    paint.set(col)
    for(let j=0;j<=h;j++)for(let i=0;i<length;i++){
      const u=i/n,v=j/h,p=fn(u,v,j)
      const f=tone?tone(u,v,p):1
      const a=start+j*length+i,b=start+j*length+(i+1)%length
      pos.push(...p);colors.push(paint.r*f,paint.g*f,paint.b*f)
      const binding=typeof parent==='function'?parent(u,v,p):parent
      if(Array.isArray(binding)){
        const [one,two,t]=binding
        joint.push(one.userData.index,two.userData.index,0,0);weights.push(1-t,t,0,0)
      }else{
        joint.push(binding.userData.index,0,0,0);weights.push(1,0,0,0)
      }
      if(i<n&&j<h)idx.push(a,b,a+length,b,b+length,a+length)
    }
  }
  const light=(u,v)=>.68+.32*v
  function form(parent,col,rows,n=hero?18:10,tone=light) {
    grid(parent,col,n,rows.length-1,(u,v,j)=>{
      const [y,w,r=w,z=0,x=0,p=1]=rows[j]
      return [x+w*soft(sin(tau*u),p),y,z+r*soft(cos(tau*u),p)]
    },tone)
  }
  function gem(parent,col,[x,y,z],rx,ry=rx,rz=rx,n=hero?10:7,m=4) {
    grid(parent,col,n,m,(u,v)=>{
      const a=tau*u,b=PI*(v-.5)
      return [x+rx*sin(a)*cos(b),y+ry*sin(b),z+rz*cos(a)*cos(b)]
    },light)
  }
  function cord(parent,col,points,r,n=5) {
    const frames=points.map((p,i)=>{
      const a=points[max(i-1,0)],b=points[min(i+1,points.length-1)]
      const t=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
      const side=V().crossVectors(t,abs(t.z)>.94?V(0,1,0):V(0,0,1)).normalize()
      return [side,V().crossVectors(t,side)]
    })
    grid(parent,col,n,points.length-1,(u,v,j)=>{
      const [A,B]=frames[j],w=typeof r==='function'?r(v):r
      return V(...points[j]).addScaledVector(A,w*sin(tau*u)).addScaledVector(B,w*cos(tau*u)).toArray()
    })
  }
  // Shaped leather uppers, separate dark soles and articulated knees.
  for(const {s,foot,thigh,shin,upper,elbow,hand} of limbs) {
    const leg=s*.082,arm=s*.163
    const socks=monk?0xb89974:hero?0x30384b:pants
    form(foot,0x241c1c,[[0,.044,.09,-.026,leg,.7],[.018,.05,.094,-.026,leg,.7]],8)
    form(foot,boots,[[.017,.05,.094,-.026,leg,.68],[.049,.049,.093,-.026,leg,.75],
      [.071,.047,.059,-.003,leg],[.102,.044,.045,0,leg]],10)
    form(shin,boots,[[.057,.044,.046,0,leg],[.133,.047,.05,0,leg],[.209,.056,.055,0,leg]],8)
    form(shin,monk?trim:0x966245,[[.18,.058,.06,0,leg],[.212,.061,.062,0,leg]],8)
    form((u,v,p)=>[shin,thigh,edge(p[1],.291,.376)],socks,[
      [.188,.052,.052,0,leg],[.235,.061,.061,0,leg],[.31,.063,.066,0,leg],
      [.344,.068,.071,-.003,leg],[.465,.078,.086,0,leg],[.615,.075,.091,0,leg]
    ],9)
    const sleeve=hero?0x314458:monk?coat:keeper?0x654233:coat
    const w=monk?.086:.064
    form((u,v,p)=>[elbow,upper,edge(p[1],.769,.839)],sleeve,[
      [.604,.041,.043,0,arm],[.64,w,w,0,arm],[.697,w+.004,w+.006,0,arm],
      [.785,w,w+.005,0,arm],[.823,w+.001,w+.01,0,arm],
      [.945,.071,.074,0,arm],[1.008,.062,.06,0,arm],[1.047,.015,.012,0,arm]
    ],9)
    form(elbow,monk?accent:trim,[[.612,.052,.051,0,arm],[.643,w+.001,w+.002,0,arm]],9)
    if(hero||monk) form(elbow,gold,[[.652,w+.002,w+.003,0,arm],[.66,w+.003,w+.004,0,arm]],9)
    const glove=monk||keeper?face:hero?0x572e24:0x56382d
    form(hand,glove,[[.512,.007,.016,0,arm],[.526,.021,.032,0,arm],[.563,.026,.043,0,arm],
      [.605,.025,.03,0,arm],[.629,.024,.023,0,arm]],8)
    gem(hand,glove,[arm-s*.012,.572,-.036],.016,.028,.016,6,3)
  }
  // Coat panels and sloping inner lapels.
  form(body,hero?0x2b3849:coat,[
    [.566,.129,.098],[.66,.134,.109],[.74,.142,.11],[.87,.152,.121],
    [.986,.176,.107],[1.035,.151,.088],[1.07,.066,.06],[1.078,.002,.002]
  ])
  form(body,face,[[1.008,.053],[1.16,.057]],9)
  const hem=monk?.183:hero?.381:keeper?.446:[.365,.47,.339,.546][variant%4]
  const gown=(u,v)=>{
    const a=tau*u,f=sin(7*a+.65*v)*.009*(1-v),r=(1-v)**1.3
    return [(.154+.064*r+f)*sin(a),hem+(.782-hem)*v+.011*cos(a*4)*(1-v),
      (.119+.075*r+f)*cos(a)]
  }
  const lower=(u,v,p)=>p[1]>.61?[body,hips,edge(.785-p[1],0,.155)]:
    [hips,limbs[p[0]<0?0:1].thigh,.88*edge(abs(p[0]),0,.06)]
  grid(lower,hero?0x31465b:monk?0xef9d28:coat,hero?27:19,5,gown,(u,v)=>.72+.18*v+.1*sin(7*u*tau+.65*v))
  grid(lower,hero?trim:accent,hero?27:19,1,(u,v)=>{
    const [x,y,z]=gown(u,.02+.052*v)
    return [x*1.015,y,z*1.015]
  })
  form(body,monk?accent:boots,[[.727,.172,.139],[.797,.17,.136]])
  if(!monk){
    cord(body,trim,[[.077,1.039,-.081],[.046,.969,-.109],[-.113,.82,-.087]],.012)
    for(let i=0;i<3;i++)gem(body,hero?gold:trim,[0,.831+i*.057,-.123],.011,.01,.008,5,3)
  }
  if(monk){
    grid(body,accent,16,4,(u,v)=>{
      const a=(u-.5)*tau
      return [(.157+.013*v)*sin(a),.756+.167*v-.108*v*sin(a),(.129+.004*v)*cos(a)]
    },(u,v)=>.7+.16*sin(u*6*PI+2*v)+.19*v)
    const pearls=arc(17,t=>[.137*cos(PI*t),1.048-.187*sin(PI*t),-.091-.07*sin(PI*t)])
    cord(body,0x421c12,pearls,.007,4)
    pearls.forEach((p,i)=>gem(body,i===8?gold:0x502018,p,.017,.017,.017,5,3))
  }else{
    form(body,hero?0xffeed1:trim,[[1.015,.145,.119],[1.041,.167,.138],[1.089,.15,.126],
      [1.128,.094,.085],[1.113,.054,.051]],hero?21:13)
  }
  // Soft jaw, projecting nose, lashes and a cap of dark winter hair.
  form(head,face,[[1.092,.017,.027,-.035],[1.111,.061,.065,-.027],
    [1.151,.091,.088,-.018],[1.203,.104,.106,-.006],[1.253,.105,.11,0],
    [1.303,.086,.096,.003],[1.329,.05,.054,.005],[1.343,.001,.001,.006]
  ],hero?22:14)
  for(const s of sides){
    gem(head,face,[s*.103,1.182,0],.017,.027,.017)
    gem(head,ink,[s*.041,1.194,-.103],.008,.012,.006,6,4)
    cord(head,hair,[[s*.019,1.218,-.111],[s*.044,1.224,-.104],[s*.069,1.219,-.086]],.004,4)
    if(hero)gem(head,gold,[s*.11,1.149,.004],.007,.013,.007)
  }
  gem(head,face,[0,1.165,-.105],.009,.012,.012)
  cord(head,0x9f4e3e,[[-.022,1.144,-.098],[0,1.14,-.102],[.022,1.144,-.098]],.003,4)
  if(!monk){
    grid(head,hair,hero?24:15,7,(u,v)=>{
      const a=u*tau,front=max(0,-cos(a))
      const y=1.125+.123*front**.43+.015*sin(3*a)*front
      const b0=Math.asin((y-1.222)/.146),b=b0+v*(PI*.5-b0)
      const k=(cos(b)+.112*(1-v)**2)*(hat?.922:1)
      return [.119*sin(a)*k,1.222+(hat?.093:knit?.118:.146)*sin(b),.005+.128*cos(a)*k]
    },light)
    for(const s of sides)cord(head,hair,[[s*.078,1.279,-.063],[s*.096,1.218,-.051],
      [s*.1,1.177,-.047],[s*.088,1.12,-.062]],t=>.016*(1-t)+.002)
  }
  if(bun){
    gem(head,hair,[0,1.337,.059],.076,.072,.073,13,7)
    cord(head,accent,[[-.071,1.321,.113],[0,1.314,.135],[.071,1.327,.111]],.012)
    cord(head,gold,[[-.109,1.357,.1],[.11,1.322,.12]],.005)
    gem(head,jade,[.106,1.322,.12],.014)
    if(hero){
      cord(head,gold,[[.094,1.329,.119],[.103,1.246,.116]],.0028)
      gem(head,vermilion,[.103,1.241,.116],.009,.014,.009)
      for(let j=-3;j<=3;j++)cord(head,0x3c2928,arc(8,t=>{
        const b=1.248-1.65*t,a=j*(.14+.104*t)
        const k=cos(b)+.08*t*t
        return [.121*sin(a)*k,1.222+.146*sin(b),.005+.131*cos(a)*k]
      }),t=>.0041*sin(PI*t)**.46)
    }
  }else if(knit){
    form(head,trim,[[1.247,.136,.148],[1.294,.133,.143],[1.345,.096,.108],[1.378,.04,.042],[1.38,0]])
    form(head,accent,[[1.221,.141,.15],[1.274,.141,.154]])
    gem(head,trim,[0,1.379,.007],.033)
  }else if(hat){
    form(head,0xc59454,[[1.237,.214],[1.258,.214],[1.358,.061],[1.372,.021],[1.373,0]],16)
    form(head,accent,[[1.234,.219],[1.252,.217]],16)
  }
  // Scalloped scarlet mantle, fur collar, scarf tails and a leather satchel.
  if(hero) {
    const capelet=(u,v,d=0)=>{
      const a=(u-.5)*5.94
      const swell=.021*sin(v*PI)+d
      return [(.236-.083*v+swell)*sin(a),.903+.142*v+.027*cos(2*a)*(1-v),
        .012+(.164-.044*v+swell)*cos(a)]
    }
    grid(body,0xc2201b,35,5,(u,v)=>capelet(u,v),light,false)
    grid(body,gold,35,1,(u,v)=>capelet(u,.028+.052*v,.003),null,false)
    cord(body,gold,[[-.059,1.028,-.139],[0,1.002,-.156],[.059,1.028,-.139]],.006)
    gem(body,gold,[0,1.001,-.156],.025,.025,.01)
    gem(body,jade,[0,1.001,-.164],.016,.016,.008)
    const panel=(u,v,d=0)=>{
      const a=(u-.5)*(3.87+.75*v),f=1-v
      const fold=(.018*cos(8*a-.51*v)+.007*sin(14*a))*f
      return [(.16+.128*f**.74+fold+d)*sin(a),
        .464+.592*v+.095*f*abs(u*2-1)**2+.013*f*cos(8*a),
        .025+(.099+.103*f+fold+d)*cos(a)+.079*f]
    }
    const mantle=(u,v,p)=>[body,cape,edge(.911-p[1],0,.25)]
    grid(mantle,coat,44,12,(u,v)=>panel(u,v),(u,v)=>.77+.15*cos(8*(u-.5)*(3.87+.75*v)-.51*v)+.12*v,false)
    for(const [v0,h,c] of [[0,.037,accent],[.037,.012,gold],[.095,.006,gold]]){
      grid(mantle,c,44,2,(u,v)=>panel(u,v0+v*h,.003),null,false)
    }
    for(const u of [0,1])cord(mantle,accent,arc(10,v=>panel(u,v)),.009)
    for(let j=0;j<20;j++){
      const p=panel((j+.5)/20,.067,.006)
      gem(cape,gold,p,.007,.011,.006,5,3)
    }
    // The bag follows the mantle as it lifts. Its strap changes binding
    // across the shoulder so the clasp stays above the folds on long steps.
    cord(mantle,boots,[[.144,1.019,-.029],[.072,.95,-.105],[-.092,.824,-.104],
      [-.186,.706,.018],[-.197,.686,.157],[-.183,.732,.259],
      [-.053,.825,.229],[.039,.94,.187],[.084,.985,.151],[.111,1.053,.106]],.019,7)
    form(cape,0x80351e,[[.568,.073,.031,.292,-.183,.55],[.58,.09,.043,.277,-.183,.5],
      [.709,.094,.044,.245,-.183,.5],[.727,.086,.037,.244,-.183,.5],[.737,0,0,.236,-.183]],16)
    form(cape,0xb46732,[[.646,.091,.046,.272,-.183,.43],[.713,.097,.049,.257,-.183,.43],
      [.738,.087,.028,.241,-.183,.55]],16)
    gem(cape,gold,[-.183,.646,.319],.021,.023,.007)
    gem(cape,jade,[-.183,.646,.325],.012,.014,.004)
    cord(cape,gold,[[-.249,.686,.282],[-.25,.604,.326],[-.26,.562,.321]],.003)
    gem(cape,vermilion,[-.26,.566,.324],.011,.024,.011)
    // Small gilded plum blossoms set in the fabric itself.
    for(const [u,v,k] of [[.53,.39,1],[.612,.296,.66],[.47,.258,.51]]) {
      for(let i=0;i<5;i++)grid(mantle,0xf7b346,5,4,(a,b)=>{
        const t=i*tau/5+.29, spread=(a-.5)*.026*k*sin(b*PI)**.53
        return panel(u+.033*k*b*sin(t)+spread*cos(t),v+.064*k*b*cos(t)-spread*1.55*sin(t),.006)
      },null,false)
      gem(cape,cream,panel(u,v,.012),.009*k,.009*k,.006,6,3)
    }
    for(let j=0;j<18;j++){
      const a=tau*j/18
      gem(body,cream,[.147*sin(a),1.051+.009*sin(4*a),.122*cos(a)],.049,.045,.046,9,5)
    }
    for(const s of sides)grid(scarf,s<0?accent:vermilion,5,12,(u,v)=>{
      const x=.08+.068*v+.043*sin(v*4)+s*v*.039+(u-.5)*.061
      return [x,1.07-v*(s>0?.34:.261)+.034*sin(u*PI)*v,
        .12+.145*v+.026*sin(PI*v)+.012*cos(tau*u)+s*.012]
    },light,false)
    gem(body,gold,[.077,1.056,.161],.031,.031,.015)
    gem(body,jade,[.077,1.056,.173],.021,.021,.01)
  }
  // The two tools live in the shared skin, with the unused ones folded away.
  form(broom,0x9d6232,[[.16,.014],[1.26,.013]],6)
  form(broom,0xb78952,[[0,.13,.048],[.11,.103,.041],[.24,.034,.029]],9)
  form(broom,accent,[[.184,.069,.037],[.219,.053,.035]],8)
  form(mallet,0x845032,[[0,.013],[.36,.011]],6)
  gem(mallet,0xd28236,[0,.352,0],.042,.044,.059,8)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(joint,4))
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  g.setIndex(idx);g.computeVertexNormals()
  const mesh=new T.SkinnedMesh(g,cloth.clone())
  mesh.add(hips);mesh.bind(new T.Skeleton(bones))
  mesh.boundingSphere=new T.Sphere(V(0,.69,0),1.35)
  root.add(mesh)
  const down=V(0,-1,0), elbowVec=V(), reach=V(), up=V(0,1,0), offset=V(), axis=V()
  const q=new T.Quaternion()
  function animate(t=0,stride=0,amount=0,gesture='idle'){
    const pray=gesture==='pray'||gesture==='bow', sweep=gesture==='sweep',strike=gesture==='strike'
    const talk=gesture==='talk', phase=t+variant*1.731
    const bow=gesture==='bow'?.42+.18*cos(t*2.75):0
    const swing=sin(stride)*amount, weight=cos(stride)*amount
    const breathe=.004*sin(phase*2.47)
    const bob=-.006-.061*weight**2-.006*amount+.002*abs(swing)+breathe
    hips.position.y=bob
    body.rotation.set(-.034*amount-bow-(sweep?.13:0),.112*weight,-.047*swing)
    head.rotation.set((pray?-.13:0)+.025*sin(phase*2.46)+(talk?.081*cos(phase*5):0),
      (hero?.033:.133)*sin(phase*1.72)-.057*weight,.033*sin(phase*2))
    scarf.rotation.set(-.05-.16*amount+.088*sin(phase*3),.14*sin(phase*2.1),.14*weight)
    cape.rotation.set(-.08*amount-.03*sin(phase*2.54),.113*weight,.046*swing)
    broom.scale.setScalar(sweep?1:0)
    mallet.scale.setScalar(strike?1:0)
    const broomX=-.285+.256*sin(t*2.56)
    if(sweep){
      broom.position.set(broomX,-bob+.021,-.40)
      broom.quaternion.setFromUnitVectors(up,axis.set(.094-broomX,.916,.19).normalize())
    }
    for(const {s,thigh,shin,foot,upper,elbow,hand} of limbs){
      const f=((stride+(s>0?PI:0))%tau+tau)%tau/PI
      const step=f<=1?2*f-1:cos((f-1)*PI)
      const lift=f<=1?0:-sin(PI*f)*amount
      const z=.232*amount*step
      const y=pelvisY-ankleY+bob-.123*lift
      const angle=Math.acos(min(1,Math.hypot(z,y)/.55))
      thigh.rotation.x=Math.atan2(-z,y)+angle
      shin.rotation.x=-2*angle
      foot.rotation.x=-thigh.rotation.x-shin.rotation.x-.21*lift
      let x=s*(.216+amount*.071*max(0,step)),h=.656+.045*amount,d=-.078+z*.59
      if(pray){x=s*.022;h=.919;d=-.241}
      else if(talk&&s>0){x=.257+.067*sin(phase*2.23);h=.845+.07*sin(t*4);d=-.265}
      else if(sweep){
        offset.set(0,(s===1?.928:.741)/(1-2*broom.quaternion.z**2-2*broom.quaternion.x**2),0).applyQuaternion(broom.quaternion).add(broom.position)
        offset.y-=pelvisY
        offset.applyQuaternion(q.copy(body.quaternion).invert())
        x=offset.x;h=offset.y+pelvisY;d=offset.z
      }else if(strike&&s>0){x=.124;h=.854+.103*cos(t*6);d=-.279}
      // Solve the elbow from the wrist target, keeping it outside the torso.
      reach.set(x-s*.163,h-shoulderY,d)
      const l=min(.392,reach.length())
      reach.normalize()
      elbowVec.set(s*.61,-.97,.7).addScaledVector(reach,-reach.dot(elbowVec)).normalize()
      const midway=(l*l+.199**2-.194**2)/(2*l)
      elbowVec.multiplyScalar(sqrt(max(0,.199**2-midway**2))).addScaledVector(reach,midway)
      reach.multiplyScalar(l).sub(elbowVec)
      upper.quaternion.setFromUnitVectors(down,elbowVec.normalize())
      elbow.quaternion.setFromUnitVectors(down,reach.normalize())
      hand.quaternion.copy(elbow.quaternion).invert()
      elbow.quaternion.premultiply(q.copy(upper.quaternion).invert())
      if(pray)hand.quaternion.multiply(q.setFromAxisAngle(axis.set(1,0,0),PI-.145))
      else hand.quaternion.multiply(q.setFromAxisAngle(axis.set(1,0,0),talk||sweep||strike?1.37:.42))
      if(strike&&s===1){
        mallet.position.set(x,h-pelvisY,d).applyQuaternion(body.quaternion)
        mallet.position.y+=pelvisY
        mallet.rotation.x=-1.274+.56*cos(6*t)
      }
    }
  }
  animate()
  return {root,animate}
}
