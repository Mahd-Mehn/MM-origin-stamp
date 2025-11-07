uniform float uTime;
uniform float uPixelRatio;
uniform float uSize;
uniform float uProgress;
uniform sampler2D uPositionA;
uniform sampler2D uPositionB;

attribute vec2 particleUv;
attribute float aScale;
attribute float aRandom;

varying vec3 vColor;
varying float vAlpha;

// Noise function for turbulence
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

void main() {
  // Sample positions from textures
  vec3 posA = texture2D(uPositionA, particleUv).xyz;
  vec3 posB = texture2D(uPositionB, particleUv).xyz;
  
  // Smooth interpolation with easing
  float easedProgress = uProgress * uProgress * (3.0 - 2.0 * uProgress); // smoothstep
  
  // Add turbulence during transition
  float turbulence = (1.0 - abs(uProgress * 2.0 - 1.0)) * 0.3; // peaks at 0.5
  vec3 noise = vec3(
    snoise(posA * 2.0 + uTime * 0.5 + aRandom),
    snoise(posA * 2.0 + uTime * 0.5 + aRandom + 100.0),
    snoise(posA * 2.0 + uTime * 0.5 + aRandom + 200.0)
  ) * turbulence;
  
  // Interpolate between positions
  vec3 finalPosition = mix(posA, posB, easedProgress) + noise;
  
  // Calculate velocity for color
  vec3 velocity = posB - posA;
  float speed = length(velocity) * easedProgress * (1.0 - easedProgress) * 4.0; // peaks during transition
  
  // Color based on speed (cyan to purple gradient)
  vec3 slowColor = vec3(0.2, 0.6, 1.0); // cyan
  vec3 fastColor = vec3(0.8, 0.2, 1.0); // purple
  vColor = mix(slowColor, fastColor, clamp(speed * 2.0, 0.0, 1.0));
  
  // Glow during transition
  float glow = smoothstep(0.0, 0.5, speed) * 2.0;
  vColor += vec3(glow * 0.3);
  
  // Alpha based on transition state
  vAlpha = 0.6 + speed * 0.4;
  
  // Apply position
  vec4 mvPosition = modelViewMatrix * vec4(finalPosition, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  
  // Size attenuation
  float distanceScale = 1.0 / -mvPosition.z;
  gl_PointSize = uSize * aScale * uPixelRatio * distanceScale;
  
  // Fade out small distant particles
  if (gl_PointSize < 1.0) vAlpha *= gl_PointSize;
}
