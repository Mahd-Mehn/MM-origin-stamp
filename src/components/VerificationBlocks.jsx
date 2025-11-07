import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'
import IceMaterial from './IceMaterial'

export default function VerificationBlocks() {
  const groupRef = useRef()
  
  // Create a circular arrangement of blocks (like blockchain nodes)
  const blocks = useMemo(() => {
    const arr = []
    const radius = 5
    const count = 8
    
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = Math.sin(i * 0.5) * 1.5
      
      arr.push({
        position: [x, y, z],
        rotation: [0, -angle, 0],
        scale: 0.8 + Math.random() * 0.4,
        delay: i * 0.1,
        color: i % 2 === 0 ? '#0ea5e9' : '#7c3aed'
      })
    }
    return arr
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
  })

  return (
    <group ref={groupRef}>
      {blocks.map((block, i) => (
        <Block key={i} {...block} index={i} />
      ))}
      
      {/* Connection lines between blocks */}
      <Connections blocks={blocks} />
    </group>
  )
}

function Block({ position, rotation, scale, delay, color, index }) {
  const meshRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    
    const time = state.clock.elapsedTime
    
    // Pulsing animation
    const pulse = Math.sin(time * 2 + delay * 10) * 0.1 + 1
    meshRef.current.scale.setScalar(scale * pulse)
    
    // Floating
    meshRef.current.position.y = position[1] + Math.sin(time + delay * 5) * 0.3
    
    // Glow intensity
    if (glowRef.current) {
      glowRef.current.intensity = 0.5 + Math.sin(time * 3 + delay * 10) * 0.3
    }
  })

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox ref={meshRef} args={[1, 1, 1]} radius={0.1} smoothness={4}>
        <IceMaterial
          color={color}
          ior={1.45}
          chromaticAberration={0.02}
          thickness={0.5}
          roughness={0.15}
        />
      </RoundedBox>
      
      {/* Block number/label */}
      <Text
        position={[0, 0, 0.6]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {index + 1}
      </Text>
      
      {/* Glow effect */}
      <pointLight ref={glowRef} position={[0, 0, 0]} color={color} intensity={0.5} distance={3} />
    </group>
  )
}

function Connections({ blocks }) {
  const linesRef = useRef()
  
  const lineGeometry = useMemo(() => {
    const points = []
    
    // Connect each block to the next one
    for (let i = 0; i < blocks.length; i++) {
      const current = blocks[i].position
      const next = blocks[(i + 1) % blocks.length].position
      
      points.push(new THREE.Vector3(...current))
      points.push(new THREE.Vector3(...next))
    }
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    return geometry
  }, [blocks])

  useFrame((state) => {
    if (!linesRef.current) return
    linesRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime) * 0.2
  })

  return (
    <lineSegments ref={linesRef} geometry={lineGeometry}>
      <lineBasicMaterial color="#0ea5e9" transparent opacity={0.3} />
    </lineSegments>
  )
}
