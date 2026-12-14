import * as THREE from 'three'

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const turn = Math.PI * 2
const dir = a => V(Math.cos(a), 0, Math.sin(a))
const materials = new Map()

function randomStream(seed) {
  let state = seed | 0
  return (a = 0, b = 1) => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return a + (b - a) * (state / 4294967296)
  }
}

// Four different painted sprays share an atlas. The silhouettes remain open
// between fine stems, including in the alpha-tested directional shadow.
function canopyMaterial(kind) {
  if (materials.has(kind)) return materials.get(kind)
  const pine = kind === 'pine', maple = kind === 'red'
  const random = randomStream(pine ? 102 : maple ? 201 : 309)
  const palette = pine
    ? ['#274f41', '#366647', '#467454', '#538455', '#709b5e', '#8ca963']
    : maple
      ? ['#ce2a12', '#ee3113', '#fc4915', '#ff611a', '#ff8624', '#ffa840']
      : ['#e68e09', '#f7ae08', '#ffc412', '#ffda29', '#ffe950', '#fff394']
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')
  const stroke = (x, y, u, v, color, width) => {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(u, v)
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke()
  }
  function leaf(x, y, length, angle, shade) {
    ctx.save()
    ctx.translate(x, y); ctx.rotate(angle)
    const tone = Math.max(0, Math.min(5, Math.floor(shade)))
    if (pine) {
      // Individual pointed needles in spreading tufts.
      for (let j = -9; j <= 9; j++) {
        const a = j * .132 + random(-.1, .1)
        const r = length * random(.6, 1.15)
        ctx.fillStyle = palette[Math.max(0, Math.min(5, tone + Math.floor(random(-1, 2))))]
        ctx.beginPath(); ctx.moveTo(-3, 2); ctx.lineTo(r * Math.sin(a), -r * Math.cos(a))
        ctx.lineTo(3, 2); ctx.closePath(); ctx.fill()
      }
    } else {
      ctx.scale(length, length)
      ctx.fillStyle = palette[tone]
      ctx.beginPath(); ctx.moveTo(0, 0)
      for (const side of [-1, 1]) {
        ctx.save(); ctx.scale(side, 1)
        if (maple) {
          ctx.lineTo(.56, .09); ctx.lineTo(.27, -.13)
          ctx.lineTo(.86, -.38); ctx.lineTo(.33, -.34)
          ctx.lineTo(.61, -.86); ctx.lineTo(.14, -.52); ctx.lineTo(0, -1.14)
        } else {
          ctx.bezierCurveTo(.06, -.23, .49, -.28, .76, -.69)
          ctx.quadraticCurveTo(.67, -.87, .49, -.84)
          ctx.quadraticCurveTo(.42, -.98, .27, -.93)
          ctx.quadraticCurveTo(.15, -1.05, .05, -.99); ctx.lineTo(0, -.75)
        }
        ctx.lineTo(0, 0); ctx.restore()
      }
      ctx.fill()
      stroke(0, 0, .1, -.72, 'rgba(255,239,174,.38)', .046)
    }
    ctx.restore()
  }
  for (let tile = 0; tile < 4; tile++) {
    ctx.save()
    ctx.translate((tile % 2) * 256 + 128, (tile >> 1) * 256 + 213)
    ctx.beginPath(); ctx.rect(-123, -208, 246, 246); ctx.clip()
    ctx.scale(.93, .93)
    for (let i = -3; i <= 3; i++) {
      const a = i * .455 + random(-.14, .14)
      const reach = (175 - Math.abs(i) * 26) * random(.86, 1.01)
      const x = Math.sin(a) * reach, y = -Math.cos(a) * reach
      stroke(0, 12, x, y, pine ? '#4b5236' : '#995324', 2.9)
      for (let n = 0; n < 7; n++) {
        const t = n / 8 + .2
        const angle = a + (n === 6 ? 0 : (n % 2 ? 1 : -1) * random(.48, 1.46))
        const u = x * t + Math.sin(angle) * 9, v = y * t - Math.cos(angle) * 9
        stroke(x * t, y * t, u, v, pine ? '#555638' : '#b57527', 2.1)
        leaf(u, v, random(19, 32), angle, t * 3 + random(-1.1, 2.8))
      }
    }
    ctx.restore()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  const material = new THREE.MeshLambertMaterial({
    map: texture, vertexColors: true, side: THREE.DoubleSide, alphaTest: .32,
    emissive: pine ? 0x0b1912 : maple ? 0x591303 : 0x664000,
  })
  materials.set(kind, material)
  return material
}

function trunkMaterial() {
  if (materials.has('bark')) return materials.get('bark')
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  const random = randomStream(41)
  ctx.fillStyle = '#f7ebdc'
  ctx.fillRect(0, 0, 128, 512)
  ctx.lineCap = 'round'
  for (let i = 0; i < 340; i++) {
    const x = random(0, 128), y = random(-60, 512), length = random(8, 78)
    const offset = random(-4, 4)
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(68,39,23,.31)' : 'rgba(255,250,222,.41)'
    ctx.lineWidth = random(.6, 3.6)
    ctx.beginPath(); ctx.moveTo(x, y)
    ctx.bezierCurveTo(x + offset, y + length * .24, x - offset, y + length * .7, x, y + length)
    ctx.stroke()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const material = new THREE.MeshLambertMaterial({ map: texture, vertexColors: true })
  materials.set('bark', material)
  return material
}

export function makeTree(kind = 'gold', seed = 1) {
  const pine = kind === 'pine', maple = kind === 'red'
  const random = randomStream(Math.imul(seed, 0x7f4a7c15))
  const group = new THREE.Group()
  group.name = 'Temple tree · ' + kind
  const wood = { position: [], color: [], index: [], uv: [] }
  const leaf = { position: [], color: [], index: [], uv: [] }
  const barkTone = new THREE.Color(pine ? 0x945a3c : maple ? 0x844d39 : 0x98664c)

  // Transport an irregular ring along each branch. Fixed grooves continue
  // through the bends instead of starting over at every segment.
  function limb(points, radii, sides) {
    let axis = V(1, 0, 0)
    const grooves = Array.from({ length: sides }, () => random(.7, 1.22))
    points.forEach((p, i) => {
      const tangent = points[Math.min(i + 1, points.length - 1)].clone()
        .sub(points[Math.max(0, i - 1)]).normalize()
      if (Math.abs(tangent.dot(axis)) > .99) axis = V(0, 0, 1)
      axis.addScaledVector(tangent, -axis.dot(tangent)).normalize()
      const other = V().crossVectors(tangent, axis)
      const start = wood.position.length / 3
      for (let k = 0; k < sides; k++) {
        const a = turn * k / sides, r = radii[i] * (.8 + .2 * grooves[k])
        const point = p.clone().addScaledVector(axis, Math.cos(a) * r)
          .addScaledVector(other, Math.sin(a) * r)
        wood.position.push(point.x, Math.max(0, point.y), point.z)
        wood.uv.push(.5 + .49 * Math.cos(a), i / (points.length - 1))
        const col = barkTone.clone().multiplyScalar(grooves[k] * random(.88, 1.11))
        wood.color.push(col.r, col.g, col.b)
        if (i) {
          const j = start + k, next = start + (k + 1) % sides
          wood.index.push(j - sides, next - sides, j, next - sides, next, j)
        }
      }
    })
  }

  // Multiple overlapping, tilted leaf sprays give a crown depth from any view.
  function canopy(center, radius, height, density) {
    const accent = random(.84, 1.22)
    for (let i = 0; i < density; i++) {
      const a = random(0, turn), level = random(-.94, 1)
      const reach = Math.sqrt(random() * (1 - level * level))
      const point = center.clone().addScaledVector(dir(a), radius * reach)
      point.y += height * (level - reach * reach * .35)
      const angle = a + Math.PI / 2 + random(-.96, .96)
      const tilt = pine ? random(.18, 1.09) : random(.23, 1.66)
      const size = radius * random(.39, .69)
      const right = dir(angle).multiplyScalar(size)
      const up = dir(angle - Math.PI / 2).multiplyScalar(Math.cos(tilt))
      up.y = Math.sin(tilt)
      up.multiplyScalar(size * (pine ? .69 : 1.03))
      const brightness = accent * random(.9, 1.15) * (1.12 + .35 * level + .13 * (point.y - 2.75))
      const tile = Math.floor(random(0, 4))
      const j = leaf.position.length / 3
      for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const corner = point.clone().addScaledVector(right, x).addScaledVector(up, y)
        leaf.position.push(corner.x, corner.y, corner.z)
        const light = brightness * (1 + y * .11)
        leaf.color.push(light, light, light)
        leaf.uv.push((tile % 2 + .5 + x * .495) / 2, (1 - (tile >> 1) + .5 + y * .495) / 2)
      }
      leaf.index.push(j, j + 1, j + 2, j, j + 2, j + 3)
    }
  }

  const heading = random(0, turn)
  const bend = dir(heading)
  function stem(t) {
    const sway = pine ? .42 * Math.sin(t * 9 - .7) + .27 + t * .24
      : maple ? .45 * t + .17 * Math.sin(t * 7) : .16 * Math.sin(t * 6) + .14 * t
    return V(0, 4.55 * t, 0).addScaledVector(bend, sway)
      .addScaledVector(dir(heading + Math.PI / 2), Math.sin(t * 11) * (pine ? .18 : .085))
  }
  const knots = [0, .032, .11, .19, .26, .34, .43, .5, .58, .67, .76, .87, 1]
  limb(knots.map(stem), [.29, .215, .16, .157, .142, .13, .122, .108, .094, .078, .06, .044, .012]
    .map(r => r * (pine ? 1.23 : 1)), 11)
  for (let i = 0; i < 6; i++) {
    const out = dir(i * 2.4 + heading)
    limb([stem(.068), V(0, .096).addScaledVector(out, .19),
      V(0, .025).addScaledVector(out, random(.26, .38)), out.multiplyScalar(random(.44, .64))],
    [.091, .115, .06, .004], 6)
  }

  const count = pine ? 9 : 14
  for (let i = 0; i < count; i++) {
    const t = i / count
    const start = stem((maple ? .19 : .25) + t * .63)
    const angle = heading + i * 2.4 + random(-.36, .36)
    const out = dir(angle), side = dir(angle + Math.PI / 2)
    const span = 1.62 * (1 - Math.pow(t, maple ? 2.7 : 1.7) * .86) * random(.78, 1.03)
    const targetY = (pine ? 1.77 : 2.51) + t * (pine ? 2.82 : 1.94) + random(-.24, .24)
    const tip = start.clone().addScaledVector(out, span)
    tip.y = targetY
    const kink = random(-.21, .21)
    const path = [start]
    for (const fraction of [.21, .45, .68, .85]) {
      const p = start.clone().lerp(tip, fraction)
      p.y += (pine ? -.18 : maple ? -.14 : .11) * Math.sin(fraction * Math.PI) + random(-.07, .07)
      path.push(p.addScaledVector(side, kink * Math.sin(fraction * Math.PI) + random(-.08, .08)))
    }
    path.push(tip)
    const scale = (1.08 - .64 * t) * (pine ? 1.34 : 1)
    limb(path, [.102, .078, .058, .044, .025, .009].map(r => r * scale), 7)
    const cloud = random(.52, .72) * (1 - .22 * t)
    canopy(tip, cloud, pine ? .17 : maple ? .34 : .49, pine ? 50 : 43)
    for (const sign of [-1, 1]) {
      const base = path[sign < 0 ? 2 : 3]
      const direction = dir(angle + sign * random(.58, 1.26))
      const end = base.clone().addScaledVector(direction, random(.38, .63))
      end.y += pine ? random(.17, .42) : random(.47, .74)
      const elbow = base.clone().lerp(end, .49).addScaledVector(out, -.08)
      elbow.y -= pine ? .11 : .04
      limb([base, elbow, end.clone().lerp(elbow, .38).addScaledVector(side, sign * .06), end],
        [.045 * scale, .03 * scale, .021 * scale, .006], 5)
      canopy(end, cloud * .88, pine ? .14 : maple ? .28 : .37, pine ? 41 : 33)
    }
  }
  canopy(stem(1), .62, pine ? .19 : .45, 54)

  for (const data of [wood, leaf]) {
    const geometry = new THREE.BufferGeometry()
    for (const name of ['position', 'color', 'uv']) {
      if (data[name]) geometry.setAttribute(name, new THREE.Float32BufferAttribute(data[name], name === 'uv' ? 2 : 3))
    }
    geometry.setIndex(data.index)
    geometry.computeVertexNormals()
    const mesh = new THREE.Mesh(geometry, data === wood ? trunkMaterial() : canopyMaterial(kind))
    mesh.receiveShadow = mesh.castShadow = true
    group.add(mesh)
  }
  const size = new THREE.Box3().setFromObject(group).getSize(V())
  const width = 4.18 / Math.max(size.x, size.z)
  for (const mesh of group.children) mesh.geometry.scale(width, 5 / size.y, width)
  return group
}
