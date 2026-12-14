// Adapted from Digital Forbidden City, src/utils/geometry.ts (MIT).
// 6f56fe8fb879da8a4c61bb1b29b79c771248e327. See public/temple/credits.txt
import * as THREE from 'three';
export type RoofShape = 'hip' | 'xieshan' | 'pyramid' | 'gable' | 'flatHip';

export interface CurvedRoofOptions {
  width: number;
  depth: number;
  rise: number;
  shape: RoofShape;
  upturn?: number;
  segmentsX?: number;
  segmentsZ?: number;
  uvUnit?: number;
}

export interface CurvedRoofData {
  geometry: THREE.BufferGeometry;
  halfWidth: number;
  halfDepth: number;
  ridgeHalf: number;
  rise: number;
  upturn: number;
  heightAt: (x: number, z: number) => number;
}

/**
 * Generates a concave glazed roof or skirt with raised eave corners.
 * X runs across the ridge, Z runs down the slope, Y is up.
 */
export function createCurvedRoofGeometry(options: CurvedRoofOptions): CurvedRoofData {
  const {
    width,
    depth,
    rise,
    shape,
    upturn = Math.min(0.85, rise * 0.1),
    segmentsX = Math.max(18, Math.round(width * 0.55)),
    segmentsZ = Math.max(14, Math.round(depth * 0.55)),
    uvUnit = 3.2,
  } = options;
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const ridgeHalf = shape === 'pyramid' ? 0 :
    shape === 'xieshan' ? Math.max(halfWidth * .65, halfWidth - halfDepth * .62) :
    shape === 'flatHip' ? Math.max(0, halfWidth - halfDepth) :
    Math.max(halfWidth * .08, halfWidth - halfDepth);

  // Keep the upper gable vertical. Its hanging ridge turns onto the hip at
  // (ridgeHalf, spring); the diagonal from there to the corner is 45 degrees.
  const spring = halfDepth - (halfWidth - ridgeHalf);
  const heightAt = (x: number, z: number) => {
    const u = Math.min(1, Math.abs(x) / halfWidth);
    const v = Math.min(1, Math.abs(z) / halfDepth);
    const end = shape === 'xieshan'
      ? (Math.abs(x) > ridgeHalf + 1e-6 ? (spring + Math.abs(x) - ridgeHalf) / halfDepth : 0)
      : (Math.abs(x) - ridgeHalf) / (halfWidth - ridgeHalf);
    const t = shape === 'gable' ? v : Math.min(1, Math.max(v, end));
    const pitch = shape === 'flatHip' ? 1.34 : 1.55;
    const sweep = (u * v) ** 3.7;
    return rise * (1 - t) ** pitch + upturn * (.13 * t ** 3 + 1.79 * sweep);
  };

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  // A sample on each side of the gable avoids a diagonal curtain across
  // the bargeboards. Duplicate columns meet below the gable break.
  const xs = Array.from({length: segmentsX + 1}, (_, i) => -halfWidth + i / segmentsX * width);
  if (shape === 'xieshan') {
    for (const sign of [-1, 1]) xs.push(sign * ridgeHalf, sign * (ridgeHalf + .0001));
    xs.sort((a, b) => a - b);
  }
  const cols = xs.length;
  for (let iz = 0; iz <= segmentsZ; iz += 1) {
    const z = -halfDepth + (iz / segmentsZ) * depth;
    for (const x of xs) {
      const y = heightAt(x, z);
      positions.push(x, y, z);
      uvs.push(x / uvUnit, (z + halfDepth) / uvUnit);
    }
  }
  for (let iz = 0; iz < segmentsZ; iz += 1) {
    for (let ix = 0; ix < cols - 1; ix += 1) {
      const a = iz * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return { geometry, halfWidth, halfDepth, ridgeHalf, rise, upturn, heightAt };
}
