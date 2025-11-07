uniform float uTime;
uniform vec3 uLightPosition;

varying vec3 vNormal;
varying vec3 vPosition;
varying vec3 vWorldPosition;
varying vec3 vViewPosition;
varying vec3 vLightDirection;
varying vec2 vUv;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  
  // World space position
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  
  // View space position
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vViewPosition = -mvPosition.xyz;
  vPosition = mvPosition.xyz;
  
  // Light direction in view space
  vec4 lightViewPos = viewMatrix * vec4(uLightPosition, 1.0);
  vLightDirection = normalize(lightViewPos.xyz - vPosition);
  
  gl_Position = projectionMatrix * mvPosition;
}
