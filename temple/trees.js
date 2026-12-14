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

// The outlines of the small branches and needles use alpha-tested sprays.
// Each tree also carries solid snow on the boughs and on the tips.
function canopyMaterial(kind) {
  if (materials.has(kind)) return materials.get(kind)
  const pine = kind === 'pine', blossom = kind === 'red'
  const random = randomStream(pine ? 102 : blossom ? 201 : 309)
  const palette = ['#204641', '#2d5248', '#306456', '#3e705e', '#4d7f6a', '#619276']
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')
  const stroke = (x, y, u, v, color, width) => {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(u, v)
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke()
  }
  const dot = (x, y, r, col) => {
    ctx.beginPath(); ctx.arc(x, y, r, 0, turn); ctx.fillStyle = col; ctx.fill()
  }
  function needles(x, y, angle, shade) {
    const length = random(22, 36)
    for (let j = -9; j <= 9; j++) {
      const a = angle + j * .132 + random(-.1, .1)
      const r = length * random(.6, 1.15)
      ctx.fillStyle = palette[Math.max(0, Math.min(5, Math.floor(shade + random(-1, 2))))]
      ctx.beginPath()
      ctx.moveTo(x - 4 * Math.cos(a), y - 4 * Math.sin(a))
      ctx.lineTo(x + r * Math.sin(a), y - r * Math.cos(a))
      ctx.lineTo(x + 4 * Math.cos(a), y + 4 * Math.sin(a))
      ctx.closePath(); ctx.fill()
    }
  }
  function flower(x, y, r) {
    const a = random(0, turn)
    const tint = random() < .5 ? '#ff5b62' : '#ce1531'
    for (let j = 0; j < 5; j++) {
      const t = a + turn * j / 5
      const u = x + r * .57 * Math.cos(t), v = y + r * .57 * Math.sin(t)
      dot(u, v, r * .525, tint)
      dot(u, v + 2, r * .34, '#db1634')
    }
    dot(x, y, r * .32, '#8f1625')
    for (let j = 0; j < 5; j++) dot(x + r * .25 * Math.cos(j * 5), y + r * .25 * Math.sin(j * 5), r * .095, '#ffdc78')
  }
  ctx.lineCap = 'round'
  for (let tile = 0; tile < 4; tile++) {
    ctx.save()
    ctx.translate((tile % 2) * 256 + 128, (tile >> 1) * 256 + 213)
    ctx.beginPath(); ctx.rect(-123, -208, 246, 246); ctx.clip()
    if (pine) {
      ctx.scale(.93, .93)
      for (let i = -3; i <= 3; i++) {
        const a = i * .455 + random(-.14, .14)
        const reach = (175 - Math.abs(i) * 26) * random(.86, 1.01)
        const x = Math.sin(a) * reach, y = -Math.cos(a) * reach
        stroke(0, 12, x, y, '#424231', 3)
        for (let n = 0; n < 7; n++) {
          const t = n / 8 + .2
          const angle = a + (n === 6 ? 0 : (n % 2 ? 1 : -1) * random(.48, 1.46))
          needles(x * t, y * t, angle, t * 3 + random(-1.1, 2.8))
        }
      }
    } else {
      for (let k = -1; k <= 1; k++) {
        let x = 0, y = 0
        const extent = k * random(53, 104), height = random(130, 186)
        for (let i = 1; i < 5; i++) {
          const u = extent * i / 4 + random(-11, 11), v = -height * i / 4 + random(-8, 8)
          stroke(x, y, u, v, '#5d3c36', 7 - i)
          const h = Math.min(111, Math.max(-111, u + (i % 2 ? 1 : -1) * random(14, 38)))
          const l = Math.max(-192, v - random(13, 47))
          stroke(u, v, h, l, '#784239', 3.5)
          if (random() < .54) stroke(u, v - 3, h, l - 3, '#d7eafa', random(4, 8))
          if (blossom && random() < .44) {
            flower(u, v, random(9, 17))
            if (random() < .7) dot(h, l, random(4, 7), '#e5243d')
          } else dot(h, l, random(3, 7), '#f1f5ff')
          x = u; y = v
        }
      }
    }
    ctx.restore()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  const material = new THREE.MeshLambertMaterial({
    map: texture, vertexColors: true, side: THREE.DoubleSide, alphaTest: .28,
    emissive: pine ? 0x061917 : blossom ? 0x3c030b : 0x110e10,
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
  const pine = kind === 'pine', plum = kind === 'red'
  const random = randomStream(Math.imul(seed, 0x7f4a7c15))
  const group = new THREE.Group()
  group.name = 'Temple tree · ' + kind
  const wood = { position: [], color: [], index: [], uv: [] }
  const leaf = { position: [], color: [], index: [], uv: [] }
  const barkTone = new THREE.Color(pine ? 0x815544 : plum ? 0x704339 : 0x79584b)


  const snow = { position: [], color: [], index: [] }
  const weather = randomStream(seed ^ 0xbd739e)
  const frost = new THREE.Color(0xe4f3ff), ice = new THREE.Color(0x99afcd)
  const tone = new THREE.Color()
  function vertex(p, t) {
    snow.position.push(p.x, p.y, p.z)
    tone.copy(ice).lerp(frost, t)
    snow.color.push(tone.r, tone.g, tone.b)
  }
  // Carry a rounded strip of snow on the upper side of a bare bough.
  function ridge(points, radii) {
    let axis = V(0, 0, 1)
    for (let i = 0; i < points.length; i++) {
      const d = points[Math.min(i + 1, points.length - 1)].clone().sub(points[Math.max(i - 1, 0)])
      const next = V(d.z, 0, -d.x).normalize()
      if (i && next.dot(axis) < 0) next.negate()
      axis = next
      const r = radii[i], top = r + weather(.029, .084) * (i === 0 || i === points.length - 1 ? .4 : 1)
      const j = snow.position.length / 3
      for (const k of [-1, 0, 1]) {
        const p = points[i].clone().addScaledVector(axis, k * (r + .017))
        p.y += k === 0 ? top : r * .36
        vertex(p, k === 0 ? 1 : .33)
      }
      if (i) for (const k of [j, j + 1]) snow.index.push(k - 3, k, k + 1, k - 3, k + 1, k - 2)
    }
  }
  // Uneven rolled edges and clustered smaller overhangs break the snow line.
  function mound(center, radius, height, segments) {
    const phase = weather(0, turn), shape = weather(.62, 1.12), slope = weather(-.32, .32)
    const index = snow.position.length / 3
    vertex(center.clone().add(V(0, height, 0)), 1)
    const jitter = Array.from({ length: segments }, () => weather(.84, 1.16))
    for (let ring = 0; ring < 3; ring++) {
      const r = [ .63, 1, .81 ][ring] * radius
      const h = [ .79, .22, -.24 ][ring] * height
      const base = snow.position.length / 3
      for (let i = 0; i < segments; i++) {
        const a = turn * i / segments + phase
        const p = center.clone().add(V(r * Math.cos(a), h + height * (slope * Math.cos(a) + weather(-.12, .12)), r * Math.sin(a) * shape).multiplyScalar(jitter[i]))
        vertex(p, [1, .81, .12][ring])
        const j = base + i, k = base + (i + 1) % segments
        if (ring) snow.index.push(j - segments, k - segments, j, k - segments, k, j)
        else snow.index.push(index, k, j)
      }
    }
    const base = snow.position.length / 3
    vertex(center.clone().add(V(0, -height * .38, 0)), 0)
    for (let i = 0; i < segments; i++) snow.index.push(base, base - segments + i, base - segments + (i + 1) % segments)
  }
  function drift(center, radius) {
    const r = radius * (pine ? 1.04 : plum ? .46 : .64)
    const h = r * (pine ? weather(.31, .53) : weather(.36, .65))
    const p = center.clone()
    p.y += pine ? .097 : .037
    mound(p, r, h, pine ? 11 : 7)
    const sides = pine ? 3 : 2
    for (let i = 0; i < sides; i++) {
      const b = p.clone().addScaledVector(dir(i * 2.18 + weather(-.75, .75)), r * weather(.59, .89))
      b.y += h * weather(-.28, .14)
      mound(b, r * weather(.36, .62), h * weather(.39, .74), pine ? 6 : 5)
    }
  }

  // Transport an irregular ring along each branch. Fixed grooves continue
  // through the bends instead of starting over at every segment.
  function limb(points, radii, sides) {
    if (points[0].y > .68) ridge(points, radii)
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

  // Tilt each spray outwards. The lower anchor stays embedded in the snow.
  function canopy(center, radius, height, density) {
    drift(center, radius)
    const accent = random(.84, 1.22)
    for (let i = 0; i < density; i++) {
      const a = random(0, turn), level = random(-.94, 1)
      const reach = Math.sqrt(random() * (1 - level * level))
      const point = center.clone().addScaledVector(dir(a), radius * reach * (pine ? 1 : plum ? .31 : .4))
      point.y += pine ? height * (level - reach * reach * .35) : height * .07 * level
      const angle = a + Math.PI / 2 + random(-.96, .96)
      const tilt = pine ? random(.18, 1.09) : random(.47, 1.51)
      const size = radius * (pine ? random(.47, .78) : random(.38, .69))
      const right = dir(angle).multiplyScalar(size)
      const up = dir(angle - Math.PI / 2).multiplyScalar(Math.cos(tilt))
      up.y = Math.sin(tilt)
      up.multiplyScalar(size * (pine ? .69 : 1.03))
      if (!pine) point.addScaledVector(up, .69)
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
      : plum ? .45 * t + .17 * Math.sin(t * 7) : .16 * Math.sin(t * 6) + .14 * t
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

  const count = pine ? 9 : 12
  for (let i = 0; i < count; i++) {
    const t = i / count
    const start = stem((plum ? .19 : .25) + t * .63)
    const angle = heading + i * 2.4 + random(-.36, .36)
    const out = dir(angle), side = dir(angle + Math.PI / 2)
    const span = 1.62 * (1 - Math.pow(t, plum ? 2.7 : 1.7) * .86) * random(.78, 1.03)
    const targetY = (pine ? 1.77 : 2.51) + t * (pine ? 2.82 : 1.94) + random(-.24, .24)
    const tip = start.clone().addScaledVector(out, span)
    tip.y = targetY
    const kink = random(-.21, .21)
    const path = [start]
    for (const fraction of [.21, .45, .68, .85]) {
      const p = start.clone().lerp(tip, fraction)
      p.y += (pine ? -.18 : plum ? -.14 : .11) * Math.sin(fraction * Math.PI) + random(-.07, .07)
      path.push(p.addScaledVector(side, kink * Math.sin(fraction * Math.PI) + random(-.08, .08)))
    }
    path.push(tip)
    const scale = (1.08 - .64 * t) * (pine ? 1.34 : 1)
    limb(path, [.102, .078, .058, .044, .025, .009].map(r => r * scale), 7)
    const cloud = random(.52, .72) * (1 - .22 * t) * (pine ? 1.16 - .19 * t : 1)
    canopy(tip, cloud, pine ? .17 : plum ? .34 : .49, pine ? 46 : 9)
    for (const sign of [-1, 1]) {
      const base = path[sign < 0 ? 2 : 3]
      const direction = dir(angle + sign * random(.58, 1.26))
      const end = base.clone().addScaledVector(direction, random(.38, .63))
      end.y += pine ? random(.17, .42) : random(.47, .74)
      const elbow = base.clone().lerp(end, .49).addScaledVector(out, -.08)
      elbow.y -= pine ? .11 : .04
      limb([base, elbow, end.clone().lerp(elbow, .38).addScaledVector(side, sign * .06), end],
        [.045 * scale, .03 * scale, .021 * scale, .006], 5)
      canopy(end, cloud * .88, pine ? .14 : plum ? .28 : .37, pine ? 34 : 7)
    }
  }
  canopy(stem(1), pine ? .53 : .62, pine ? .19 : .45, pine ? 51 : 11)

  if (!materials.has('snow')) materials.set('snow', new THREE.MeshLambertMaterial({
    vertexColors: true, emissive: 0x1e3148, side: THREE.DoubleSide,
  }))
  for (const data of [wood, leaf, snow]) {
    const geometry = new THREE.BufferGeometry()
    for (const name of ['position', 'color', 'uv']) {
      if (data[name]) geometry.setAttribute(name, new THREE.Float32BufferAttribute(data[name], name === 'uv' ? 2 : 3))
    }
    geometry.setIndex(data.index)
    geometry.computeVertexNormals()
    const material = data === wood ? trunkMaterial() : data === snow ? materials.get('snow') : canopyMaterial(kind)
    const mesh = new THREE.Mesh(geometry, material)
    mesh.receiveShadow = mesh.castShadow = true
    group.add(mesh)
  }
  const size = new THREE.Box3().setFromObject(group).getSize(V())
  const width = 4.18 / Math.max(size.x, size.z)
  for (const mesh of group.children) mesh.geometry.scale(width, 5 / size.y, width)
  return group
}
