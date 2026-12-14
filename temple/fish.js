import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Original procedural mokugyo. The opening and its rounded lips are part of
// the shell geometry. No external models, textures, audio or UI are needed.
export function createFish(canvas, embedded) {
  const renderer = embedded?.renderer ?? new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
  if(!embedded)renderer.setClearColor(0, 0);
  const scene = embedded?.group ?? new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3, 3, 2, -2, .1, 30);
  const vec = (x,y,z) => new THREE.Vector3(x,y,z);
  const {sin, cos, PI, abs, sqrt, pow} = Math;
  const TAU = 2*PI;
  const group = (parent = scene) => { const g = new THREE.Group(); parent.add(g); return g; };
  const base = group(), drum = group(), stick = group(), shaft = group(stick);
  const physical = (color, roughness=.42, metalness=0) =>
    new THREE.MeshStandardMaterial({color,roughness,metalness});
  const gold = physical(0xf6b44d,.26,.45), bright = physical(0xffd38a,.29,.30);
  const cord = physical(0xce2622), silk = physical(0x8d0d1e), lacquer = physical(0xa02014,.26);
  const dark = physical(0x361208), cut = physical(0x6f2e0c,.49);
  const cavity = new THREE.MeshBasicMaterial({color:0x280d06});
  const grain = physical(0xb66930,.32), carved = physical(0xab5720,.33);
  const edge = physical(0xe79b48,.40), ivory = physical(0xffe7bb,.85);

  function mesh(parent, geo, mat, x=0, y=0, z=0) {
    const m = new THREE.Mesh(geo,mat);
    m.position.set(x,y,z); parent.add(m); return m;
  }
  function bead(parent, mat, p, r, h=r, d=r) {
    const m = mesh(parent,new THREE.SphereGeometry(1,24,16),mat,...p);
    m.scale.set(r,h,d);
    return m;
  }
  function line(parent, mat, pts, r, closed=false, segments=18) {
    const path = new THREE.CatmullRomCurve3(pts.map(p=>vec(...p)),closed);
    return mesh(parent,new THREE.TubeGeometry(path,segments,r,6,closed),mat);
  }
  function grid(parent, mat, nu, nv, point) {
    const pos=[], uv=[], idx=[];
    for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++) {
      const u=i/nu,v=j/nv;
      pos.push(...point(u,v)); uv.push(u,v);
      if(i<nu && j<nv) {
        const a=j*(nu+1)+i, b=a+nu+1;
        idx.push(a,b,a+1,a+1,b,b+1);
      }
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    g.setIndex(idx); g.computeVertexNormals();
    mat.side=THREE.DoubleSide;
    return mesh(parent,g,mat);
  }
  function painted(w,h,draw) {
    const paper=document.createElement('canvas');
    paper.width=w; paper.height=h; draw(paper.getContext('2d'));
    const tex=new THREE.CanvasTexture(paper);
    tex.colorSpace=THREE.SRGBColorSpace;
    tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    return tex;
  }

  // Saw-cut growth rings and fine, broken pores. Projecting the grain in
  // three dimensions keeps it continuous across both lips and the bridge.
  const occlusion = { value: .13 };
  const woodShader = shader => {
    shader.uniforms.occlusion = occlusion;
    shader.vertexShader='varying vec3 timber;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n timber=position;');
    shader.fragmentShader='uniform float occlusion; varying vec3 timber;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 p = timber;
      float bends = sin(3.7*p.x + 1.8*p.z) + 0.53*sin(p.x*7.0+4.0*p.z) + sin(3.1*p.z);
      float growth = length(vec2(p.y + 0.19*p.x + 0.046*bends + .57, p.z*.83 + .09*sin(p.x*4.))) * 34.;
      growth += .70*sin(growth*.41)+.118*sin(3.*growth+.4*p.x)+.24*sin(5.*p.z+7.*p.y+14.*p.x)+.053*sin(growth*6.+39.*p.z);
      float veins = .5+.5*sin(growth*3.5+.6*sin(3.*p.x+8.*p.z));
      float fw = fwidth(growth);
      float ring = .085*sin(growth)+.067*cos(growth*.61)-.215*pow(veins, 7.)*(1.-smoothstep(.22,.9,fw));
      ring += .045*sin(growth*7.0+sin(13.*p.x))*(1.-smoothstep(.1,.5,fw));
      diffuseColor.rgb *= 1.+ring;
      float mallet = 1.-smoothstep(.0,.45,length(p-vec3(-.113,2.55,-.087)));
      diffuseColor.rgb *= 1.-mallet*occlusion;
      diffuseColor.rgb *= mix(vec3(.53,.33,.28),vec3(1.),smoothstep(.48,1.43,p.y));
    `);
  };
  grain.onBeforeCompile=carved.onBeforeCompile=woodShader;

  // Silk brocade with alternating gores. The floral repeat is drawn here
  // once; the thread direction follows the bulging cross section.
  const brocade=physical(0xffffff,.49,.10);
  brocade.map = painted(1024,512,c=>{
    c.fillStyle='#bd1420'; c.fillRect(0,0,1024,512);
    for(let i=0;i<2;i++){
      c.save(); c.translate(i*512,0);
      const bg=c.createLinearGradient(0,0,512,0);
      for(const [k,v] of [[0,'#730918'],[.12,i?'#df261c':'#a81020'],[.55,i?'#ee3320':'#c11522'],[.93,i?'#c51220':'#961025'],[1,'#720b18']]) bg.addColorStop(k,v);
      c.fillStyle=bg; c.fillRect(0,0,512,512);
      c.strokeStyle='#ffa849'; c.lineWidth=5;
      c.strokeRect(8,-10,496,540);
      for(const [x,y,s] of [[256,271,1],[73,116,.48],[439,116,.48],[75,431,.48],[437,431,.48]]){
        c.save(); c.translate(x,y); c.scale(s,s);
        c.fillStyle=i?'#ffbd4c':'#e6933b'; c.strokeStyle=c.fillStyle; c.lineWidth=7;
        for(let n=0;n<8;n++){
          c.rotate(PI/4);
          c.beginPath(); c.moveTo(0,-42);
          c.bezierCurveTo(-66,-82,-3,-119,0,-149);
          c.bezierCurveTo(3,-119,66,-82,0,-42); c.fill();
          c.beginPath(); c.moveTo(57,-107);
          c.bezierCurveTo(17,-168,104,-204,126,-151);
          c.bezierCurveTo(135,-117,84,-120,100,-146); c.stroke();
          c.beginPath(); c.arc(21,-174,9,0,TAU); c.fill();
        }
        c.beginPath(); c.arc(0,0,28,0,TAU); c.fill(); c.restore();
      }
      c.restore();
    }
    for(let y=0;y<512;y+=4){c.fillStyle='#ffcc6930';c.fillRect(0,y,1024,1);}
  });
  brocade.map.wrapS = brocade.map.wrapT = THREE.RepeatWrapping;
  brocade.map.repeat.set(5,3); brocade.map.offset.y=.12;
  const pad = (u,v) => {
    const a=u*TAU-.5*PI, b=v*TAU-PI;
    const tuck=pow(.5+.5*cos(10*u*TAU),6);
    const r=1.17+(.616-.035*tuck)*cos(b);
    return [r*cos(a),.375+(.365-.025*tuck)*sin(b),r*sin(a)];
  };
  const fabric = grid(base,brocade,160,36,pad);
  const fabricPos=fabric.geometry.attributes.position, color=[];
  for(let i=0;i<fabricPos.count;i++){
    const x=fabricPos.getX(i), y=fabricPos.getY(i), z=fabricPos.getZ(i);
    const r=Math.hypot(x+.08,z-.05);
    const ao=THREE.MathUtils.smoothstep(r,.70,1.45)*.77+.23;
    const foot=THREE.MathUtils.smoothstep(y,0,.4)*.5+.5;
    color.push(ao*foot,ao*foot,ao*foot);
  }
  fabric.geometry.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
  brocade.vertexColors=true;
  const loop = (r,y) => Array.from({length:64},(_,i)=>[r*cos(i*TAU/64),y,r*sin(i*TAU/64)]);
  line(base,gold,loop(1.771,.348),.021,true,128);
  line(base,bright,loop(1.769,.387),.012,true,128);
  line(base,silk,loop(1.768,.315),.017,true,128);
  bead(base,physical(0x4f0810,.85),[0,.358,0],1.05,.311,1.05);
  // Tassel knots and hanging strands at the two corners of the cushion.
  for(const side of [-1,1]){
    const x=side*1.395,z=1.14;
    line(base,gold,[[x*.91,.45,z*.97],[x,.374,z],[x*1.043,.37,z+.05]],.034);
    bead(base,silk,[x,.34,z],.108);
    bead(base,gold,[x,.37,z+.012],.111,.055,.111);
    for(let i=0;i<15;i++){
      const q=i/14-.5;
      line(base,i%4===0?gold:cord,[[x+q*.13,.317,z],[x+q*.18+side*.063,.167,z+.08],
        [x+q*.28+side*.125,.06,z+.17],[x+q*.37+side*.19,.048,z+.25+.035*cos(i*2.7)]],.024,false,8);
    }
  }

  // Hollow drum with a broad slit tapering into a round hole on either side.
  const shellPoint=(a,b,r=1)=>[
    r*1.115*cos(b)*sin(a),1.52+r*1.008*sin(b),r*(-1.094*cos(b)*cos(a)+.10*(1-sin(b)))
  ];
  for(const sign of [-1,1]){
    function lip(u){
      const a=abs((u-.5)*TAU),d=Math.max(0,(a-1.425)/.19);
      const t=Math.min(1,a/1.61);
      const half=(.065+.032*t+.092*pow(t,5))*sqrt(Math.max(0,1-d*d));
      return .239-.262*t*t+sign*half;
    }
    grid(drum,grain,192,52,(u,v)=>shellPoint((u-.5)*TAU,lip(u)*(1-v)+sign*PI*.5*v));
    grid(drum,carved,192,5,(u,v)=>shellPoint((u-.5)*TAU,lip(u)-sign*.022*sin(v*1.57),1-.028*(1-cos(v*1.57))));
    grid(drum,cavity,192,3,(u,v)=>shellPoint((u-.5)*TAU,lip(u)-sign*(.022-.006*v),.972-.155*v));
  }
  bead(drum,physical(0x190906,1),[0,1.52,.10],.919,.87,.903);
  // Matched carved fish curve down from the shoulders and meet at a pearl.
  const pearl=[0,1.14,1.56];
  for(const side of [-1,1]){
    const mirror=pts=>pts.map(([x,y,z])=>[side*x,y,z]);
    const ridge=(mat,pts,r)=>line(drum,mat,mirror(pts),r);
    const oval=(mat,p,r,h,d)=>bead(drum,mat,mirror([p])[0],r,h,d);
    const center=new THREE.CatmullRomCurve3(mirror([
      [.38,2.332,.38],[.535,2.147,.635],[.673,1.893,.82],[.71,1.586,1.035],
      [.61,1.32,1.266],[.445,1.154,1.44],[.254,1.08,1.505],[.088,1.07,1.51]
    ]).map(p=>vec(...p)));
    const frames=center.computeFrenetFrames(48,false);
    const fin=(u,v,offset=0)=>{
      const i=Math.round(u*48), t=TAU*v;
      const r=.189+.044*cos(9*u)-.185*pow(1-u,12)+.049*u;
      return center.getPointAt(u)
        .addScaledVector(frames.normals[i],(r+offset)*cos(t))
        .addScaledVector(frames.binormals[i],(.79*r+offset)*sin(t)).toArray();
    };
    grid(drum,carved,48,24,fin);
    ridge(edge,[[.33,2.373,.365],[.525,2.261,.604],[.734,1.963,.919],[.814,1.65,1.157],[.73,1.396,1.366],[.53,1.249,1.52]],.034);
    ridge(cut,[[.33,2.357,.366],[.485,2.265,.602],[.673,1.975,.961],[.74,1.662,1.178],[.674,1.399,1.413],[.501,1.272,1.526]],.022);
    // Overlapping scallops hand-cut into a raised, tapered side panel.
    const scalePoint=(a,b,r)=>shellPoint(side*(PI-a),b,r);
    const panelPoint=(t,s,r)=>scalePoint(.78+.284*t+.33*s,.674-.303*t+.109*s,r);
    grid(drum,carved,40,10,(u,v)=>{
      const a=u*TAU, k=1-v;
      return panelPoint(k*cos(a),k*sin(a),1.032+.048*v);
    });
    for(const [r,mat] of [[1.032,edge],[1.015,cut]]){
      line(drum,mat,Array.from({length:40},(_,i)=>panelPoint(cos(i*TAU/40),sin(i*TAU/40),r)),.017,true,56);
    }
    for(let j=-3;j<=3;j++){
      for(let k=-2;k<=2;k++){
        const t=j*.213, s=(k+.5*(j%2))*.367;
        if(t*t+s*s>.60)continue;
        const points=(extra)=>Array.from({length:9},(_,i)=>{
          const a=i*PI/8, m=t+.137*sin(a), n=s+.184*cos(a);
          return panelPoint(m,n,1.036+.048*(1-Math.hypot(m,n))+extra);
        });
        line(drum,cut,points(0),.015,false,8);
        line(drum,edge,points(.011),.008,false,8);
      }
    }
    oval(carved,[.348,1.189,1.505],.275,.177,.171);
    oval(cut,[.383,1.293,1.61],.096,.069,.067);
    oval(gold,[.383,1.312,1.634],.076,.060,.050);
    oval(dark,[.375,1.334,1.66],.037,.031,.036);
    ridge(edge,[[.18,1.265,1.625],[.34,1.382,1.586],[.464,1.377,1.538],[.568,1.425,1.455]],.032);
    ridge(cut,[[.14,1.131,1.643],[.279,1.12,1.661],[.512,1.151,1.616],[.58,1.217,1.557]],.017);
    for(let i=0;i<3;i++){
      const t=i*.057;
      ridge(cut,[[.558+t,1.263+t,1.537-t],[.641+t,1.229+t,1.455-t],[.69+t,1.272+t,1.376-t]],.017);
    }
  }
  bead(drum,gold,pearl,.134);
  drum.rotation.y=1.182;
  drum.position.set(-.125,-.142,-.10);

  // The mallet pivots about the grip, keeping the head on a circular arc.
  function turn(points,mat){
    const g=new THREE.LatheGeometry(points.map(([y,x])=>new THREE.Vector2(x,y)),40);
    g.rotateZ(-PI/2); return mesh(shaft,g,mat);
  }
  turn([[-2.61,0],[-2.603,.103],[-2.58,.181],[-2.542,.231],[-2.476,.258],[-2.37,.271],
    [-2.285,.261],[-2.265,.24],[-2.255,.18],[-2.255,0]],ivory);
  turn([[-2.304,0],[-2.269,.201],[-2.223,.21],[-2.171,.176],[-2.135,.133],[-2.109,.097],
    [-2.056,.076],[-.59,.072],[-.55,.093],[-.51,.107],[.06,.107],[.107,.092],[.135,.061],[.143,0]],physical(0xaa471e,.29));
  turn([[-.511,.098],[-.497,.113],[-.455,.119],[-.08,.124],[.014,.114],[.04,.099]],lacquer);
  for(const [p,w,r] of [[-2.255,.027,.215],[-2.138,.028,.141],[-2.063,.038,.084],
    [-1.99,.016,.080],[-.559,.031,.109],[-.48,.018,.12],[-.415,.012,.124],[-.055,.038,.127],[.037,.028,.114]]){
    turn([[p-w*.5,r*.86],[p-w*.38,r],[p+w*.38,r],[p+w*.5,r*.86]],gold);
  }
  stick.rotation.y=.245;
  stick.position.set(2.052,2.965,-.597);

  function shade(parent,x,y,z,w,d,opacity){
    const map=painted(128,128,c=>{
      const gradient=c.createRadialGradient(64,64,0,64,64,64);
      for(const [pos,alpha] of [[0,1],[.5,.87],[.76,.42],[1,0]]) gradient.addColorStop(pos,'rgba(53,15,4,'+alpha+')');
      c.fillStyle=gradient; c.fillRect(0,0,128,128);
    });
    const m=mesh(parent,new THREE.PlaneGeometry(w,d),
      new THREE.MeshBasicMaterial({map,transparent:true,opacity,depthWrite:false}),x,y,z);
    m.rotation.x=-PI/2;
    return m;
  }
  shade(scene,0,.008,.068,4.48,4.28,.37);
  shade(scene,0,.015,.04,3.67,3.69,.52);

  if(!embedded){
    scene.add(new THREE.HemisphereLight(0xfff0da,0xffb992,1.35));
    function light(color,intensity,x,y,z) {
      const l=new THREE.DirectionalLight(color,intensity); l.position.set(x,y,z); scene.add(l);
    }
    light(0xfff1dd,2.03,-4,6,3);
    light(0xffda9a,1.78,1,3,-4);
    light(0xd1e5ff,.8,4,2,3);
  }

  // Batch small carvings, braid and filigree by material before the first draw.
  for(const parent of [base,drum,shaft]){
    const batches=new Map();
    for(const part of [...parent.children]){
      part.updateMatrix(); part.geometry.applyMatrix4(part.matrix);
      const m=part.material;
      if(!batches.has(m))batches.set(m,[]);
      batches.get(m).push(part.geometry); parent.remove(part);
    }
    for(const [mat,list] of batches){
      if(list.length===1)mesh(parent,list[0],mat);
      else {
        mesh(parent,mergeGeometries(list),mat);
        list.forEach(g=>g.dispose());
      }
    }
  }

  let frame=0, disposed=false, start=0, initial=0, impulse=0;
  const idle=-.05, contact=.136;
  shaft.rotation.z=idle;
  function render(){ if(!disposed && !embedded) renderer.render(scene,camera); }
  function resize(){
    if(disposed)return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w || !h)return;
    renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
    renderer.setSize(w,h,false);
    const aspect=w/h, half=Math.max(2.045,2.45/aspect);
    camera.left=-half*aspect; camera.right=half*aspect;
    camera.top=half; camera.bottom=-half;
    camera.position.set(.10,5.79,9);
    camera.lookAt(.10,1.39,0);
    camera.updateProjectionMatrix(); render();
  }
  const observer=embedded ? null : new ResizeObserver(resize);
  if(observer){observer.observe(canvas); resize();}
  function animate(now){
    const t=Math.max(0,now-start);
    if(t<65){
      shaft.rotation.z=initial+(contact-initial)*pow(t/65,1.45);
      impulse=0;
    } else {
      const f=(t-65)/250;
      shaft.rotation.z=f>=1?idle:idle+(contact-idle)*pow(1-f,2)*cos(4.1*f);
      impulse=f>=1?0:sin(22*f)*pow(1-f,3);
    }
    drum.rotation.z=impulse*.016;
    drum.position.y=-.142-.025*impulse;
    occlusion.value=.09+.48*Math.max(0,1-(contact-shaft.rotation.z)*5);
    render();
    frame=t<315?requestAnimationFrame(animate):0;
  }
  function knock(){
    if(disposed)return;
    if(frame)cancelAnimationFrame(frame);
    initial=shaft.rotation.z; start=performance.now();
    frame=requestAnimationFrame(animate);
  }
  function destroy(){
    if(disposed)return;
    disposed=true; observer?.disconnect(); cancelAnimationFrame(frame);
    const mats=new Set();
    scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();mats.add(o.material);}});
    mats.forEach(m=>{m.map?.dispose();m.dispose();});
    if(embedded)return;
    // This canvas can be reopened. CanvasTexture uploads set FLIP_Y, which
    // WebGL2 disallows for the next renderer’s placeholder 3D texture.
    const gl=renderer.getContext();
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    renderer.dispose();
  }
  return {knock,destroy};
}
