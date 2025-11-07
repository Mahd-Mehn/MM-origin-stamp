import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll, Environment, Float, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import VerificationBlocks from './VerificationBlocks'
import StampObject from './StampObject'
import MorphingParticles from './MorphingParticles'
import BlockchainCube from './BlockchainCube'
import MouseTrail from './MouseTrail'

export default function Scene() {
  const { viewport } = useThree()
  const scroll = useScroll()
  const groupRef = useRef()
  const stampRef = useRef()
  const blocksRef = useRef()

  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    const offset = scroll.offset
    const time = state.clock.elapsedTime
    
    // Subtle rotation of entire scene
    groupRef.current.rotation.y = offset * Math.PI * 0.5 + time * 0.05
    
    // Camera-like movement
    state.camera.position.y = -offset * 5
    state.camera.lookAt(0, -offset * 5, 0)
    
    // Move elements based on scroll sections
    if (stampRef.current) {
      // Hero section (0-0.2): stamp prominent in center
      // Features section (0.2-0.4): stamp moves to side
      // Technology section (0.4-0.6): stamp rotates and scales
      // Use cases (0.6-0.8): stamp in background
      if (offset < 0.2) {
        stampRef.current.position.x = 0
        stampRef.current.position.z = 2
        stampRef.current.scale.setScalar(1.2)
      } else if (offset < 0.4) {
        const t = (offset - 0.2) / 0.2
        stampRef.current.position.x = t * 4
        stampRef.current.position.z = 2 - t * 3
        stampRef.current.scale.setScalar(1.2 - t * 0.4)
      } else if (offset < 0.6) {
        const t = (offset - 0.4) / 0.2
        stampRef.current.position.x = 4 - t * 8
        stampRef.current.position.z = -1
        stampRef.current.scale.setScalar(0.8 + t * 0.2)
        stampRef.current.rotation.y = t * Math.PI
      } else {
        const t = (offset - 0.6) / 0.4
        stampRef.current.position.x = -4 + t * 4
        stampRef.current.position.z = -1 - t * 2
        stampRef.current.scale.setScalar(1 - t * 0.3)
      }
    }
    
    if (blocksRef.current) {
      // Blocks expand and contract based on scroll
      const scale = 0.8 + Math.sin(offset * Math.PI * 2) * 0.3
      blocksRef.current.scale.setScalar(scale)
      blocksRef.current.position.y = -offset * 3
      
      // Fade out blocks in later sections
      if (offset > 0.5) {
        blocksRef.current.visible = false
      } else {
        blocksRef.current.visible = true
      }
    }
  })

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#0ea5e9" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1.5}
        color="#0ea5e9"
        castShadow
      />

      {/* Environment */}
      <Environment preset="night" />

      {/* Main 3D Content */}
      <group ref={groupRef}>
        <group ref={blocksRef}>
          <VerificationBlocks />
        </group>
        <group ref={stampRef}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <StampObject position={[0, 0, 0]} />
          </Float>
        </group>
        <MorphingParticles particleCount={50000} />
        
        {/* Interactive Blockchain Cube */}
        <BlockchainCube position={[6, 2, -5]} />
      </group>

      {/* Mouse Trail */}
      <MouseTrail count={50} />

      {/* Sparkles for ambient effect */}
      <Sparkles
        count={100}
        scale={20}
        size={2}
        speed={0.3}
        opacity={0.6}
        color="#0ea5e9"
      />

      {/* Post Processing */}
      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
        />
        <ChromaticAberration
          offset={[0.001, 0.001]}
          blendFunction={BlendFunction.NORMAL}
        />
      </EffectComposer>
    </>
  )
}
