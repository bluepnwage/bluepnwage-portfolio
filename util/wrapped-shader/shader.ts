export const vertexShader = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const fragmentShader = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uFrame;
uniform int uStudy;
uniform vec3 uBg;
uniform float uGrain;
uniform float uGrainSize;
uniform float uGrainAnimate;
uniform float uReduced;
uniform float uWarp;
uniform float uScale;
uniform float uDensity;
uniform float uThickness;
uniform float uSplit;
uniform float uIntensity;

out vec4 fragColor;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 warp(vec2 p, float t, float amt) {
  return p + amt * vec2(
    sin(p.y * 2.6 + t * 0.21),
    cos(p.x * 2.2 - t * 0.17)
  );
}

vec3 ramp5(float t, vec3 a, vec3 b, vec3 c, vec3 d, vec3 e) {
  float x = clamp(t, 0.0, 1.0) * 4.0;
  float f = fract(x);
  if (x < 1.0) return mix(a, b, f);
  if (x < 2.0) return mix(b, c, f);
  if (x < 3.0) return mix(c, d, f);
  return mix(d, e, f);
}

vec3 thermal(float t) {
  return ramp5(t,
    vec3(1.00, 0.48, 0.43),
    vec3(0.24, 0.73, 0.33),
    vec3(0.18, 0.38, 1.00),
    vec3(0.35, 0.78, 1.00),
    vec3(0.85, 1.00, 0.96)
  );
}

vec3 violetLime(float t) {
  return ramp5(t,
    vec3(0.72, 0.70, 1.00),
    vec3(0.36, 0.42, 1.00),
    vec3(0.23, 0.63, 1.00),
    vec3(0.49, 0.81, 0.42),
    vec3(0.91, 1.00, 0.69)
  );
}

float chroma(vec2 q, float path, float t) {
  return 0.4 + 0.7 * (0.5 + 0.5 * sin(q.x * 9.0 - path * 14.0 + t * 0.5));
}

float slick(vec2 p, float t) {
  vec2 q = warp(p, t, 0.18 * uWarp);
  float y = q.y + 0.08 * sin(q.x * 3.2 + t * 0.3);
  float k = 4.2 * uThickness;
  float top = exp(-pow((y - 0.72) * k, 2.0));
  float bot = exp(-pow((y + 0.78) * (k * 0.86), 2.0));
  float bands = 0.5 + 0.5 * sin(y * (18.0 * uDensity) + q.x * 2.4 - t * 0.4);
  return clamp(max(top, bot) * (0.35 + 0.75 * bands), 0.0, 1.0);
}

float spiral(vec2 p, float t) {
  vec2 q = p - vec2(0.72, 0.62);
  float r = length(q);
  float a = atan(q.y, q.x);
  float arms = 3.0 * uDensity;
  float twist = 6.0 * uThickness;
  float band = 0.5 + 0.5 * sin(a * arms + log(max(r, 0.001)) * twist - t * 0.35);
  float fall = 1.0 - smoothstep(0.15, 1.35, r);
  return band * fall;
}

float rain(vec2 p, float t) {
  float acc = 0.0;
  float spread = 0.26 / max(uDensity, 0.2);
  float fat = 110.0 * uThickness;
  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    float x0 = -1.05 + fi * spread + 0.07 * sin(fi * 1.7);
    float fall = fract(t * (0.07 + 0.03 * fract(fi * 0.37)) + fi * 0.19);
    float y0 = 1.25 - fall * 2.7;
    vec2 d = p - vec2(x0, y0);
    float along = d.x * 0.35 + d.y * 0.94;
    float across = d.x * 0.94 - d.y * 0.35;
    acc = max(acc, exp(-across * across * fat) * exp(-along * along * 2.4));
  }
  return acc;
}

float snake(vec2 p, float t) {
  vec2 q = warp(p, t, 0.14 * uWarp);
  float path = q.y - 0.45 * sin(q.x * (2.1 * uDensity) + t * 0.25) - 0.12 * sin(q.x * (5.4 * uDensity) - t * 0.4);
  float ribbon = exp(-pow(path * (5.5 * uThickness), 2.0));
  return ribbon * chroma(q, path, t);
}

float sash(vec2 p, float t) {
  vec2 q = warp(p, t, 0.14 * uWarp);
  float d = q.x * 0.72 + q.y * 0.69;
  float n = q.y * 0.72 - q.x * 0.69;
  float path = n - 0.42 * sin(d * (2.1 * uDensity) + t * 0.25) - 0.12 * sin(d * (5.4 * uDensity) - t * 0.4);
  float ribbon = exp(-pow(path * (5.5 * uThickness), 2.0));
  return ribbon * chroma(q, path, t);
}

float pillars(vec2 p, float t) {
  vec2 q = warp(p, t, 0.18 * uWarp);
  float x = q.x + 0.08 * sin(q.y * 3.2 + t * 0.3);
  float k = 4.2 * uThickness;
  float left = exp(-pow((x + 0.78) * (k * 0.86), 2.0));
  float right = exp(-pow((x - 0.72) * k, 2.0));
  float bands = 0.5 + 0.5 * sin(x * (18.0 * uDensity) + q.y * 2.4 - t * 0.4);
  return clamp(max(left, right) * (0.35 + 0.75 * bands), 0.0, 1.0);
}

