import * as THREE from 'three'

/**
 * Generate particle positions in a sphere
 */
export function generateSphere(count, radius = 5) {
  const positions = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    
    // Fibonacci sphere distribution for even spacing
    const phi = Math.acos(-1 + (2 * i) / count)
    const theta = Math.sqrt(count * Math.PI) * phi
    
    const x = Math.cos(theta) * Math.sin(phi) * radius
    const y = Math.sin(theta) * Math.sin(phi) * radius
    const z = Math.cos(phi) * radius
    
    positions[i3 + 0] = x
    positions[i3 + 1] = y
    positions[i3 + 2] = z
  }
  
  return positions
}

/**
 * Generate particle positions in a cube/box shape
 */
export function generateBox(count, size = 5) {
  const positions = new Float32Array(count * 3)
  const half = size / 2
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    
    // Distribute on surface of cube
    const face = Math.floor(Math.random() * 6)
    let x, y, z
    
    switch(face) {
      case 0: // front
        x = (Math.random() - 0.5) * size
        y = (Math.random() - 0.5) * size
        z = half
        break
      case 1: // back
        x = (Math.random() - 0.5) * size
        y = (Math.random() - 0.5) * size
        z = -half
        break
      case 2: // top
        x = (Math.random() - 0.5) * size
        y = half
        z = (Math.random() - 0.5) * size
        break
      case 3: // bottom
        x = (Math.random() - 0.5) * size
        y = -half
        z = (Math.random() - 0.5) * size
        break
      case 4: // right
        x = half
        y = (Math.random() - 0.5) * size
        z = (Math.random() - 0.5) * size
        break
      case 5: // left
        x = -half
        y = (Math.random() - 0.5) * size
        z = (Math.random() - 0.5) * size
        break
    }
    
    positions[i3 + 0] = x
    positions[i3 + 1] = y
    positions[i3 + 2] = z
  }
  
  return positions
}

/**
 * Generate OriginStamp logo shape (stylized seal/badge)
 */
export function generateLogo(count, size = 5) {
  const positions = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    const t = i / count
    
    // Create a seal/badge shape with outer ring and inner elements
    const layer = Math.random()
    
    if (layer < 0.4) {
      // Outer ring
      const angle = t * Math.PI * 2 * 3 + Math.random() * 0.2
      const radius = size * 0.8 + Math.random() * size * 0.15
      const height = (Math.random() - 0.5) * size * 0.3
      
      positions[i3 + 0] = Math.cos(angle) * radius
      positions[i3 + 1] = height
      positions[i3 + 2] = Math.sin(angle) * radius
      
    } else if (layer < 0.7) {
      // Inner verification symbol (checkmark-like)
      const segment = Math.random()
      let x, y, z
      
      if (segment < 0.5) {
        // Short stroke
        const t2 = segment * 2
        x = -size * 0.3 + t2 * size * 0.3
        y = -size * 0.2 + t2 * size * 0.2
        z = (Math.random() - 0.5) * size * 0.2
      } else {
        // Long stroke
        const t2 = (segment - 0.5) * 2
        x = -size * 0.05 + t2 * size * 0.5
        y = size * 0.05 - t2 * size * 0.6
        z = (Math.random() - 0.5) * size * 0.2
      }
      
      positions[i3 + 0] = x
      positions[i3 + 1] = y
      positions[i3 + 2] = z
      
    } else {
      // Scattered authenticity elements
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * size * 0.5
      
      positions[i3 + 0] = Math.cos(angle) * radius
      positions[i3 + 1] = (Math.random() - 0.5) * size * 0.4
      positions[i3 + 2] = Math.sin(angle) * radius
    }
  }
  
  return positions
}

/**
 * Generate verification blocks formation
 */
export function generateVerificationBlocks(count, size = 5) {
  const positions = new Float32Array(count * 3)
  const numBlocks = 8
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    const blockIndex = Math.floor(Math.random() * numBlocks)
    const angle = (blockIndex / numBlocks) * Math.PI * 2
    const radius = size * 1.2
    
    // Position of this block
    const blockX = Math.cos(angle) * radius
    const blockZ = Math.sin(angle) * radius
    
    // Scatter particles around block position
    const offsetX = (Math.random() - 0.5) * size * 0.4
    const offsetY = (Math.random() - 0.5) * size * 0.4
    const offsetZ = (Math.random() - 0.5) * size * 0.4
    
    positions[i3 + 0] = blockX + offsetX
    positions[i3 + 1] = offsetY
    positions[i3 + 2] = blockZ + offsetZ
  }
  
  return positions
}

/**
 * Generate data stream/flow pattern
 */
export function generateDataStream(count, size = 5) {
  const positions = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    const t = i / count
    
    // Spiral stream
    const angle = t * Math.PI * 8
    const radius = size * 0.5 * (1 - t)
    const height = (t - 0.5) * size * 2
    
    // Add some randomness
    const noise = (Math.random() - 0.5) * size * 0.2
    
    positions[i3 + 0] = Math.cos(angle) * radius + noise
    positions[i3 + 1] = height
    positions[i3 + 2] = Math.sin(angle) * radius + noise
  }
  
  return positions
}

