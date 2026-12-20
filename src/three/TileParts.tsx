import { useMemo } from 'react'
import * as THREE from 'three'
import { Line, useTexture } from '@react-three/drei'
import { asset, colors } from '../theme/tokens'

export const TILE = 1.6
export const TILE_H = 0.12
const half = TILE / 2

export type DefectKind = 'none' | 'edgeChip' | 'surface' | 'crack'

/** Square tile outline; an edge chip bites an irregular notch out of one corner. */
function tileShape(chipped: boolean) {
  const r = 0.06
  const s = new THREE.Shape()
  s.moveTo(-half + r, -half)
  s.lineTo(half - r, -half)
  s.quadraticCurveTo(half, -half, half, -half + r)
  if (chipped) {
    s.lineTo(half, half - 0.42)
    s.lineTo(half - 0.07, half - 0.3)
    s.lineTo(half - 0.16, half - 0.24)
    s.lineTo(half - 0.22, half - 0.12)
    s.lineTo(half - 0.33, half - 0.05)
    s.lineTo(half - 0.4, half)
  } else {
    s.lineTo(half, half - r)
    s.quadraticCurveTo(half, half, half - r, half)
  }
  s.lineTo(-half + r, half)
  s.quadraticCurveTo(-half, half, -half, half - r)
  s.lineTo(-half, -half + r)
  s.quadraticCurveTo(-half, -half, -half + r, -half)
  return s
}

function useMarble() {
  const tex = useTexture(asset('textures/marbletile.jpeg'))
  return useMemo(() => {
    const t = tex.clone()
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    // ExtrudeGeometry cap UVs are shape coordinates (-0.8..0.8): map them to 0..1
    t.repeat.set(1 / TILE, 1 / TILE)
    t.offset.set(0.5, 0.5)
    t.colorSpace = THREE.SRGBColorSpace
    t.needsUpdate = true
    return t
  }, [tex])
}

/** A porcelain tile lying flat, its top face at y = TILE_H. */
export function Tile({ defect = 'none' as DefectKind }) {
  const marble = useMarble()
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(tileShape(defect === 'edgeChip'), {
      depth: TILE_H,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    })
    g.rotateX(-Math.PI / 2)
    return g
  }, [defect])
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial map={marble} roughness={0.32} metalness={0.02} color="#ffffff" />
      </mesh>
      {defect === 'crack' && <Crack />}
      {defect === 'surface' && <SurfaceSpot />}
    </group>
  )
}

// Crack path from the app mark (frontend/tool/brand/ceraflaw_glyph.svg), mapped onto the tile face.
export const crackPoints: [number, number, number][] = [
  [-0.128, -0.8],
  [0.068, -0.408],
  [-0.114, -0.144],
  [0.204, 0.181],
  [0.106, 0.408],
].map(([x, z]) => [x, TILE_H + 0.014, z] as [number, number, number])

export function Crack({ color = '#2b3644', width = 2.2 }: { color?: string; width?: number }) {
  return <Line points={crackPoints} color={color} lineWidth={width} />
}

function SurfaceSpot() {
  return (
    <group position={[-0.28, TILE_H + 0.013, 0.22]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <circleGeometry args={[0.11, 24]} />
        <meshStandardMaterial color="#8a7d6c" roughness={0.9} transparent opacity={0.75} />
      </mesh>
      <mesh position={[0.06, 0.04, 0.001]}>
        <circleGeometry args={[0.05, 16]} />
        <meshStandardMaterial color="#6f6455" roughness={0.9} transparent opacity={0.8} />
      </mesh>
    </group>
  )
}

/** Where each defect sits on the tile face: [cx, cz, w, d]. */
export const defectBox: Record<Exclude<DefectKind, 'none'>, [number, number, number, number]> = {
  crack: [0.03, -0.2, 0.46, 1.32],
  edgeChip: [0.6, -0.6, 0.5, 0.5],
  surface: [-0.25, 0.2, 0.4, 0.4],
}

export const defectColor: Record<Exclude<DefectKind, 'none'>, string> = {
  crack: colors.lineCrack,
  edgeChip: colors.edgeChip,
  surface: colors.surfaceDefect,
}

/** Detection bounding box drawn on the tile face, in the defect class colour. */
export function DefectBox({ kind, opacity = 1 }: { kind: Exclude<DefectKind, 'none'>; opacity?: number }) {
  const [cx, cz, w, d] = defectBox[kind]
  const y = TILE_H + 0.02
  const pts: [number, number, number][] = [
    [cx - w / 2, y, cz - d / 2],
    [cx + w / 2, y, cz - d / 2],
    [cx + w / 2, y, cz + d / 2],
    [cx - w / 2, y, cz + d / 2],
    [cx - w / 2, y, cz - d / 2],
  ]
  return <Line points={pts} color={defectColor[kind]} lineWidth={2.5} transparent opacity={opacity} />
}

/** Four cyan L-brackets lying on the belt: the inspection zone. */
export function Brackets({ size = 2.1, y = 0.02, arm = 0.42 }: { size?: number; y?: number; arm?: number }) {
  const h = size / 2
  const corners: [number, number][] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]
  return (
    <group>
      {corners.map(([sx, sz], i) => (
        <Line
          key={i}
          points={[
            [sx * h, y, sz * (h - arm)],
            [sx * h, y, sz * h],
            [sx * (h - arm), y, sz * h],
          ]}
          color={colors.scan}
          lineWidth={3}
        />
      ))}
    </group>
  )
}

/** Dark conveyor belt with ribs that scroll at `speed` (set per frame by the parent). */
export function useBeltTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 32
    const g = c.getContext('2d')!
    g.fillStyle = '#121a25'
    g.fillRect(0, 0, 256, 32)
    g.fillStyle = '#1b2533'
    for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 6, 32)
    const t = new THREE.CanvasTexture(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(6, 1)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}
