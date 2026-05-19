import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { 
  OrbitControls, 
  Stars, 
  PointMaterial, 
  Points, 
  Float, 
  MeshTransmissionMaterial,
  Environment,
  PerspectiveCamera
} from '@react-three/drei'
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'

// --- NOPEA PYRSTÖTÄHTI ---
function Comet({ index = 0 }) {
  const ref = useRef()
  
  const randomValues = useMemo(() => ({
    xStart: -50 - Math.random() * 30, 
    yStart: 20 + Math.random() * 10,
    z: -48 - Math.random() * 5, 
    speed: 1.0 + Math.random() * 0.5,
    delay: index * 2.5 
  }), [index])

  useFrame((state) => {
    const t = (state.clock.elapsedTime + randomValues.delay) * randomValues.speed
    const cycle = t % 14 
    const x = randomValues.xStart + cycle * 20
    const y = randomValues.yStart - cycle * 5
    
    if (ref.current) {
      ref.current.position.set(x, y, randomValues.z)
      ref.current.rotation.z = -Math.PI / 4
    }
  })

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#fff" emissive="#00ffff" emissiveIntensity={30} />
      </mesh>
      <mesh rotation={[0, 0, -Math.PI / 2]} position={[-3, 0, 0]}>
        <coneGeometry args={[0.2, 8, 16]} /> 
        <meshStandardMaterial color="#00ffff" transparent opacity={0.6} emissive="#0088ff" emissiveIntensity={20} blending={THREE.AdditiveBlending} />
      </mesh>
      <pointLight intensity={15} color="#00ffff" distance={25} />
    </group>
  )
}

// --- LUOTAIN ---
function SpaceProbe() {
  const groupRef = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const angle = t * 0.12 
    const radius = 28
    const posX = Math.sin(angle) * radius
    const posZ = Math.cos(angle) * 18 - 45
    groupRef.current.position.x = posX
    groupRef.current.position.z = posZ
    groupRef.current.position.y = 8 + (posX * 0.5) 
    groupRef.current.rotation.y += 0.04
    groupRef.current.rotation.z += 0.005
  })

  return (
    <group ref={groupRef} scale={2.5}>
      <mesh>
        <dodecahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial color="#401060" metalness={1} roughness={0.2} />
      </mesh>
      <group>
        <mesh position={[-1.8, 0, 0]}>
          <boxGeometry args={[2.5, 0.1, 1.2]} />
          <meshStandardMaterial color="#00ffff" emissive="#0055ff" emissiveIntensity={4} metalness={1} roughness={0.1} />
        </mesh>
        <mesh position={[1.8, 0, 0]}>
          <boxGeometry args={[2.5, 0.1, 1.2]} />
          <meshStandardMaterial color="#00ffff" emissive="#0055ff" emissiveIntensity={4} metalness={1} roughness={0.1} />
        </mesh>
      </group>
      <mesh position={[0, 0.8, 0.8]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffaa00" emissiveIntensity={10} />
      </mesh>
      <mesh position={[0, -0.8, 0.8]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={5} />
      </mesh>
    </group>
  )
}

// --- JUPITERIN RENKAAT ---
function SaturnRings({ radius = 16, color = "#ffaa66" }) {
  const pointsRef = useRef()
  const count = 60000 
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = radius + (Math.random() - 0.5) * 8 
      pos[i * 3 + 0] = Math.cos(angle) * r
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2.5 
      pos[i * 3 + 2] = Math.sin(angle) * r
    }
    return pos
  }, [radius])

  useFrame((state) => {
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05
    // Vinousasetukset
    pointsRef.current.rotation.x = 1.2 
    pointsRef.current.rotation.z = 0.5 
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <PointMaterial transparent color={color} size={0.08} sizeAttenuation={true} depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.4} />
    </points>
  )
}