/**
 * Convert positions array to texture for GPU sampling
 */
export function positionsToTexture(positions, size) {
  const data = new Float32Array(size * size * 4)
  
  for (let i = 0; i < size * size; i++) {
    const i3 = i * 3
    const i4 = i * 4
    
    if (i3 < positions.length) {
      data[i4 + 0] = positions[i3 + 0]
      data[i4 + 1] = positions[i3 + 1]
      data[i4 + 2] = positions[i3 + 2]
      data[i4 + 3] = 1.0
    } else {
      data[i4 + 0] = 0
      data[i4 + 1] = 0
      data[i4 + 2] = 0
      data[i4 + 3] = 0
    }
  }
  
  const texture = new THREE.DataTexture(
    data,
    size,
    size,
    THREE.RGBAFormat,
    THREE.FloatType
  )
  texture.needsUpdate = true
  
  return texture
}

/**
 * Generate Twitter logo shape
 */
export function generateTwitter(count, size = 5) {
  const positions = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    const t = i / count
    
    // Twitter bird silhouette
    const layer = Math.random()
    
    if (layer < 0.4) {
      // Body (circle)
      const angle = t * Math.PI * 2
      const radius = size * 0.4 + Math.random() * size * 0.15
      positions[i3 + 0] = Math.cos(angle) * radius
      positions[i3 + 1] = Math.sin(angle) * radius * 0.8
      positions[i3 + 2] = (Math.random() - 0.5) * size * 0.2
    } else if (layer < 0.7) {
      // Wing
      const t2 = (layer - 0.4) / 0.3
      positions[i3 + 0] = -size * 0.3 + t2 * size * 0.8
      positions[i3 + 1] = size * 0.2 + t2 * size * 0.5
      positions[i3 + 2] = (Math.random() - 0.5) * size * 0.2
    } else {
      // Tail
      const t2 = (layer - 0.7) / 0.3
      positions[i3 + 0] = size * 0.3 - t2 * size * 0.4
      positions[i3 + 1] = -size * 0.3
      positions[i3 + 2] = (Math.random() - 0.5) * size * 0.2
    }
  }
  
  return positions
}

/**
 * Generate LinkedIn logo shape
 */
export function generateLinkedIn(count, size = 5) {
  const positions = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    const segment = Math.random()
    
    if (segment < 0.5) {
      // "in" square background
      const x = (Math.random() - 0.5) * size * 0.8
      const y = (Math.random() - 0.5) * size * 0.8
      positions[i3 + 0] = x
      positions[i3 + 1] = y
      positions[i3 + 2] = (Math.random() - 0.5) * size * 0.2
    } else {
      // Corner detail
      const corner = Math.floor(Math.random() * 4)
      const offsetX = corner % 2 === 0 ? -size * 0.4 : size * 0.4
      const offsetY = corner < 2 ? size * 0.4 : -size * 0.4
      positions[i3 + 0] = offsetX + (Math.random() - 0.5) * size * 0.1
      positions[i3 + 1] = offsetY + (Math.random() - 0.5) * size * 0.1
      positions[i3 + 2] = (Math.random() - 0.5) * size * 0.2
    }
  }
  
  return positions
}

/**
 * Generate Medium logo shape
 */
export function generateMedium(count, size = 5) {
  const positions = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    const section = Math.random()
    
    // Three overlapping circles (M logo)
    let circleIndex
    if (section < 0.33) circleIndex = 0
    else if (section < 0.66) circleIndex = 1
    else circleIndex = 2
    
    const angle = Math.random() * Math.PI * 2
    const radius = (Math.random() * 0.5 + 0.5) * size * 0.35
    
    const centerX = (circleIndex - 1) * size * 0.3
    
    positions[i3 + 0] = centerX + Math.cos(angle) * radius
    positions[i3 + 1] = Math.sin(angle) * radius
    positions[i3 + 2] = (Math.random() - 0.5) * size * 0.2
  }
  
  return positions
}

/**
 * Generate all shapes for morphing
 */
export function generateAllShapes(particleCount) {
  const textureSize = Math.ceil(Math.sqrt(particleCount))
  const actualCount = textureSize * textureSize
  
  const shapes = {
    sphere: generateSphere(actualCount, 5),
    box: generateBox(actualCount, 5),
    logo: generateLogo(actualCount, 5),
    blocks: generateVerificationBlocks(actualCount, 5),
    stream: generateDataStream(actualCount, 5),
    twitter: generateTwitter(actualCount, 5),
    linkedin: generateLinkedIn(actualCount, 5),
    medium: generateMedium(actualCount, 5)
  }
  
  // Convert to textures
  const textures = {}
  for (const [name, positions] of Object.entries(shapes)) {
    textures[name] = positionsToTexture(positions, textureSize)
  }
  
  return {
    shapes,
    textures,
    textureSize,
    particleCount: actualCount
  }
}
