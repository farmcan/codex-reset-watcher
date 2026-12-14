import * as T from 'three'

// The bronze shell and lip belong to the courtyard. All dimensions here
// are in metres from the floor of its bowl.
export function makeIncense(scene) {
  const root = new T.Group()
  root.name = 'Incense burner'
  root.position.set(-2.68, .965, 2.32)
  scene.add(root)
  const {sin, cos, PI, max, min} = Math
  const tau = 2 * PI
  let seed = 9827
  const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 | 0) >>> 0) / 4294967296

  // A single irregular ash bed, with a few charred stalks and flecks of
  // burnt wood. Pre-bake the warm reflections from the rim into its edge.
  let positions = [], colors = [], indices = []
  const color = new T.Color()
  function point(x,y,z,paint,value=1) {
    positions.push(x,y,z)
    color.set(paint).multiplyScalar(value)
    colors.push(color.r,color.g,color.b)
  }
  function quad(a,b,c,d) { indices.push(a,b,c,b,d,c) }
  function batch(name) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(positions,3))
    g.setAttribute('color', new T.Float32BufferAttribute(colors,3))
    g.setIndex(indices)
    g.computeVertexNormals()
    const mesh = new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
    mesh.name = name
    mesh.receiveShadow = true
    root.add(mesh)
    positions=[]; colors=[]; indices=[]
    return mesh
  }
  const bed = (x,z) => .055 - .170*(x*x+z*z) + .004*sin(38*x)*cos(25*z)+.003*cos(24*x+25*z)
  const rays = 58
  for(let j=0;j<=19;j++) for(let i=0;i<rays;i++){
    const a = tau*i/rays, r = .507*j/19, x = r*sin(a), z = r*cos(a)
    point(x,bed(x,z)+(rand()-.5)*min(.005,r*.075),z,0xcfc0a9,(.74+.33*rand())*(1-.54*(j/19)**6))
    if(j){
      const k = j*rays+i, l = j*rays+(i+1)%rays
      quad(k-rays,k,l-rays,l)
    }
  }
  function stalk(x,z,lean,rows,n=10) {
    const first = positions.length/3
    for(let j=0;j<rows.length;j++){
      const [h,r,paint] = rows[j]
      for(let i=0;i<n;i++){
        const a = tau*i/n
        point(x+h*lean+r*sin(a),h,z+r*cos(a),paint)
        if(j) {
          const k=first+j*n+i, l=first+j*n+(i+1)%n
          quad(k-n,l-n,k,l)
        }
      }
    }
  }
  for(let i=0;i<113;i++){
    const a=rand()*tau, r=.107+.331*rand(), x=r*sin(a), z=r*cos(a)
    const h=bed(x,z)+.002, k=positions.length/3, length=.004+rand()**2*.021
    point(x,h,z,0x766655)
    point(x+.004,h+.002,z+.004,0x554a45)
    point(x+length*sin(a),h+.004,z-length*cos(a),0x9d948a)
    indices.push(k,k+1,k+2)
    if(i<16){
      const top=h+.014+rand()*.035
      stalk(x,z,.34*(rand()-.5),[[h-.016,.004,0x842c20],[top-.007,.004,0xc14328],
        [top,.004,0x433733],[top+.001,0,0x6d6255]],6)
    }
  }
  batch('Ash bed')
  const tips=[]
  for(let i=-1;i<=1;i++) {
    const x=.085*i, z=i===0?-.033:.024, lean=.071*i
    const h=[.419,.438,.414][i+1]
    stalk(x,z,lean,[
      [-.074,.006,0x621711],[.088,.006,0xca2314],[.089,.008,0x912017],
      [.178,.008,0xd43314],[.18,.009,0xffb635],[.195,.009,0xffdb7f],
      [.196,.009,0xaf4023],[.209,.009,0x9b3116],[.211,.009,0xffc35c],
      [.215,.009,0xffde97],[.216,.009,0xb67439],[h-.04,.009,0xad5d25],
      [h-.024,.009,0x3b2419],[h-.017,.009,0x7d4930],[h-.013,.009,0x926346],
      [h-.011,.009,0x7c6f68],[h,.008,0xc4b5a2],[h+.002,0,0xe6d3bc]
    ])
    tips.push([x+h*lean,h,z])
  }
  const sticks=batch('Three sticks')
  sticks.visible=false

  // Six soft, camera-facing ribbons. A wide wisp and its narrow core
  // follow slightly different paths as eddies move up each plume.
  // Embers use the same pass, with only the age uniform changing per frame.
  const age = {value:0}
  const vertices=[], streams=[], faces=[]
  function strip(origin,kind,phase,steps) {
    const start=vertices.length/3
    for(let j=0;j<=steps;j++){
      for(const side of [-1,1]){
        vertices.push(...origin)
        streams.push(side,j/steps,kind,phase)
      }
      const k=start+2*j
      if(j<steps)faces.push(k,k+1,k+2,k+1,k+3,k+2)
    }
  }
  tips.forEach((p,i)=>{
    strip(p,0,i*2.19,40)
    strip(p,1,i*2.19,40)
    strip(p,2,i*2.19,1)
  })
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('stream',new T.Float32BufferAttribute(streams,4))
  geometry.setIndex(faces)
  geometry.boundingSphere=new T.Sphere(new T.Vector3(0,.81,0),1.02)
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{age},
    vertexShader:`
      uniform float age;
      attribute vec4 stream;
      varying vec4 flow;
      varying float alpha;
      void main(){
        float u=stream.x, h=stream.y, kind=stream.z, phase=stream.w;
        flow=stream;
        vec3 origin=position;
        origin.y -= 0.075*smoothstep(0.,29.,age);
        vec4 p=modelViewMatrix*vec4(origin,1.);
        if(kind>1.5){
          float pulse = .86+.07*sin(12.*age+phase)+.07*cos(17.*age+phase);
          float flare = 1.-smoothstep(.2,1.26,age);
          p.xy += vec2(u,2.*h-1.)*(.069+.038*flare)*pulse;
          p.y -= .015;
          p.z += .012;
          alpha = pulse*(1.-smoothstep(27.,29.,age));
        } else {
          float t=age-3.1*h;
          float sway=sin(2.25*t+phase+.88*kind)+.58*cos(4.7*t+phase);
          float eddy=sin(16.*h+phase+kind*1.6-4.*age);
          vec3 drift=vec3(
            .185*h*h + (.081*h+.009)*sway + .072*h*sin(3.*t+.8) + .035*h*eddy,
            .94*h,
            .115*h*cos(2.64*t+phase)+.057*h*eddy
          );
          drift.x*=smoothstep(0.,.12,h);
          p.xyz += mat3(modelViewMatrix)*drift;
          float width=(.009+.103*h+.105*h*h)*(.94+.22*eddy);
          p.x+=u*width*(1.-.52*kind);
          alpha=(.34-.09*kind)*smoothstep(0.,.028,h)*(1.-smoothstep(.06,1.,h));
          alpha*=smoothstep(-.72,.05,t)*(1.-smoothstep(25.,27.,t));
          alpha*=.85+.15*cos(35.*h-7.*age+phase);
        }
        gl_Position=projectionMatrix*p;
      }
    `,
    fragmentShader:`
      varying vec4 flow;
      varying float alpha;
      void main(){
        if(flow.z>1.5){
          float r=length(vec2(flow.x,2.*flow.y-1.));
          vec3 color=mix(vec3(1.,.082,.003),vec3(1.,.84,.31),1.-smoothstep(.04,.24,r));
          float opacity=.87*exp(-88.*r*r)+.52*exp(-5.*r*r);
          gl_FragColor=vec4(color,alpha*min(1.,opacity));
        }else{
          float softness=1.-flow.x*flow.x;
          gl_FragColor=vec4(.96,.966,1.,alpha*softness*softness);
        }
        #include <colorspace_fragment>
      }
    `
  })
  material.forceSinglePass=true
  const smoke=new T.Mesh(geometry,material)
  smoke.visible=false
  smoke.name='Embers and incense smoke'
  root.add(smoke)

  function update(dt) {
    if(!smoke.visible)return
    const t=age.value=min(30.2,age.value+max(0,dt))
    const drop=1-min(1,t/.38)
    const progress=min(1,t/29)
    sticks.position.y=.109*drop**3
    sticks.scale.y=1-.075*progress**2*(3-2*progress)/.424
    smoke.position.y=sticks.position.y
    if(t>=30.2)smoke.visible=false
  }
  function light() {
    age.value=0
    sticks.visible=smoke.visible=true
    update(0)
  }
  return {light,update}
}
