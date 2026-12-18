import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html, Line, Stars } from '@react-three/drei'
import * as THREE from 'three'

function LazyCanvas({ children, camera = [0, 0, 5], className = '' }) {
  const host = useRef(null)
  const [ready, setReady] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(motion.matches)
    if (motion.matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true)
        observer.disconnect()
      }
    }, { rootMargin: '120px' })
    if (host.current) observer.observe(host.current)
    return () => observer.disconnect()
  }, [])

  return <div ref={host} className={`cyber-canvas ${className}`}>
    {ready && !reduced ? <Canvas camera={{ position: camera, fov: 42 }} dpr={[1, 1.35]} gl={{ antialias: false, powerPreference: 'low-power', alpha: true }}>
      <ambientLight intensity={0.75} />
      <pointLight position={[3, 3, 4]} intensity={24} color="#22d3ee" />
      <pointLight position={[-3, -2, 1]} intensity={14} color="#a855f7" />
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas> : <div className="cyber-static-fallback" aria-hidden="true"><span>AN</span><i /><b /></div>}
  </div>
}

function ShieldModel() {
  const group = useRef()
  const shape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 1.55); s.lineTo(1.08, 1.12); s.lineTo(1.02, 0.08)
    s.quadraticCurveTo(0.92, -0.92, 0, -1.48)
    s.quadraticCurveTo(-0.92, -0.92, -1.02, 0.08)
    s.lineTo(-1.08, 1.12); s.closePath()
    return s
  }, [])
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.22
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.08
  })
  return <group ref={group}>
    <mesh>
      <extrudeGeometry args={[shape, { depth: 0.22, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.07, bevelThickness: 0.07 }]} />
      <meshStandardMaterial color="#172554" metalness={0.82} roughness={0.24} emissive="#075985" emissiveIntensity={0.55} />
    </mesh>
    <mesh position={[0, 0, 0.2]} scale={0.82}>
      <shapeGeometry args={[shape]} />
      <meshBasicMaterial color="#0e7490" wireframe transparent opacity={0.34} />
    </mesh>
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[1.8, 0.012, 8, 100]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={0.72} />
    </mesh>
    <mesh rotation={[0.7, 0.3, 0.25]}>
      <torusGeometry args={[2.05, 0.008, 8, 100]} />
      <meshBasicMaterial color="#a855f7" transparent opacity={0.58} />
    </mesh>
    <Html center position={[0, 0, 0.36]} transform distanceFactor={5}>
      <div className="shield-monogram">AN</div>
    </Html>
  </group>
}

export function ShieldScene() {
  return <LazyCanvas className="shield-scene" camera={[0, 0, 5.6]}>
    <Stars radius={30} depth={18} count={260} factor={1.8} fade speed={0.18} />
    <Float speed={0.8} rotationIntensity={0.12} floatIntensity={0.18}><ShieldModel /></Float>
  </LazyCanvas>
}

function GlobeModel() {
  const group = useRef()
  const nodes = useMemo(() => Array.from({ length: 30 }, (_, i) => {
    const phi = Math.acos(-1 + (2 * i) / 30)
    const theta = Math.sqrt(30 * Math.PI) * phi
    return new THREE.Vector3(1.42 * Math.cos(theta) * Math.sin(phi), 1.42 * Math.sin(theta) * Math.sin(phi), 1.42 * Math.cos(phi))
  }), [])
  useFrame((_, delta) => { if (group.current) group.current.rotation.y += delta * 0.12 })
  return <group ref={group}>
    <mesh><sphereGeometry args={[1.36, 28, 20]} /><meshBasicMaterial color="#164e63" wireframe transparent opacity={0.34} /></mesh>
    {nodes.map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[i % 4 === 0 ? 0.055 : 0.027, 8, 8]} /><meshBasicMaterial color={i % 3 === 0 ? '#c084fc' : '#67e8f9'} /></mesh>)}
    <mesh rotation={[1.1, 0.2, 0.4]}><torusGeometry args={[1.68, 0.008, 6, 100]} /><meshBasicMaterial color="#a855f7" transparent opacity={0.7} /></mesh>
    <mesh rotation={[0.3, 1.2, 0.1]}><torusGeometry args={[1.82, 0.006, 6, 100]} /><meshBasicMaterial color="#22d3ee" transparent opacity={0.55} /></mesh>
  </group>
}
export function GlobeScene() {
  return <LazyCanvas className="globe-scene" camera={[0, 0, 4.7]}>
    <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.12}><GlobeModel /></Float>
  </LazyCanvas>
}

function TopologyModel() {
  const group = useRef()
  const nodes = useMemo(() => [
    [-1.7, 0.55, 0], [-0.55, 1.05, 0], [0.65, 0.6, 0], [1.7, 0.95, 0],
    [-1.1, -0.75, 0], [0.15, -0.55, 0], [1.35, -0.75, 0], [0, 0.15, 0.5]
  ], [])
  const edges = [[0,1],[1,2],[2,3],[0,4],[4,5],[5,6],[2,5],[1,7],[7,5],[3,6]]
  useFrame((state, delta) => { if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.24) * 0.12 })
  return <group ref={group}>
    {edges.map(([a,b], i) => <Line key={i} points={[nodes[a], nodes[b]]} color={i % 3 === 0 ? '#c084fc' : '#22d3ee'} transparent opacity={0.5} lineWidth={1} />)}
    {nodes.map((p, i) => <group key={i} position={p}>
      <mesh><icosahedronGeometry args={[i === 7 ? 0.22 : 0.14, 1]} /><meshStandardMaterial color={i === 7 ? '#7c3aed' : '#164e63'} emissive={i === 7 ? '#a855f7' : '#0891b2'} emissiveIntensity={0.8} metalness={0.6} roughness={0.3} /></mesh>
      <mesh scale={1.65}><sphereGeometry args={[0.14, 10, 10]} /><meshBasicMaterial color={i === 7 ? '#c084fc' : '#67e8f9'} wireframe transparent opacity={0.28} /></mesh>
    </group>)}
  </group>
}
export function TopologyScene() {
  return <LazyCanvas className="topology-scene" camera={[0, 0, 5.3]}>
    <TopologyModel />
  </LazyCanvas>
}
