import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Cylinder, Torus, MeshTransmissionMaterial, Text3D, Center } from '@react-three/drei'
import * as THREE from 'three'

export default function StampObject({ position = [0, 0, 0] }) {
  const groupRef = useRef()
  const stampRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    
    const time = state.clock.elapsedTime
    
    // Gentle rotation
    groupRef.current.rotation.y = time * 0.2
    groupRef.current.rotation.x = Math.sin(time * 0.5) * 0.1
    
    // Floating animation
    groupRef.current.position.y = position[1] + Math.sin(time) * 0.3
    
    // Stamp press animation
    if (stampRef.current) {
      const press = Math.abs(Math.sin(time * 0.5)) * 0.5
      stampRef.current.position.y = -press
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Main Stamp Body */}
      <group ref={stampRef}>
        <Cylinder args={[1.5, 1.5, 0.3, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#0ea5e9"
            metalness={0.9}
            roughness={0.1}
            emissive="#0284c7"
            emissiveIntensity={0.3}
          />
        </Cylinder>
        
        {/* Stamp Handle */}
        <Cylinder args={[0.4, 0.6, 1.5, 16]} position={[0, 1, 0]}>
          <meshStandardMaterial
            color="#1a1a26"
            metalness={0.7}
            roughness={0.3}
          />
        </Cylinder>
        
        {/* Stamp Top */}
        <Cylinder args={[0.8, 0.4, 0.3, 16]} position={[0, 1.9, 0]}>
          <meshStandardMaterial
            color="#0ea5e9"
            metalness={0.9}
            roughness={0.1}
          />
        </Cylinder>
      </group>

      {/* Verification Symbol - Checkmark ring */}
      <Torus args={[2, 0.15, 16, 32]} rotation={[Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.5}
          chromaticAberration={0.5}
          anisotropy={1}
          distortion={0.1}
          distortionScale={0.1}
          temporalDistortion={0.1}
          color="#0ea5e9"
          transmission={0.95}
          roughness={0.1}
          metalness={0.8}
        />
      </Torus>

      {/* Glowing center */}
      <mesh position={[0, -1.5, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0ea5e9"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>

      {/* Point light for glow */}
      <pointLight position={[0, -1.5, 0]} color="#0ea5e9" intensity={2} distance={5} />
      <pointLight position={[0, 1, 0]} color="#7c3aed" intensity={1} distance={4} />
    </group>
  )
}
