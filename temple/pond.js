import * as T from 'three'

function painting(w, h, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  paint(canvas.getContext('2d'))
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}

// A cheap reflected elevation of the actual courtyard. The viewing ray samples
// this once through a moving field of wave slopes, with no second scene render.
function skyline() {
  return painting(1024, 384, ctx => {
    ctx.setTransform(32, 0, 0, -32, 512, 384)
    const rect = (x, y, w, h, color) => {
      ctx.fillStyle = color
      ctx.fillRect(x - w / 2, y, w, h)
    }
    rect(0, 0, 32, 12, '#daeaf8')
    const roof = (x, y, r, h) => {
      ctx.beginPath()
      ctx.moveTo(x - r, y + .43)
      ctx.quadraticCurveTo(x, y - .49, x + r, y + .43)
      ctx.quadraticCurveTo(x + r * .78, y + .35, x + r * .42, y + h)
      ctx.lineTo(x - r * .42, y + h)
      ctx.quadraticCurveTo(x - r * .78, y + .35, x - r, y + .43)
      ctx.fillStyle = '#dceeff'; ctx.fill()
      ctx.strokeStyle = '#b58237'; ctx.lineWidth = .08; ctx.stroke()
    }
    let seed = 391
    const rand = () => ((seed = seed * 16807 % 2147483647) / 2147483647)
    for (const side of [-1, 1]) {
      for (const x of [5.1, 11.2]) {
        for (let i = 0; i < 100; i++) {
          const a = rand() * 6.28, r = rand()
          const y = 4.3 + Math.sin(a) * r * 3.6
          const c = (side < 0) === (x < 10) ? ['#425768', '#9ab7cd'] : ['#c5dbe8', '#5e727d']
          rect(x * side + Math.cos(a) * r * 2.3, y, .65 + rand(), .93, c[i % 2])
        }
      }
    }
    for (const x of [-7.88, 0, 7.88]) {
      const r = x ? 2.67 : 5.25, y = x ? 3.69 : 4.31
      rect(x, .51, r * 1.48, y + 1, '#973413')
      for (let i = -2; i <= 2; i++) {
        const u = x + i * r * .295
        rect(u, 1, r * .18, y - 1, '#56231d')
        rect(u, y - 1.8, r * .13, 1.18, '#e09a4b')
        rect(u + r * .147, .7, .17, y, '#d43913')
      }
      roof(x, y, r, x ? 1.43 : 1.79)
      roof(x, y + (x ? 1.4 : 1.83), r * .8, x ? 1.2 : 1.89)
    }
    rect(0, 0, 23, .62, '#564d3e')
    rect(0, 1, 22, .12, '#dfbe87')
    for (let i = -11; i <= 11; i++) rect(i, .59, .13, .63, '#d6ad76')
  })
}

// Tileable noise, built once. Two offset samples keep the wave crests moving
// independently even on mobile GPUs, without a per-fragment noise function.
function slopes() {
  let seed = 31902
  const rand = () => ((seed = seed * 16807 % 2147483647) / 2147483647)
  const pixels = new Uint8Array(256 * 256 * 4)
  const smooth = x => x * x * (3 - 2 * x)
  for (let channel = 0; channel < 3; channel++) {
    const field = new Float32Array(256 * 256)
    for (const [n, strength] of [[8, .48], [16, .3], [32, .15], [64, .07]]) {
      const grid = Float32Array.from({ length: n * n }, rand)
      for (let i = 0; i < field.length; i++) {
        const x = (i % 256) * n / 256, y = (i >> 8) * n / 256
        const a = Math.floor(x), b = Math.floor(y), p = (a + 1) % n, q = (b + 1) % n
        const u = smooth(x - a), v = smooth(y - b)
        field[i] += strength * ((grid[b*n+a]*(1-u) + grid[b*n+p]*u)*(1-v) +
          (grid[q*n+a]*(1-u) + grid[q*n+p]*u)*v)
      }
    }
    for (let i = 0; i < field.length; i++) {
      pixels[i * 4 + channel] = Math.round(255 * field[i])
      pixels[i * 4 + 3] = 255
    }
  }
  const tex = new T.DataTexture(pixels, 256, 256)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.magFilter = T.LinearFilter
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.generateMipmaps = true
  tex.needsUpdate = true
  return tex
}

