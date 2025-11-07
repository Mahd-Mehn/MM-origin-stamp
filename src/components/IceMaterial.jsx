import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useEnvironment } from '@react-three/drei'
import * as THREE from 'three'
import vertexShader from '../shaders/ice.vert?raw'
import fragmentShader from '../shaders/ice.frag?raw'

export default function IceMaterial({ 
  color = '#0ea5e9', 
  ior = 1.45,
  chromaticAberration = 0.02,
  thickness = 0.5,
  roughness = 0.1
}) {
  const materialRef = useRef()
  const { camera } = useThree()
  
  // Get environment map
  const envMap = useEnvironment({ preset: 'night' })
  
  // Create shader material
  const material = useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uLightPosition: { value: new THREE.Vector3(10, 10, 10) },
        uCameraPosition: { value: camera.position },
        uEnvMap: { value: envMap },
        uIOR: { value: ior },
        uChromaticAberration: { value: chromaticAberration },
        uThickness: { value: thickness },
        uColor: { value: new THREE.Color(color) },
        uRoughness: { value: roughness }
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    })
    
    return mat
  }, [camera, envMap, ior, chromaticAberration, thickness, roughness, color])
  
  // Update uniforms
  useFrame((state) => {
    if (material) {
      material.uniforms.uTime.value = state.clock.elapsedTime
      material.uniforms.uCameraPosition.value.copy(camera.position)
    }
  })
  
  return <primitive ref={materialRef} object={material} attach="material" />
}