// --- PLANEETTA-SYSTEEMI ---
function PlanetarySystem() {
  const smallMoonRef = useRef()
  const tinyMoonRef = useRef()
  const mainPlanetRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    mainPlanetRef.current.position.y = 15 
    mainPlanetRef.current.rotation.y = t * 0.1
    smallMoonRef.current.position.x = Math.sin(t * 0.6) * 15
    smallMoonRef.current.position.z = Math.cos(t * 0.6) * 20 - 45
    smallMoonRef.current.position.y = Math.sin(t * 1.1) * 4 + 15 
    tinyMoonRef.current.position.x = Math.sin(t * 0.9 + 5) * 14
    tinyMoonRef.current.position.z = Math.cos(t * 0.9 + 5) * 15 - 45
    tinyMoonRef.current.position.y = Math.cos(t * 1.5) * 6 + 15 
  })

  return (
    <group>
      <group ref={mainPlanetRef} position={[0, 2, -45]}>
        <mesh>
          <sphereGeometry args={[10, 64, 64]} />
          <meshStandardMaterial color="#f0a040" emissive="#ff5500" emissiveIntensity={2.5} roughness={0.8} />
        </mesh>
        <mesh scale={1.06}>
          <sphereGeometry args={[10, 64, 64]} />
          <meshStandardMaterial color="#ffcc88" transparent opacity={0.15} blending={THREE.AdditiveBlending} />
        </mesh>
        <SaturnRings />
        <pointLight intensity={12} color="#ffaa00" distance={100} />
      </group>
      <mesh ref={smallMoonRef}>
        <sphereGeometry args={[2.2, 32, 32]} />
        <meshStandardMaterial color="#0088ff" emissive="#00ffff" emissiveIntensity={8} />
      </mesh>
      <mesh ref={tinyMoonRef}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial color="#aa00ff" emissive="#ff00ff" emissiveIntensity={12} />
      </mesh>
    </group>
  )
}

// --- KRISTALLIT ---
function CrystalField({ count = 500, type = 'floor', color = "#a070ff" }) {
  const meshRef = useRef()
  const temp = useMemo(() => new THREE.Object3D(), [])
  const particles = useMemo(() => {
    const data = []
    for (let i = 0; i < count; i++) {
      let x, y, z
      if (type === 'floor') {
        x = (Math.random() - 0.5) * 70; y = -13 + Math.random() * 3; z = (Math.random() - 0.5) * 60
      } else {
        x = type === 'left' ? -28 - Math.random() * 15 : 28 + Math.random() * 15
        y = (Math.random() - 0.5) * 50; z = (Math.random() - 0.5) * 50
      }
      const s = 0.8 + Math.random() * 3.5
      data.push({ x, y, z, s, rot: [Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI] })
    }
    return data
  }, [count, type])

  useFrame((state) => {
    particles.forEach((p, i) => {
      temp.position.set(p.x, p.y + Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.1, p.z)
      temp.rotation.set(p.rot[0], p.rot[1] + state.clock.elapsedTime * 0.05, p.rot[2])
      temp.scale.set(p.s, p.s, p.s)
      temp.updateMatrix()
      meshRef.current.setMatrixAt(i, temp.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <icosahedronGeometry args={[1, 0]} />
      <MeshTransmissionMaterial backside samples={4} thickness={1.5} color={color} emissive={color} emissiveIntensity={0.5} />
    </instancedMesh>
  )
}

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#010105' }}>
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 6, 40]} fov={50} />
        <color attach="background" args={['#010103']} />
        <fog attach="fog" args={['#010103', 30, 150]} />

        <ambientLight intensity={0.1} />
        <Stars radius={100} depth={50} count={9000} factor={4} saturation={0} fade speed={2} />

        <CrystalField count={1200} type="floor" />
        <CrystalField count={600} type="left" color="#8040ff" />
        <CrystalField count={600} type="right" color="#6020ff" />

        <PlanetarySystem />
        <SpaceProbe />

        <Comet index={1} />
        <Comet index={2} />
        <Comet index={3} />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -14, 0]}>
          <planeGeometry args={[200, 200]} />
          <meshStandardMaterial color="#050505" roughness={0.05} metalness={1} />
        </mesh>

        <EffectComposer>
          <Bloom mipmapBlur intensity={2} luminanceThreshold={0.1} radius={0.5} />
          <Noise opacity={0.05} />
          <Vignette eskil={false} offset={0.1} darkness={1.3} />
        </EffectComposer>

        <OrbitControls enableZoom={true} maxPolarAngle={Math.PI / 1.9} />
        <Environment preset="night" />
      </Canvas>
    </div>
  )
}