import { useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { DefectBox, Tile, type DefectKind } from './TileParts'
import { colors } from '../theme/tokens'

function Spinner({ kind, paused }: { kind: Exclude<DefectKind, 'none'>; paused: boolean }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (g.current && !paused) g.current.rotation.y += dt * 0.35
  })
  return (
    <group ref={g} rotation={[0, kind === 'edgeChip' ? -0.6 : 0.3, 0]}>
      <group position={[0, -0.06, 0]}>
        <Tile defect={kind} />
        <DefectBox kind={kind} />
      </group>
    </group>
  )
}

/** One slowly turning tile showing a single defect class with its detection box. */
export default function DefectTile({ kind, paused = false }: { kind: Exclude<DefectKind, 'none'>; paused?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ fov: 30, position: [0, 3.1, 2.6] }}
      frameloop={paused ? 'demand' : 'always'}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[2, 5, 3]} intensity={1.5} />
      <pointLight position={[-2, 1.5, 2]} color={colors.scan} intensity={3} distance={6} />
      <Spinner kind={kind} paused={paused} />
    </Canvas>
  )
}