// Three hand-drawn varieties of koi, seen through the water from above. The
// spine and forked tail bend at different rates as each fish changes course.
function koiAtlas() {
  return painting(256, 384, ctx => {
    function oval(x, y, rx, ry, fill) {
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
      ctx.fillStyle = fill; ctx.fill()
    }
    for (let i = 0; i < 3; i++) {
      ctx.save()
      ctx.translate(0, 64 + 128 * i)
      for (const side of [-1, 1]) {
        ctx.save(); ctx.scale(1, side)
        for (const path of [
          'M65 0 Q41 29 8 37 Q30 8 23 -2 Z',
          'M173 18 Q159 53 125 46 Q119 27 143 15 Z',
          'M116 11 Q103 32 89 25 L93 8 Z',
        ]) {
          ctx.fillStyle = i === 2 ? '#ffaf6b' : '#fff1ce'
          ctx.fill(new Path2D(path))
        }
        ctx.restore()
      }
      const body = new Path2D('M42 0 C104 -15 132 -37 199 -27 C250 -19 252 17 199 27 C132 37 104 15 42 0Z')
      const gradient = ctx.createLinearGradient(0, -28, 0, 28)
      gradient.addColorStop(0, '#dbaa78'); gradient.addColorStop(.46, '#fffdf0')
      gradient.addColorStop(.8, '#fff1d4'); gradient.addColorStop(1, '#b49875')
      ctx.fillStyle = gradient; ctx.fill(body)
      ctx.save(); ctx.clip(body)
      const red = i === 2 ? '#ff7413' : '#fa3911'
      oval(205, -2, 22, 23, red)
      oval(177, i === 1 ? -18 : 21, 21, 19, red)
      oval(139, i === 2 ? 5 : -8, i === 2 ? 32 : 20, 29, red)
      oval(91, 6, 19, 18, i === 1 ? '#3b3840' : red)
      if (i === 1) oval(157, 5, 12, 10, '#443631')
      oval(146, -2, 48, 4, '#fff8d944')
      ctx.restore()
      for (const side of [-1, 1]) oval(215, side * 16, 4, 4, '#452b19')
      ctx.restore()
    }
  })
}