float braid(vec2 p, float t) {
  vec2 q = warp(p, t, 0.12 * uWarp);
  float a = q.y - 0.36 * sin(q.x * (2.15 * uDensity) + t * 0.26) - 0.08 * sin(q.x * 5.0 - t * 0.33);
  float b = q.y + 0.34 * sin(q.x * (1.95 * uDensity) - t * 0.21) + 0.07 * sin(q.x * 4.6 + t * 0.29);
  float ra = exp(-pow(a * (6.0 * uThickness), 2.0));
  float rb = exp(-pow(b * (6.0 * uThickness), 2.0));
  return max(ra * chroma(q, a, t), rb * chroma(q, b, t + 1.7));
}

float loop(vec2 p, float t) {
  vec2 q = p - vec2(0.06, -0.02);
  float r = length(q);
  float a = atan(q.y, q.x);
  float ring = exp(-pow((r - 0.52) * (7.2 * uThickness), 2.0));
  float twist = 0.5 + 0.5 * sin(a * (5.0 * uDensity) + log(max(r, 0.001)) * 4.0 - t * 0.38);
  return ring * (0.4 + 0.6 * twist);
}

float drift(vec2 p, float t) {
  vec2 q = warp(p, t, 0.07 * uWarp);
  float acc = 0.0;
  float spread = 0.24 / max(uDensity, 0.2);
  float fat = 125.0 * uThickness;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float y0 = -0.62 + fi * spread + 0.04 * sin(t * 0.22 + fi * 1.3);
    float across = (q.y - y0) - 0.22 * q.x;
    acc = max(acc, exp(-across * across * fat));
  }
  return acc;
}

bool isSplit(int s) {
  return s == 14 || s == 25 || s == 33 || s == 38 || s == 41 || s == 42 || s == 43 || s == 44 || s == 45;
}

float field(vec2 p, float t) {
  if (uStudy == 1 || uStudy == 25) return slick(p, t);
  if (uStudy == 3 || uStudy == 33) return spiral(p, t);
  if (uStudy == 4 || uStudy == 38) return rain(p, t);
  if (uStudy == 41) return sash(p, t);
  if (uStudy == 42) return pillars(p, t);
  if (uStudy == 43) return braid(p, t);
  if (uStudy == 44) return loop(p, t);
  if (uStudy == 45) return drift(p, t);
  return snake(p, t);
}

vec3 rgbOf(float r, float g, float b) {
  return vec3(r, g * 0.85, b);
}

vec3 tone(float f, vec2 p, float t) {
  float splitAmt = uSplit;
  if (uStudy == 25 || uStudy == 33 || uStudy == 42 || uStudy == 44) splitAmt *= 0.8;
  if (uStudy == 38 || uStudy == 45) splitAmt *= 0.7;
  if (uStudy == 43) splitAmt *= 0.85;
  vec2 o = vec2(0.05 * splitAmt, 0.02 * splitAmt);
  if (uStudy == 3) return violetLime(f);
  if (uStudy == 14) return rgbOf(snake(p + o, t), snake(p, t), snake(p - o, t));
  if (uStudy == 25) return rgbOf(slick(p + o, t), slick(p, t), slick(p - o, t));
  if (uStudy == 33) return rgbOf(spiral(p + o, t), spiral(p, t), spiral(p - o, t));
  if (uStudy == 38) return rgbOf(rain(p + o, t), rain(p, t), rain(p - o, t));
  if (uStudy == 41) return rgbOf(sash(p + o, t), sash(p, t), sash(p - o, t));
  if (uStudy == 42) return rgbOf(pillars(p + o, t), pillars(p, t), pillars(p - o, t));
  if (uStudy == 43) return rgbOf(braid(p + o, t), braid(p, t), braid(p - o, t));
  if (uStudy == 44) return rgbOf(loop(p + o, t), loop(p, t), loop(p - o, t));
  if (uStudy == 45) return rgbOf(drift(p + o, t), drift(p, t), drift(p - o, t));
  return thermal(f);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * uScale;

  float t = uTime;
  float f = field(p, t);
  float presence = smoothstep(0.04, 0.22, f);
  vec3 color = mix(uBg, tone(f, p, t), clamp(presence * uIntensity, 0.0, 1.0));

  if (isSplit(uStudy)) {
    color = mix(uBg, tone(f, p, t), clamp(0.85 * uIntensity, 0.0, 1.0));
  }

  float grainTime = uReduced > 0.5 || uGrainAnimate < 0.5 ? 0.0 : uFrame;
  vec2 grainUv = floor(gl_FragCoord.xy / max(uGrainSize, 0.5)) + vec2(grainTime, grainTime * 0.37);
  color += (hash(grainUv) - 0.5) * uGrain;

  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
