import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function MouseTrail({ count = 100 }) {
  const pointsRef = useRef()
  const { viewport, pointer } = useThree()
  
  // Trail positions buffer
  const trail = useRef([])
  const targetPosition = useRef(new THREE.Vector3())
  
  // Create geometry
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      // Initialize positions
      positions[i * 3] = 0
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = 0
      
      // Gradient colors (cyan to purple)
      const t = i / count
      colors[i * 3] = 0.2 + t * 0.6  // R
      colors[i * 3 + 1] = 0.6 - t * 0.4  // G
      colors[i * 3 + 2] = 1.0  // B
      
      // Size based on position in trail
      sizes[i] = (1 - t) * 0.5
    }
    
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    
    return geo
  }, [count])
  
  // Create material
  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    })
  }, [])
  
  useFrame(() => {
    if (!pointsRef.current) return
    
    // Update target position from mouse
    targetPosition.current.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      2
    )
    
    // Add current position to trail
    trail.current.unshift({
      x: targetPosition.current.x,
      y: targetPosition.current.y,
      z: targetPosition.current.z
    })
    
    // Limit trail length
    if (trail.current.length > count) {
      trail.current.pop()
    }
    
    // Update geometry positions
    const positions = geometry.attributes.position.array
    for (let i = 0; i < trail.current.length; i++) {
      const point = trail.current[i]
      positions[i * 3] = point.x
      positions[i * 3 + 1] = point.y
      positions[i * 3 + 2] = point.z
    }
    
    geometry.attributes.position.needsUpdate = true
  })
  
  return (
    <points ref={pointsRef} geometry={geometry} material={material} />
  )
}
