import React, { useMemo, useRef } from 'react'
import { ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { type OvaryConfig, type PartKey, isPartKey } from './ovaryData'
import type { Intersection } from 'three'

// ─── Utility: Fibonacci sphere distribution ───────────────────────────────────

function fibonacciSpherePoints(count: number): [number, number, number][] {
  const points: [number, number, number][] = []
  const goldenRatio = (1 + Math.sqrt(5)) / 2
  for (let i = 0; i < count; i++) {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / count)
    const phi = (2 * Math.PI * i) / goldenRatio
    points.push([
      Math.sin(theta) * Math.cos(phi),
      Math.sin(theta) * Math.sin(phi),
      Math.cos(theta),
    ])
  }
  return points
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface OvaryProps {
  config: OvaryConfig
  activePart: PartKey | null
  onPartHover: (part: PartKey) => void
  onClearHover: () => void
}

// ─── Shared geometry ──────────────────────────────────────────────────────────

const UNIT_SPHERE = new THREE.SphereGeometry(1, 48, 32)

// ─── Component ────────────────────────────────────────────────────────────────

export function Ovary({
  config,
  activePart,
  onPartHover,
  onClearHover,
}: OvaryProps): JSX.Element {
  const {
    xPosition,
    radii,
    sizeFactor,
    stromaColor,
    stromaBaseGlow,
    follicleCount,
    follicleAtFactor,
    follicleRadii,
  } = config

  // Memoize follicle positions so they aren't recalculated on every render
  const folliclePositions = useMemo<[number, number, number][]>(() => {
    const dirs = fibonacciSpherePoints(follicleCount)
    return dirs.map(([dx, dy, dz]) => [
      dx * radii[0] * follicleAtFactor,
      dy * radii[1] * follicleAtFactor,
      dz * radii[2] * follicleAtFactor,
    ])
  }, [follicleCount, radii, follicleAtFactor])

  // Helper to get per-follicle radius
  const getFollicleRadius = (i: number): number => {
    if (typeof follicleRadii === 'number') return follicleRadii
    return follicleRadii[i] ?? follicleRadii[follicleRadii.length - 1]
  }

  // ── Derived highlight states ──
  const shellActive = activePart === 'size'
  const stromaActive = activePart === 'stroma'
  const folliclesActive = activePart === 'follicles'

  // ── Shared pick logic ──────────────────────────────────────────────────────
  const pickPart = (intersections: Intersection[]): void => {
    const tagged = intersections.filter((hit) =>
      isPartKey(hit.object.userData['part'])
    )
    if (tagged.length === 0) return
    tagged.sort((a, b) => a.distance - b.distance)
    const nonShell = tagged.find(
      (hit) => (hit.object.userData['part'] as PartKey) !== 'size'
    )
    const chosen = nonShell ?? tagged[0]
    onPartHover(chosen.object.userData['part'] as PartKey)
  }

  const handlePointerMove = (e: ThreeEvent<PointerEvent>): void => {
    e.stopPropagation()
    pickPart(e.intersections)
  }

  const handleClick = (e: ThreeEvent<MouseEvent>): void => {
    e.stopPropagation()
    pickPart(e.intersections)
  }

  const groupRef = useRef<THREE.Group>(null)

  return (
    <group
      ref={groupRef}
      position={[xPosition, 0, 0]}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    >
      {/* ── 1. Outer shell ("size") ─────────────────────────────────────── */}
      <mesh
        geometry={UNIT_SPHERE}
        scale={radii}
        userData={{ part: 'size' }}
        renderOrder={1}
      >
        <meshPhysicalMaterial
          color="#f3c4bc"
          transparent
          opacity={shellActive ? 0.42 : 0.22}
          depthWrite={false}
          roughness={0.3}
          emissive={shellActive ? new THREE.Color(0xffffff) : new THREE.Color(0x000000)}
          emissiveIntensity={shellActive ? 0.25 : 0}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* ── 2. Central tissue ("stroma") ────────────────────────────────── */}
      <mesh
        geometry={UNIT_SPHERE}
        scale={[
          radii[0] * sizeFactor,
          radii[1] * sizeFactor,
          radii[2] * sizeFactor,
        ]}
        userData={{ part: 'stroma' }}
        renderOrder={2}
      >
        <meshStandardMaterial
          color={stromaColor}
          emissive={new THREE.Color(stromaColor)}
          emissiveIntensity={stromaActive ? stromaBaseGlow + 0.5 : stromaBaseGlow}
          roughness={0.6}
        />
      </mesh>

      {/* ── 3. Follicles ("follicles") ──────────────────────────────────── */}
      {folliclePositions.map((pos, i) => (
        <mesh
          key={i}
          position={pos}
          userData={{ part: 'follicles' }}
          renderOrder={3}
        >
          <sphereGeometry args={[getFollicleRadius(i), 16, 12]} />
          <meshStandardMaterial
            color="#bfe0ff"
            emissive={new THREE.Color('#5aa9ff')}
            emissiveIntensity={folliclesActive ? 0.85 : 0.15}
            roughness={0.15}
          />
        </mesh>
      ))}

    </group>
  )
}
