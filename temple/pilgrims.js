import * as T from 'three'
import {available} from './follow.js'
import {makePerson} from './people.js'

const {clamp,damp,smoothstep}=T.MathUtils
const pi=Math.PI
// The same paving and bridge curve as the court. Idle characters on the
// terraces stand outside the narrower player movement corridors.
export function paving(x,z){
  if(z>=4.33&&z<=12)return .59*Math.sin((z-4.33)*pi/7.67)-.016
  if(Math.abs(x)>5.59)return .57*clamp((3.18-z)/.71,0,1)
  const step=clamp((1.34-z)/1.43,0,1)
  return (Math.abs(x)<1.99||z<-.09?step:0)+(z< -1.46?.042:0)
}
const guides={
  gate:['知客僧 · 明川','Greeter · Mingchuan','雪刚停了一阵。沿桥直走，穿过那两扇朱门，就能听见木鱼声。','Cross the bridge and walk through the red doors to find the wooden fish.','hall','带我入殿','Take me inside'],
  incense:['香灯师 · 净远','Lamp keeper · Jingyuan','三支香同燃，抵十声木鱼。愿你今天写的代码，一次就过。','One offering is worth ten wooden fish taps. May your code pass on the first try.','incense','去上香','Offer incense'],
  bell:['守钟人 · 松年','Bell keeper · Songnian','左边钟楼里能订重置提醒。登记好，出了山门也能收到消息。','Set up reset alerts in the bell tower to hear the news even after you leave.','subscribe','去钟楼','See the bell'],
  tile:['书生 · 沈砚','Scholar · Shen Yan','大殿右手有块莲花砖。把名字写在背面，下次用同一个浏览器来，还能翻出来看。','There’s a lotus tile on the right. Your inscription stays in this browser.','tile','找莲花砖','Find the tile'],
  book:['典籍师 · 了闻','Archivist · Liaowen','上一次是什么时候重置的？东边的藏经阁里，卷首记着每次公告的出处。','The eastern archive holds past reset announcements and their sources.','history','去看记录','Browse records'],
  tablets:['香客 · 阿晴','Pilgrim · Qing','我每年都来找「四季平安」那一块。你想选哪四个字？','I look for the blessing of peace in all seasons every winter. Which would you choose?','tablets','去看祈福牌','Find blessings'],
  wish:['小师父 · 觉安','Novice · Juean','木鱼敲一声，记一愿。重置卡一张也不会少。','The wooden fish counts wishes. It never uses your reset credits.','hall','去敲木鱼','Tap the woodfish'],
  bridge:['看雪人 · 阿棠','Snow watcher · Tang','走到桥头再转身看。雪把三层屋檐都描白了，红梅正开呢。','Look up from the bridge. The snow outlines all three roofs above the plum blossoms.','gate','去桥头','See the bridge']
}

function turn(old,angle,rate,dt){
  return old+Math.atan2(Math.sin(angle-old),Math.cos(angle-old))*(1-Math.exp(-dt*rate))
}

