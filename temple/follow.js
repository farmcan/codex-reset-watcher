import * as T from 'three'

const {clamp,damp,smoothstep}=T.MathUtils
// These padded bounds describe solid objects at shoulder height. A sweep
// against them avoids casting through several hundred thousand roof triangles.
const obstacles=[]
function block(x,z,w,d){
  obstacles.push(new T.Box3(new T.Vector3(x-w/2-.096,-2,z-d/2-.096),
    new T.Vector3(x+w/2+.096,9,z+d/2+.096)))
}
for(const side of [-1,1]){
  block(side*2.946,-1.39,4.782,.44)
  block(side*.683,-1.837,.133,.76)
  block(side*5.19,-6.36,.25,10.2)
  block(side*2.65,-3.94,.5,.5)
  block(side*2.65,-6.42,.54,.64)
  block(side*3.84,-8.91,2.13,.69)
  block(7.88+side*1.505,.32,.25,3.06)
  block(7.88+side*.977,1.73,1.246,.424)
  block(7.88+side*.453,1.38,.097,.532)
  for(const z of [-1.19,1.83])block(-7.88+side*1.52,z,.28,.28)
}
block(0,-9.51,5.25,3.46)
block(0,-5.88,2.75,1.29)
block(7.88,-1.13,3.1,.25)
block(-7.88,-.05,1.48,1.54)
block(-2.68,2.32,1.02,1.02)
const ray=new T.Ray(),hit=new T.Vector3()
export function available(x,z,dx,dz){
  ray.origin.set(x,1,z);ray.direction.set(dx,0,dz).normalize()
  let free=Math.hypot(dx,dz)
  for(const box of obstacles)if(ray.intersectBox(box,hit))free=Math.min(free,hit.distanceTo(ray.origin))
  return Math.max(.035,free-.024)
}

// A camera boom that shortens immediately at a wall and eases back to its
// normal reach on open ground. Near a tight corner, crane up over the player.
export function followCamera(camera){
  let length=0,shoulder=0,lift=0,eye=0
  const reset=()=>{length=eye=shoulder=lift=0}
  function update(x,z,ground,yaw,pitch,dt,point){
    const portrait=camera.aspect<.84
    const library=Math.abs(x-7.88)<1.29&&z<2.6
    const hall=Math.abs(x)<5.28&&z<-.5
    const bridge=smoothstep(z,5.3,12.45)
    const reading=library&&z<1.37&&Math.cos(yaw)>.885
    const door=hall && Math.abs(x)<.55 && z>-2.59
    const zoom=point==='tablets'||point==='incense'||point==='subscribe'||point==='history'
    const room=1-smoothstep(z,-4.3,-.49)
    const defaultReach=(portrait?3.13:3.55)+bridge*.36
    const distance=reading?Math.max(.5,1.54-z):zoom?2.34:defaultReach-(defaultReach-2.35)*(hall?room:0)
    const bias=reading?(portrait?.217:.36):point==='hall'?.44:point==='history'?.146:zoom?.33:0
    shoulder=damp(shoulder,bias,5.5,dt)
    const c=Math.cos(yaw),s=Math.sin(yaw)
    const dx=-s*distance+c*shoulder,dz=c*distance+s*shoulder
    const range=available(x,z,dx,dz)
    const raw=Math.hypot(dx,dz)
    length=!length?range:Math.min(range,damp(length,range,4.85,dt))
    const crane=reading?0:1-smoothstep(length,.45,1.97)
    const h=reading?1.31:library?1.23:hall&&!door?1.52:1.69+bridge*(portrait?.09:.246)
    const pivotY=h-.38*crane
    const base=reading?-.36:point==='hall'?.006:library?-.147:zoom?-.244:hall?-.125:-.077+bridge*(portrait?.064:.137)
    const tilt=clamp(base+pitch,-1.09,.53)
    const rise=clamp(-Math.tan(tilt)*length,-.91,2.82)
    const desired=ground+Math.max(1.12,pivotY+rise)+crane*(library?.88:1.48)
    lift=eye?damp(lift,desired,15,dt):desired
    eye=eye?damp(eye,ground+pivotY,18,dt):ground+pivotY
    const behindX=x+dx*length/raw,behindZ=z+dz*length/raw
    // Library lintel is lower than the gate and lies across the doorway.
    const underEaves=behindX>6.05&&behindX<9.67&&behindZ<2.64
    const maxHeight=reading?2.254:underEaves?(behindZ>1.05?2.144:2.72):Infinity
    const minHeight=Math.abs(behindX)<5.54&&behindZ<.23?1.35:.89
    camera.position.set(behindX,clamp(lift,minHeight,maxHeight),behindZ)
    camera.rotation.order='YXZ'
    camera.lookAt(x+c*shoulder*length/raw,eye,z+s*shoulder*length/raw)
    camera.updateMatrixWorld()
  }
  return {reset,update}
}
