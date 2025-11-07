uniform float uTime;
uniform vec3 uLightPosition;
uniform vec3 uCameraPosition;
uniform samplerCube uEnvMap;
uniform float uIOR; // Index of refraction
uniform float uChromaticAberration;
uniform float uThickness;
uniform vec3 uColor;
uniform float uRoughness;

varying vec3 vNormal;
varying vec3 vPosition;
varying vec3 vWorldPosition;
varying vec3 vViewPosition;
varying vec3 vLightDirection;
varying vec2 vUv;

// Noise function for caustics
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Fresnel effect (Schlick approximation)
float fresnel(vec3 viewDir, vec3 normal, float power) {
  float dotProduct = max(dot(viewDir, normal), 0.0);
  return pow(1.0 - dotProduct, power);
}

// Subsurface scattering approximation
vec3 subsurfaceScattering(vec3 lightDir, vec3 normal, vec3 viewDir, vec3 color, float thickness) {
  float scatter = pow(max(0.0, dot(viewDir, -lightDir)), 2.0) * thickness;
  return color * scatter * 0.5;
}

// Animated caustics
float caustics(vec2 uv, float time) {
  float c = 0.0;
  vec2 p = uv * 4.0;
  
  // Layer 1
  c += snoise(p + vec2(time * 0.3, time * 0.2)) * 0.5;
  
  // Layer 2
  c += snoise(p * 1.5 - vec2(time * 0.2, time * 0.3)) * 0.3;
  
  // Layer 3
  c += snoise(p * 2.0 + vec2(time * 0.1, -time * 0.15)) * 0.2;
  
  return c;
}

void main() {
  vec3 normal = normalize(vNormal);
  vec3 viewDir = normalize(vViewPosition);
  
  // Fresnel for edge glow
  float fresnelTerm = fresnel(viewDir, normal, 3.0);
  
  // Refraction with chromatic aberration
  vec3 refractedR = refract(-viewDir, normal, 1.0 / (uIOR + uChromaticAberration));
  vec3 refractedG = refract(-viewDir, normal, 1.0 / uIOR);
  vec3 refractedB = refract(-viewDir, normal, 1.0 / (uIOR - uChromaticAberration));
  
  // Sample environment map with chromatic aberration
  vec3 refractedColorR = textureCube(uEnvMap, refractedR).rgb;
  vec3 refractedColorG = textureCube(uEnvMap, refractedG).rgb;
  vec3 refractedColorB = textureCube(uEnvMap, refractedB).rgb;
  vec3 refractedColor = vec3(refractedColorR.r, refractedColorG.g, refractedColorB.b);
  
  // Reflection
  vec3 reflected = reflect(-viewDir, normal);
  vec3 reflectedColor = textureCube(uEnvMap, reflected).rgb;
  
  // Mix refraction and reflection based on Fresnel
  vec3 finalColor = mix(refractedColor, reflectedColor, fresnelTerm * 0.8);
  
  // Apply ice color tint
  finalColor = mix(finalColor, uColor, 0.3);
  
  // Subsurface scattering
  vec3 sss = subsurfaceScattering(vLightDirection, normal, viewDir, uColor, uThickness);
  finalColor += sss;
  
  // Animated caustics
  float causticsPattern = caustics(vUv, uTime);
  causticsPattern = smoothstep(0.0, 1.0, causticsPattern);
  vec3 causticsColor = vec3(0.5, 0.8, 1.0) * causticsPattern * 0.3;
  finalColor += causticsColor;
  
  // Edge glow (cyan)
  vec3 edgeGlow = vec3(0.2, 0.6, 1.0) * fresnelTerm * 0.8;
  finalColor += edgeGlow;
  
  // Specular highlight
  vec3 halfVector = normalize(vLightDirection + viewDir);
  float specular = pow(max(dot(normal, halfVector), 0.0), 32.0 / uRoughness);
  finalColor += specular * vec3(1.0) * 0.5;
  
  // Alpha based on Fresnel (more transparent in center, more opaque at edges)
  float alpha = 0.85 + fresnelTerm * 0.15;
  
  gl_FragColor = vec4(finalColor, alpha);
}
