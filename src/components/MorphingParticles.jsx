import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { generateAllShapes } from '../utils/particleShapes'
import { soundManager } from '../utils/soundManager'
import vertexShader from '../shaders/particle.vert?raw'
import fragmentShader from '../shaders/particle.frag?raw'

export default function MorphingParticles({ particleCount = 50000 }) {
  const pointsRef = useRef()
  const scroll = useScroll()
  const { viewport } = useThree()
  
  // Animation state
  const animationState = useRef({
    currentShapeIndex: 0,
    nextShapeIndex: 1,
    progress: 0,
    isAnimating: false
  })
  
  // Generate all particle shapes
  const { textures, textureSize, particleCount: actualCount } = useMemo(() => {
    return generateAllShapes(particleCount)
  }, [particleCount])
  
  const shapeNames = useMemo(() => Object.keys(textures), [textures])
  
  // Create geometry and material
  const { geometry, material } = useMemo(() => {
    // Geometry
    const geo = new THREE.BufferGeometry()
    
    // Base positions (not used, but required)
    const positions = new Float32Array(actualCount * 3)
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    
    // Particle UV coordinates for texture sampling
    const particleUvs = new Float32Array(actualCount * 2)
    for (let i = 0; i < actualCount; i++) {
      const i2 = i * 2
      const x = (i % textureSize) / textureSize
      const y = Math.floor(i / textureSize) / textureSize
      particleUvs[i2 + 0] = x
      particleUvs[i2 + 1] = y
    }
    geo.setAttribute('particleUv', new THREE.BufferAttribute(particleUvs, 2))
    
    // Random scale for variation
    const scales = new Float32Array(actualCount)
    for (let i = 0; i < actualCount; i++) {
      scales[i] = 0.5 + Math.random() * 0.5
    }
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    
    // Random values for shader
    const randoms = new Float32Array(actualCount)
    for (let i = 0; i < actualCount; i++) {
      randoms[i] = Math.random()
    }
    geo.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1))
    
    // Material
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uSize: { value: 8.0 },
        uProgress: { value: 0.0 },
        uPositionA: { value: textures[shapeNames[0]] },
        uPositionB: { value: textures[shapeNames[1]] }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
    
    return { geometry: geo, material: mat }
  }, [actualCount, textureSize, textures, shapeNames])
  
  // Morph to next shape
  const morphToShape = (targetIndex) => {
    if (animationState.current.isAnimating) return
    
    const state = animationState.current
    state.isAnimating = true
    state.nextShapeIndex = targetIndex
    
    // Update textures
    material.uniforms.uPositionA.value = textures[shapeNames[state.currentShapeIndex]]
    material.uniforms.uPositionB.value = textures[shapeNames[targetIndex]]
    
    // Play morph sound
    soundManager.playMorphSound()
    
    // Animate progress
    gsap.to(material.uniforms.uProgress, {
      value: 1.0,
      duration: 2.5,
      ease: 'power2.inOut',
      onComplete: () => {
        // Reset for next transition
        state.currentShapeIndex = targetIndex
        material.uniforms.uProgress.value = 0.0
        state.isAnimating = false
      }
    })
  }
  
  // Scroll-based shape transitions
  useFrame((state) => {
    if (!pointsRef.current) return
    
    const { clock } = state
    material.uniforms.uTime.value = clock.elapsedTime
    
    // Get scroll progress
    const scrollProgress = scroll.offset
    
    // Determine which shape based on scroll
    // Split scroll into sections (0-0.2: sphere, 0.2-0.4: logo, etc.)
    const sectionSize = 1.0 / shapeNames.length
    const targetIndex = Math.min(
      Math.floor(scrollProgress / sectionSize),
      shapeNames.length - 1
    )
    
    // Trigger morph when entering new section
    if (targetIndex !== animationState.current.currentShapeIndex && 
        !animationState.current.isAnimating) {
      morphToShape(targetIndex)
    }
    
    // Subtle rotation
    pointsRef.current.rotation.y = clock.elapsedTime * 0.05
  })
  
  // Auto-morph on mount (sphere to logo)
  useEffect(() => {
    const timer = setTimeout(() => {
      morphToShape(2) // Morph to logo
    }, 2000)
    
    return () => clearTimeout(timer)
  }, [])
  
  // Cycle through shapes periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (!animationState.current.isAnimating) {
        const nextIndex = (animationState.current.currentShapeIndex + 1) % shapeNames.length
        morphToShape(nextIndex)
      }
    }, 8000) // Change shape every 8 seconds
    
    return () => clearInterval(interval)
  }, [shapeNames.length])
  
  // Keyboard controls for manual shape morphing
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (animationState.current.isAnimating) return
      
      const key = e.key.toLowerCase()
      let targetIndex = -1
      
      // Number keys 1-8 for shapes
      if (key >= '1' && key <= '8') {
        targetIndex = parseInt(key) - 1
      }
      // Letter shortcuts
      else if (key === 't') targetIndex = shapeNames.indexOf('twitter')
      else if (key === 'l') targetIndex = shapeNames.indexOf('linkedin')
      else if (key === 'm') targetIndex = shapeNames.indexOf('medium')
      else if (key === 's') targetIndex = shapeNames.indexOf('sphere')
      else if (key === 'b') targetIndex = shapeNames.indexOf('box')
      
      if (targetIndex >= 0 && targetIndex < shapeNames.length) {
        morphToShape(targetIndex)
      }
    }
    
    window.addEventListener('keypress', handleKeyPress)
    return () => window.removeEventListener('keypress', handleKeyPress)
  }, [shapeNames])
  
  return (
    <points ref={pointsRef} geometry={geometry} material={material} />
  )
}
