import { useRef, useState, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { soundManager } from '../utils/soundManager'
import IceMaterial from './IceMaterial'

export default function BlockchainCube({ position = [0, 0, 0] }) {
  const groupRef = useRef()
  const [expanded, setExpanded] = useState(false)
  const [hoveredNode, setHoveredNode] = useState(null)
  
  // Generate cube nodes (3x3x3 = 27 nodes)
  const nodes = useMemo(() => {
    const arr = []
    const spacing = 2
    
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          arr.push({
            id: `${x}_${y}_${z}`,
            position: [x * spacing, y * spacing, z * spacing],
            collapsedPos: [x * 0.3, y * 0.3, z * 0.3],
            connections: [] // Will be populated
          })
        }
      }
    }
    
    // Generate connections (each node connects to nearby nodes)
    arr.forEach((node, i) => {
      arr.forEach((otherNode, j) => {
        if (i !== j) {
          const distance = Math.sqrt(
            Math.pow(node.position[0] - otherNode.position[0], 2) +
            Math.pow(node.position[1] - otherNode.position[1], 2) +
            Math.pow(node.position[2] - otherNode.position[2], 2)
          )
          
          // Connect to nearby nodes only
          if (distance < 3) {
            node.connections.push(j)
          }
        }
      })
    })
    
    return arr
  }, [])
  
  // Toggle expanded state
  const toggleExpand = () => {
    const newState = !expanded
    setExpanded(newState)
    soundManager.playTransitionSound()
    
    // Animate nodes
    nodes.forEach((node, i) => {
      const mesh = groupRef.current?.children[i]
      if (mesh) {
        const targetPos = newState ? node.position : node.collapsedPos
        gsap.to(mesh.position, {
          x: targetPos[0],
          y: targetPos[1],
          z: targetPos[2],
          duration: 1.5,
          ease: 'elastic.out(1, 0.5)',
          delay: i * 0.02
        })
      }
    })
  }
  
  useFrame((state) => {
    if (groupRef.current && !expanded) {
      // Rotate slowly when collapsed
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    }
  })
  
  return (
    <group position={position}>
      <group ref={groupRef}>
        {nodes.map((node, index) => (
          <Node
            key={node.id}
            position={node.collapsedPos}
            index={index}
            onClick={toggleExpand}
            onPointerOver={() => setHoveredNode(index)}
            onPointerOut={() => setHoveredNode(null)}
            isHovered={hoveredNode === index}
            expanded={expanded}
          />
        ))}
      </group>
      
      {/* Connection lines (visible when expanded) */}
      {expanded && (
        <ConnectionLines nodes={nodes} groupRef={groupRef} />
      )}
    </group>
  )
}

function Node({ position, index, onClick, onPointerOver, onPointerOut, isHovered, expanded }) {
  const meshRef = useRef()
  const glowRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      // Pulse animation
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.1
      meshRef.current.scale.setScalar(isHovered ? 1.3 : pulse)
      
      // Glow
      if (glowRef.current) {
        glowRef.current.intensity = isHovered ? 2 : 0.5
      }
    }
  })
  
  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation()
          onClick()
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          onPointerOver()
          soundManager.playHoverSound()
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          onPointerOut()
        }}
      >
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <IceMaterial
          color={isHovered ? '#7c3aed' : '#0ea5e9'}
          ior={1.5}
          chromaticAberration={0.03}
          thickness={0.6}
          roughness={0.1}
        />
      </mesh>
      
      {/* Node number */}
      <mesh position={[0, 0, 0.25]}>
        <planeGeometry args={[0.3, 0.3]} />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={isHovered ? 1 : 0.6}
        />
      </mesh>
      
      {/* Glow */}
      <pointLight 
        ref={glowRef}
        color={isHovered ? '#7c3aed' : '#0ea5e9'}
        intensity={0.5}
        distance={3}
      />
    </group>
  )
}

function ConnectionLines({ nodes, groupRef }) {
  const linesRef = useRef()
  
  const lineSegments = useMemo(() => {
    const segments = []
    
    nodes.forEach((node, i) => {
      node.connections.forEach((connectionIndex) => {
        // Only draw each connection once
        if (i < connectionIndex) {
          segments.push({
            start: node.position,
            end: nodes[connectionIndex].position
          })
        }
      })
    })
    
    return segments
  }, [nodes])
  
  useFrame((state) => {
    if (linesRef.current) {
      // Animate opacity
      linesRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime) * 0.2
    }
  })
  
  return (
    <group>
      {lineSegments.map((segment, i) => (
        <Line
          key={i}
          points={[segment.start, segment.end]}
          color="#0ea5e9"
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}
    </group>
  )
}
