varying vec3 vColor;
varying float vAlpha;

void main() {
  // Create circular particle shape
  vec2 uv = gl_PointCoord - 0.5;
  float dist = length(uv);
  
  // Soft edge falloff
  float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
  
  // Inner glow
  float glow = 1.0 - smoothstep(0.0, 0.4, dist);
  vec3 finalColor = vColor + vec3(glow * 0.5);
  
  // Discard fragments outside circle
  if (alpha < 0.01) discard;
  
  // Apply alpha
  alpha *= vAlpha;
  
  gl_FragColor = vec4(finalColor, alpha);
}