export function makePilgrims(scene,app){
  const roster=[],zh=document.documentElement.lang!=='en'
  const group=new T.Group()
  group.name='Winter pilgrims'
  scene.add(group)
  let time=0,speaker=null,near=null
  function add(role,x,z,face,gesture,story,route=[]){
    const i=roster.length
    const actor=makePerson(role,i+1)
    const scale=.829+((i*137)%17)*.013
    actor.root.scale.setScalar(scale)
    actor.root.name=role+' '+(i+1)
    const paints=[]
    actor.root.traverse(obj=>{
      if(!obj.isMesh)return
      const m=obj.material
      paints.push([m,m.opacity,m.transparent,m.depthWrite])
    })
    group.add(actor.root)
    roster.push({actor,x,z,px:x,pz:z,face,yaw:face,gesture,story,scale,route:[[x,z],...route],to:1,
      speed:.56+(i%5)*.074,wait:(i%3)*.24,phase:i*2.339,step:0,pace:0,paints,alpha:1})
  }
  // Travellers keep right on the bridge. Sweepers and worshippers stay
  // beside the path so neither a shortcut nor manual walking gets blocked.
  add('monk',1.09,11.16,-2.38,'bow','gate')
  add('visitor',-.94,9.82,0,'idle','bridge',[[-.94,6.52],[-.95,10.98]])
  add('visitor',.846,6.35,pi,'idle','book',[[.85,9.74],[.87,5.19]])
  add('visitor',-1.13,5.47,-pi/2,'idle','bridge')
  add('keeper',-1.29,13.51,.83,'sweep','gate')
  add('visitor',1.29,14.73,-.21,'idle','bridge',[[1.34,16.38]])
  add('visitor',-1.05,16.37,.1,'idle','tablets',[[-1.06,14.48]])
  add('monk',-3.73,2.79,1.82,'pray','incense')
  add('visitor',-1.67,2.71,-1.15,'pray','incense')
  add('visitor',-3.61,3.82,.41,'pray','tablets')
  add('visitor',-5.62,3.7,pi/2,'idle','bell',[[-4.24,3.57],[-6.15,3.58]])
  add('monk',-6.88,2.22,2.39,'talk','bell')
  add('keeper',-8.96,2.07,1.14,'idle','bell')
  add('visitor',-8.65,3.61,-.19,'bow','bell')
  add('visitor',-9.48,3.72,.57,'idle','bridge')
  add('visitor',1.45,3.08,1.51,'idle','book',[[4.18,3.27],[2,3.36]])
  add('visitor',3.81,3.86,-.91,'talk','tile')
  add('monk',3.08,2.79,-.97,'sweep','gate')
  add('visitor',5.27,3.48,1.48,'idle','book',[[7.17,3.62]])
  add('keeper',6.79,2.18,2.49,'talk','book')
  add('visitor',8.85,2.22,-2.32,'idle','book')
  add('visitor',9.05,3.69,-.36,'bow','book')
  add('visitor',1.19,.98,0,'idle','wish',[[1.19,-.53],[1.18,1.58]])
  add('visitor',-1.31,.27,0,'pray','tablets')
  add('monk',-1.52,-.769,2.59,'bow','wish')
  add('visitor',2.78,-.79,-1.4,'talk','tile')
  add('visitor',3.49,-.74,-1.71,'idle','bridge')
  add('visitor',-3.64,-.73,1.73,'idle','gate',[[-2.47,-.68]])
  const exteriorCount=roster.length
  add('monk',-1.72,-4.41,.23,'pray','wish')
  add('visitor',-1.72,-3.48,.36,'pray','tablets')
  add('visitor',1.735,-4.25,-.36,'pray','tile')
  add('monk',1.72,-5.06,-.38,'bow','wish')
  add('keeper',3.62,-3.52,-1.03,'idle','tile',[[3.68,-5.97]])
  add('visitor',4.14,-6.74,-.19,'pray','tablets')
  add('visitor',-3.43,-7.54,.17,'pray','tablets')
  add('visitor',-4.12,-6.83,.23,'bow','tablets')
  add('monk',-3.38,-5.16,.37,'idle','wish',[[-3.35,-3.02]])
  add('visitor',7.04,.82,.94,'idle','book')
  add('monk',-8.97,.45,1.65,'pray','bell')
  function inView(n,camera){
    const dx=n.x-camera.position.x,dz=n.z-camera.position.z
    return available(camera.position.x,camera.position.z,dx,dz)>=Math.hypot(dx,dz)-.12
  }
  const dot=app?.querySelector('[data-greet]'), bubble=app?.querySelector('.pilgrim-chat')
  if(app)app.dataset.pilgrims=String(roster.length)
  const right=new T.Vector3(),test=new T.Vector3(),toEye=new T.Vector3()
  function dismiss(){
    speaker=null
    if(bubble)bubble.hidden=true
  }
  function talk(person=near){
    if(!person||!app)return
    speaker=person
    const info=guides[person.story]
    bubble.querySelector('strong').textContent=info[zh?0:1]
    bubble.querySelector('p').textContent=info[zh?2:3]
    const guide=bubble.querySelector('[data-lead]')
    guide.textContent=info[zh?5:6]+'　›'
    guide.onclick=()=>{dismiss();app.querySelector('[data-walk="'+info[4]+'"]').click()}
    dot.hidden=true;bubble.hidden=false
  }
  if(app)bubble.querySelector('[data-bye]').onclick=dismiss
  function update(dt,camera,player,indoors){
    time+=dt
    near=null
    let score=Infinity
    if(player)toEye.subVectors(camera.position,player).normalize()
    for(let i=0;i<roster.length;i++){
      const n=roster[i],{actor,route}=n
      if(i>=exteriorCount&&!indoors){actor.root.visible=false;continue}
      const talking=speaker===n
      const oldX=n.x,oldZ=n.z
      let heading=n.face
      if(route.length>1&&!talking){
        n.wait-=dt
        const [a,b]=route[n.to],dx=a-n.px,dz=b-n.pz,d=Math.hypot(dx,dz)
        heading=Math.atan2(dx,-dz)
        if(n.wait<=0){
          const f=Math.min(dt*n.speed/Math.max(.0001,d),1)*Math.max(0,Math.cos(n.yaw-heading))
          n.px+=dx*f;n.pz+=dz*f
          if(d<.021){n.to=(n.to+1)%route.length;n.wait=1.55+i%4}
        }
      }
      let tx=n.px,tz=n.pz
      const dx=player?player.x-tx:0,dz=player?player.z-tz:0
      const sep=Math.hypot(dx,dz)
      if(player&&sep<.86&&!talking){
        // Step out of the visitor's lane; bridge and stair approaches have
        // their own rail limits. Keep the ritual stations on their platforms.
        const margin=(.86-sep)*.86
        tx-=dx/Math.max(sep,.01)*margin
        tz-=dz/Math.max(sep,.01)*margin*.42
        if(tz>4.27&&tz<12)tx=clamp(tx,-1.21,1.21)
      }
      n.x=damp(n.x,tx,9,dt);n.z=damp(n.z,tz,9,dt)
      const step=Math.hypot(n.x-oldX,n.z-oldZ)
      if(talking)heading=Math.atan2(player.x-n.x,n.z-player.z)
      n.yaw=turn(n.yaw,heading,5.7,dt)
      n.step+=step*6.47;n.pace=damp(n.pace,dt?Math.min(1,step/dt/.57):0,10,dt)
      let y=paving(n.x,n.z)
      if(i>=exteriorCount&&Math.abs(n.x)<2)y=1.236
      if(Math.abs(n.x)<1.75&&n.z>-.11&&n.z<1.37)y=Math.max(y,(6-Math.floor((n.z+.215)/.25))/6)
      actor.root.position.set(n.x,y,n.z);actor.root.rotation.y=-n.yaw
      let opacity=1
      if(player){
        test.set(n.x,y+.84,n.z).sub(player)
        const depth=test.dot(toEye)
        const d=test.length()
        if(depth>0&&depth<camera.position.distanceTo(player)+.3){
          const separation=test.addScaledVector(toEye,-depth).length()
          opacity=smoothstep(separation,.27,.75)
        }
        opacity=Math.min(opacity,smoothstep(d,.28,.61))
        if((n.z< -1.39&&player.z>-.3)||(n.z> -1.39&&player.z< -2.32&&Math.cos(camera.rotation.y)>.48))opacity=0
      }
      if(n.alpha!==opacity){
        n.alpha=opacity
        for(const [mat,a,trans,depth] of n.paints){
          mat.opacity=a*opacity;mat.transparent=trans||opacity<1;mat.depthWrite=depth&&opacity===1
        }
      }
      actor.root.visible=opacity>.025
      if(!actor.root.visible)continue
      actor.animate(time+n.phase,n.step,n.pace,talking?'talk':n.gesture)
      if(!player||speaker||sep>2.88||sep<.49||opacity<.93||Math.abs(player.y-y-.9)>.81)continue
      if((player.z< -1.39)!==(n.z< -1.39))continue
      const p=right.set(n.x,y+1.56*n.scale,n.z).project(camera)
      const cost=sep+Math.abs(p.x)*.66
      if(cost<score&&Math.abs(p.x)<.815&&p.y<.596&&p.y>-.34&&p.z<1&&p.z>0&&inView(n,camera)){
        score=cost;near=n
        dot.style.left=(p.x+1)*50+'%';dot.style.top=(1-p.y)*50+'%'
      }
    }
    if(dot)dot.hidden=!near
  }
  function pick(ray,player){
    for(const n of roster){
      if(n.alpha<.81||!n.actor.root.visible)continue
      const p=n.actor.root.position
      if(p.distanceTo(player)>3.21||(p.z< -1.4)!==(player.z< -1.4))continue
      const d=ray.distanceToPoint(test.set(p.x,p.y+.94*n.scale,p.z))
      if(d<.33&&inView(n,{position:ray.origin}))return n
    }
  }
  return {update,talk,pick,dismiss,get speaking(){return Boolean(speaker)},get near(){return near}}
}
