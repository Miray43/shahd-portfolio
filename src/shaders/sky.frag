precision mediump float;
uniform vec2 res;
uniform float time;
uniform vec2 mouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

// طبقة نجوم بعمق: نقاط ناعمة تلمع ببطء
float stars(vec2 uv, float scale, float speed) {
  uv = uv * scale + vec2(0.0, -time * speed);
  vec2 id = floor(uv), g = fract(uv) - 0.5;
  float h = hash(id);
  if (h < 0.86) return 0.0;
  vec2 o = vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5;
  float d = length(g - o * 0.6);
  float tw = 0.55 + 0.45 * sin(time * (0.6 + h * 1.4) + h * 40.0);
  return (smoothstep(0.07, 0.0, d) + 0.35 * smoothstep(0.28, 0.0, d)) * tw;
}

void main() {
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = (gl_FragCoord.xy - 0.5 * res) / res.y;
  vec3 col = mix(vec3(0.035, 0.060, 0.130), vec3(0.095, 0.160, 0.300), uv.y);

  // شرائط ضوء متموجة: أزرق وذهبي
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float n = noise(vec2(p.x * 1.6 + fi * 9.0, time * 0.07 + fi));
    float y = 0.22 - fi * 0.27 + (n - 0.5) * 0.45 + sin(p.x * 2.2 + time * 0.18 + fi * 2.0) * 0.07;
    float band = exp(-abs(p.y - y) * (9.0 + fi * 3.0));
    vec3 c = i == 1 ? vec3(0.79, 0.64, 0.29) : vec3(0.35, 0.53, 0.80);
    col += c * band * (i == 1 ? 0.17 : 0.26);
  }

  vec2 m = mouse - 0.5;
  col += vec3(0.96, 0.89, 0.66) * stars(p + m * 0.02, 9.0, 0.05) * 0.45;
  col += vec3(0.80, 0.88, 1.00) * stars(p + m * 0.05 + 5.0, 6.0, 0.09) * 0.55;
  col += vec3(0.96, 0.80, 0.42) * stars(p + m * 0.10 + 11.0, 3.5, 0.12) * 0.75;

  col *= 1.0 - 0.35 * dot(p, p) * 0.6;
  gl_FragColor = vec4(col, 1.0);
}
