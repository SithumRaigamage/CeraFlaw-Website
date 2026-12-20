import { useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, PerformanceMonitor, ContactShadows } from '@react-three/drei'
import { Brackets, DefectBox, Tile, useBeltTexture, type DefectKind } from './TileParts'
import { colors } from '../theme/tokens'

// The line, in order. Most tiles pass; that is the point of a good plant.
const LINE: { defect: DefectKind; verdict: 'PASS' | 'REVIEW' | 'FAIL' }[] = [
  { defect: 'none', verdict: 'PASS' },
  { defect: 'crack', verdict: 'FAIL' },
  { defect: 'none', verdict: 'PASS' },
  { defect: 'surface', verdict: 'REVIEW' },
  { defect: 'none', verdict: 'PASS' },
  { defect: 'edgeChip', verdict: 'FAIL' },
]
const GAP = 2.5
const LOOP = LINE.length * GAP
const SPEED = 0.9 // belt units per second
const SCAN_X = 0 // the inspection zone sits at the origin

const badgeClass: Record<string, string> = {
  PASS: 'bg-[#166534]',
  REVIEW: 'bg-[#92400E]',
  FAIL: 'bg-[#B91C1C]',
}

function MovingTile({ index, clock }: { index: number; clock: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null)
  const badge = useRef<HTMLDivElement>(null)
  const [scanned, setScanned] = useState(false)
  const item = LINE[index]

  useFrame(() => {
    const t = clock.current ?? 0
    const x = (((t * SPEED + index * GAP) % LOOP) + LOOP) % LOOP - LOOP / 2
    if (group.current) group.current.position.x = x
    const past = x > SCAN_X + 0.15
    if (past !== scanned) setScanned(past)
    if (badge.current) badge.current.style.opacity = past && x < LOOP / 2 - 1.2 ? '1' : '0'
  })

  return (
    <group ref={group} position={[0, 0.1, 0]}>
      <Tile defect={item.defect} />
      {scanned && item.defect !== 'none' && <DefectBox kind={item.defect} />}
      <Html position={[0, 0.5, -0.2]} center zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <div
          ref={badge}
          className={`rounded-full px-2.5 py-0.5 text-xs font-bold text-white shadow-lg transition-opacity duration-300 ${badgeClass[item.verdict]}`}
          style={{ opacity: 0 }}
          aria-hidden="true"
        >
          {item.verdict === 'PASS' ? '✓' : item.verdict === 'REVIEW' ? '▲' : '✕'} {item.verdict}
        </div>
      </Html>
    </group>
  )
}

function Scanner({ clock }: { clock: React.RefObject<number> }) {
  const line = useRef<THREE.Mesh>(null)
  useFrame(() => {
    const t = clock.current ?? 0
    if (line.current) line.current.position.x = Math.sin(t * 2.2) * 0.85
  })
  return (
    <group>
      {/* Gantry */}
      <mesh position={[0, 1.55, -1.55]}>
        <boxGeometry args={[0.09, 3.1, 0.09]} />
        <meshStandardMaterial color="#2a3a50" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 3.05, -0.75]}>
        <boxGeometry args={[0.09, 0.09, 1.7]} />
        <meshStandardMaterial color="#2a3a50" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Camera head */}
      <mesh position={[0, 2.85, 0]}>
        <boxGeometry args={[0.36, 0.3, 0.46]} />
        <meshStandardMaterial color="#3d6a9e" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.68, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.08, 24]} />
        <meshStandardMaterial color="#0a0f16" emissive={colors.scan} emissiveIntensity={0.6} />
      </mesh>
      {/* Light curtain from the lens to the belt */}
      <mesh position={[0, 1.45, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.0, 2.45]} />
        <meshBasicMaterial color={colors.scan} transparent opacity={0.05} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Scan line sweeping across the zone */}
      <mesh ref={line} position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.025, 2.0]} />
        <meshBasicMaterial color={colors.scan} toneMapped={false} />
      </mesh>
      <Brackets size={2.15} y={0.24} />
    </group>
  )
}

function Belt({ clock }: { clock: React.RefObject<number> }) {
  const tex = useBeltTexture()
  useFrame(() => {
    tex.offset.x = -((clock.current ?? 0) * SPEED * tex.repeat.x) / (LOOP + 2)
  })
  return (
    <group>
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[LOOP + 2, 0.2, 2.3]} />
        <meshStandardMaterial attach="material-0" color="#0f1620" />
        <meshStandardMaterial attach="material-1" color="#0f1620" />
        <meshStandardMaterial attach="material-2" map={tex} roughness={0.85} />
        <meshStandardMaterial attach="material-3" color="#0f1620" />
        <meshStandardMaterial attach="material-4" color="#1a2432" />
        <meshStandardMaterial attach="material-5" color="#1a2432" />
      </mesh>
      {/* Side rails */}
      {[-1.22, 1.22].map((z) => (
        <mesh key={z} position={[0, 0.08, z]}>
          <boxGeometry args={[LOOP + 2, 0.12, 0.08]} />
          <meshStandardMaterial color="#2a3a50" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
    </group>
  )
}

function Rig({ paused }: { paused: boolean }) {
  const clock = useRef(4.3) // start where a cracked tile has just been flagged
  const { size, camera } = useThree()
  const wide = size.width / size.height > 1.15
  useFrame((_, dt) => {
    if (!paused) clock.current += Math.min(dt, 0.05)
    // On wide screens the headline sits left, so the line slides right
    camera.position.set(wide ? 3.2 : 4.6, wide ? 4.4 : 6.2, wide ? 7.2 : 8.8)
    camera.lookAt(wide ? -1.9 : 0, 0.3, 0)
  })
  return (
    <group rotation={[0, -0.18, 0]}>
      <Belt clock={clock} />
      {LINE.map((_, i) => (
        <MovingTile key={i} index={i} clock={clock} />
      ))}
      <Scanner clock={clock} />
      <ContactShadows position={[0, 0.06, 0]} scale={[LOOP, 3]} opacity={0.35} blur={2.4} far={1.2} />
    </group>
  )
}

export default function TileConveyor({ paused = false }: { paused?: boolean }) {
  const [dpr, setDpr] = useState(1.5)
  return (
    <Canvas
      dpr={dpr}
      camera={{ fov: 32, near: 0.1, far: 60, position: [3.2, 4.4, 7.2] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      frameloop={paused ? 'demand' : 'always'}
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
      <color attach="background" args={[colors.kiln]} />
      <fog attach="fog" args={[colors.kiln, 10, 22]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 6, 4]} intensity={1.6} />
      <pointLight position={[0, 2.6, 0]} color={colors.scan} intensity={6} distance={4} />
      <Rig paused={paused} />
    </Canvas>
  )
}