const pondShader = `
uniform float pondTime;
uniform sampler2D ripples, templeImage, koiImage;
uniform vec4 school[6];
varying vec3 pondPoint;

vec3 paintPond(vec3 light) {
  vec2 p = pondPoint.xz;
  float t = pondTime;
  vec2 uv = p / vec2(6.2, 2.5);
  vec3 slow = texture2D(ripples, uv * .56 + vec2(.012, -.035) * t).rgb - .5;
  vec3 fast = texture2D(ripples, uv * 1.42 + slow.xy * .105 + vec2(-.043, .052) * t).rgb - .5;
  vec2 fine = texture2D(ripples, uv * vec2(1.36,3.65) + fast.xy * .14 + vec2(.022, .084)*t).rg - .5;
  vec3 wave = slow * .76 + fast * .57;
  float lightLevel = clamp(light.r, .36, 1.25);
  float nearBank = 1. - smoothstep(4.3, 7.3, p.y + wave.x * .45);
  float nearBridge = (1. - smoothstep(1.42, 2.2, abs(p.x))) * (1. - smoothstep(11.86, 12.68, p.y));
  vec3 water = mix(vec3(.038,.124,.194), vec3(.165,.316,.365),
                   .63 + slow.b * 1.35 + wave.g * .25);
  water *= 1. - nearBank * .39 - nearBridge * .46;
  vec3 eyeRay = (pondPoint - cameraPosition) / max(cameraPosition.z - pondPoint.z, .01);
  vec2 reflected = vec2(p.x, 0.) + (p.y + .46) *
                   (vec2(eyeRay.x, -eyeRay.y) + wave.xy * vec2(.19, .52));
  vec3 image = texture2D(templeImage, vec2(.5 + reflected.x / 32., reflected.y / 12.)).rgb;
  float farSky = smoothstep(7.8, 11., reflected.y);
  float glaze = .23 - .15 * farSky;
  water = mix(water, image, glaze);
  water += vec3(.026,.036,.029) * smoothstep(.065,.27, fast.r + wave.b*.53);
  float offset = eyeRay.x - .117 + wave.g * .14;
  float path = exp(-25. * offset * offset);
  water += vec3(.094,.134,.145) * path * (.58 + slow.g);
  water *= lightLevel * (1. - .46 * smoothstep(12., 28., p.y));

  if (p.y > 5. && p.y < 17. && abs(p.x) < 8.2) {
    for (int i = 0; i < 6; i++) {
      vec2 delta = p - school[i].xy;
      if (max(abs(delta.x), abs(delta.y)) > 1.02) continue;
      vec2 f = school[i].zw;
      if (i == 0 || i == 3 || i == 5) {
        float phase = fract(.285*t + .33*float(i) + .37);
        float ring = length(delta - f*.48) + fast.x * .05 - (.12 + phase*.71);
        float edge = min(abs(ring),abs(ring+.125));
        water += vec3(.26,.27,.17) * (1. - smoothstep(.002,.039,edge)) *
                 smoothstep(.05,.22,phase) * (1. - smoothstep(.45,1.,phase));
      }
      delta += fast.xy * .048;
      vec2 fish = vec2(dot(delta, f), dot(delta, vec2(-f.y, f.x)));
      float tail = max(0., .45 - fish.x);
      fish.y += sin(4.7*t + float(i)*1.67 + fish.x*6.) * .135 * tail * tail;
      vec2 q = vec2(.5 + fish.x, .5 + 2.*fish.y);
      if (min(q.x,q.y) <= 0. || max(q.x,q.y) >= 1.) continue;
      q.y = (q.y + mod(float(i), 3.)) / 3.;
      vec4 scale = texture2D(koiImage, q);
      water = mix(water, scale.rgb * (.92 + fast.g*.28) + vec3(.02,.024,.025),
                  scale.a * (.89 + .1*wave.r));
    }
  }
  float crest = fine.r + fine.g*.34 + wave.g*.27;
  float glint = smoothstep(.156, .277, crest + path * .062);
  water += vec3(1.,.83,.52) * (.35 + path * .99) * glint * lightLevel;
  return water;
}
`

export function createPond(scene) {
  const school = Array.from({ length: 6 }, () => new T.Vector4())
  const uniforms = {
    templeImage: { value: skyline() }, ripples: { value: slopes() }, koiImage: { value: koiAtlas() },
    school: { value: school }, pondTime: { value: 0 },
  }
  const surface = new T.MeshLambertMaterial()
  surface.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = 'varying vec3 pondPoint;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\npondPoint = (modelMatrix * vec4(position,1.)).xyz;')
    shader.fragmentShader = pondShader + shader.fragmentShader.replace(
      '#include <opaque_fragment>', 'outgoingLight = paintPond(outgoingLight);\n#include <opaque_fragment>')
  }
  const water = new T.Mesh(new T.PlaneGeometry(68, 42), surface)
  water.name = 'Lotus pond'
  water.rotation.x = -Math.PI / 2
  water.position.set(0, -.565, 9)
  water.receiveShadow = true
  scene.add(water)
  // center, radii, phase, angular speed, nose-to-tail length in scene units
  const paths = [
    [-4.3, 7.89, 1.78, .47, .96, .248, 1.69],
    [-5.37, 7.29, 1.69, .67, 3.93, -.21, 1.33],
    [-4.74, 10.97, 1.73, .61, 2.25, .268, 1.36],
    [4.34, 6.71, 1.63, .57, 1.76, .283, 1.52],
    [4.93, 8.78, 1.93, .74, 5.09, .239, 1.72],
    [3.95, 12.85, 2.13, .88, 2.12, -.194, 1.62],
  ]
  function update(t) {
    uniforms.pondTime.value = t
    paths.forEach(([x,z,a,b,phase,speed,size], i) => {
      const angle = phase + t * speed, c = Math.cos(angle), s = Math.sin(angle)
      const scale = Math.sign(speed) / (Math.hypot(a*s, b*c) * size)
      school[i].set(x + a*c, z + b*s, -a*s*scale, b*c*scale)
    })
  }
  update(0)
  return update
}
