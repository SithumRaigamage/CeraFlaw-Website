import { useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import { Brackets, DefectBox, Tile, crackPoints, useBeltTexture } from './TileParts'
import { colors } from '../theme/tokens'

// Progress 0..1 comes from the pinned scroll section. Stage boundaries match
// the six steps listed beside the canvas.
const X0 = -4.2
const X1 = 3.0
const CAM_X = -1.7
const COUNT_X = -0.1

function stageAt(p: number) {
  return Math.min(5, Math.floor(p * 6))
}

function Scene({ progress }: { progress: React.RefObject<number> }) {
  const tile = useRef<THREE.Group>(null)
  const boxes = useRef<THREE.Group>(null)
  const trail = useRef<THREE.Group>(null)
  const cone = useRef<THREE.MeshBasicMaterial>(null)
  const countLine = useRef<THREE.MeshBasicMaterial>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const verdict = useRef<HTMLDivElement>(null)
  const saved = useRef<HTMLDivElement>(null)
  const belt = useBeltTexture()
  const { size, camera } = useThree()

  useFrame(() => {
    const p = progress.current ?? 0
    const s = stageAt(p)
    // Tile travels the belt, easing to a stop at the end of the run
    const x = X0 + (X1 - X0) * Math.min(1, p * 1.08)
    if (tile.current) tile.current.position.x = x
    belt.offset.x = -x * 0.35
    const underCam = Math.abs(x - CAM_X) < 1.4
    if (cone.current) cone.current.opacity = underCam || s === 0 ? 0.12 : 0.03
    if (boxes.current) boxes.current.visible = s >= 1
    if (trail.current) trail.current.visible = s >= 2
    const crossed = x > COUNT_X
    if (countLine.current) countLine.current.color.set(crossed ? colors.pass : colors.scan)
    if (counter.current) counter.current.textContent = crossed ? '1' : '0'
    if (verdict.current) verdict.current.style.opacity = s >= 4 ? '1' : '0'
    if (saved.current) saved.current.style.opacity = s >= 5 ? '1' : '0'
    const aspect = size.width / size.height
    const d = 6.5 + Math.max(0, 1.45 - aspect) * 5
    camera.position.set(0.2, d * 0.5, d)
    camera.lookAt(-0.3, 0.9, 0)
  })

  return (
    <group>
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[13, 0.2, 2.3]} />
        <meshStandardMaterial attach="material-0" color="#0f1620" />
        <meshStandardMaterial attach="material-1" color="#0f1620" />
        <meshStandardMaterial attach="material-2" map={belt} roughness={0.85} />
        <meshStandardMaterial attach="material-3" color="#0f1620" />
        <meshStandardMaterial attach="material-4" color="#1a2432" />
        <meshStandardMaterial attach="material-5" color="#1a2432" />
      </mesh>

      {/* Camera over the line */}
      <group position={[CAM_X, 0, 0]}>
        <mesh position={[0, 2.5, 0]}>
          <boxGeometry args={[0.4, 0.32, 0.5]} />
          <meshStandardMaterial color="#3d6a9e" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <coneGeometry args={[1.25, 2.4, 4, 1, true]} />
          <meshBasicMaterial ref={cone} color={colors.scan} transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <Brackets size={2.1} y={0.08} arm={0.38} />
      </group>

      {/* Counting line: each defect is counted once as it crosses */}
      <mesh position={[COUNT_X, 0.065, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.05, 2.3]} />
        <meshBasicMaterial ref={countLine} color={colors.scan} toneMapped={false} />
      </mesh>
      <Html position={[COUNT_X, 0.1, 1.55]} center zIndexRange={[10, 0]}>
        <div className="whitespace-nowrap rounded-md bg-kiln-2/90 px-2.5 py-1 text-xs text-mist ring-1 ring-kiln-line">
          Counted defects <span ref={counter} className="font-bold text-white">0</span>
        </div>
      </Html>

      <group ref={tile} position={[X0, 0.06, 0]}>
        <Tile defect="crack" />
        <group ref={boxes}>
          <DefectBox kind="crack" />
        </group>
        <group ref={trail}>
          {/* Tracker: the same ID follows the defect frame to frame */}
          <Line
            points={crackPoints.map(([px, , pz]) => [px - 1.6, 0.16, pz] as [number, number, number])}
            color={colors.lineCrack}
            lineWidth={1.5}
            dashed
            dashSize={0.08}
            gapSize={0.06}
            transparent
            opacity={0.6}
          />
        </group>
        <Html position={[0, 0.6, -0.3]} center zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <div ref={verdict} style={{ opacity: 0 }} className="rounded-full bg-[#B91C1C] px-3 py-1 text-sm font-bold text-white shadow-lg transition-opacity duration-300">
            ✕ FAIL
          </div>
        </Html>
        <Html position={[0, -0.05, 1.35]} center zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <div ref={saved} style={{ opacity: 0 }} className="whitespace-nowrap rounded-md bg-porcelain px-2.5 py-1 text-xs font-semibold text-kiln shadow transition-opacity duration-300">
            Saved to batch history
          </div>
        </Html>
      </group>
    </group>
  )
}

export default function Pipeline({ progress }: { progress: React.RefObject<number> }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ fov: 38, position: [0.2, 4.3, 8.6] }} aria-hidden="true">
      <color attach="background" args={[colors.kiln]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 6, 4]} intensity={1.5} />
      <Scene progress={progress} />
    </Canvas>
  )
}
