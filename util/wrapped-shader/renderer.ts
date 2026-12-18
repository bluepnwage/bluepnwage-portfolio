import { BG_RGB } from "./bg-rgb";
import { defaultStudyParams, type StudyParams } from "./params";
import { fragmentShader, vertexShader } from "./shader";

const MAX_DPR = 1.25;

type StudyTile = {
  id: number;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  study: number;
  visible: boolean;
  params: StudyParams;
};

type Uniforms = Record<string, WebGLUniformLocation | null>;

type WorkingRenderer = {
  ok: true;
  register: (tile: StudyTile) => void;
  unregister: (id: number) => void;
  setVisible: (id: number, visible: boolean) => void;
  setParams: (id: number, params: StudyParams) => void;
  setStudy: (id: number, study: number) => void;
  setTime: (next: number) => void;
  setClock: (running: boolean) => void;
  setReduced: (next: boolean) => void;
  renderTo: (target: CanvasRenderingContext2D, study: number, params: StudyParams, width: number, height: number) => void;
  destroy: () => void;
};

export type LiquidRenderer = WorkingRenderer | { ok: false; error: string };

export function createRenderer(): LiquidRenderer {
  const glCanvas = document.createElement("canvas");
  const gl = glCanvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    preserveDrawingBuffer: true,
    powerPreference: "low-power"
  });
  if (!gl) return { ok: false, error: "WebGL2 is unavailable in this browser." };

  const program = linkProgram(gl);
  if (typeof program === "string" || program === null) {
    return { ok: false, error: typeof program === "string" ? program : "Could not create the shader program." };
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.useProgram(program);
  gl.clearColor(BG_RGB[0], BG_RGB[1], BG_RGB[2], 1);
  glCanvas.style.cssText = "position:fixed;left:-9999px;top:0;width:8px;height:8px;pointer-events:none;opacity:0";
  document.body.appendChild(glCanvas);

  const loc = uniforms(gl, program);
  const tiles = new Map<number, StudyTile>();
  let raf = 0;
  let last = 0;
  let time = 0;
  let frame = 0;
  let running = true;
  let reduced = false;
  let clock = true;
  let hidden = document.hidden;

  const applyPass = (study: number, params: StudyParams, width: number, height: number) => {
    if (glCanvas.width !== width || glCanvas.height !== height) {
      glCanvas.width = width;
      glCanvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform2f(loc.uResolution, width, height);
    gl.uniform1f(loc.uTime, reduced ? 0 : time * params.speed);
    gl.uniform1f(loc.uFrame, reduced ? 0 : frame);
    gl.uniform1i(loc.uStudy, study);
    gl.uniform3f(loc.uBg, params.bgR, params.bgG, params.bgB);
    gl.uniform1f(loc.uGrain, params.grain);
    gl.uniform1f(loc.uGrainSize, params.grainSize);
    gl.uniform1f(loc.uGrainAnimate, params.grainAnimate ?? 1);
    gl.uniform1f(loc.uReduced, reduced ? 1 : 0);
    gl.uniform1f(loc.uWarp, params.warp);
    gl.uniform1f(loc.uScale, params.scale);
    gl.uniform1f(loc.uDensity, params.density);
    gl.uniform1f(loc.uThickness, params.thickness);
    gl.uniform1f(loc.uSplit, params.split);
    gl.uniform1f(loc.uIntensity, params.intensity);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const drawTile = (tile: StudyTile) => {
    const rect = tile.canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (tile.canvas.width !== width || tile.canvas.height !== height) {
      tile.canvas.width = width;
      tile.canvas.height = height;
    }
    applyPass(tile.study, tile.params ?? defaultStudyParams, width, height);
    tile.ctx.drawImage(glCanvas, 0, 0, width, height);
  };

  const loop = (now: number) => {
    if (!running) return;
    if (last === 0) last = now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduced && clock) {
      time += dt;
      frame = (frame + 1) % 1000;
    }
    if (!hidden) {
      tiles.forEach((tile) => {
        if (tile.visible) drawTile(tile);
      });
    }
    raf = requestAnimationFrame(loop);
  };

  const start = () => {
    if (raf !== 0 || !running) return;
    last = 0;
    raf = requestAnimationFrame(loop);
  };

  const onVisibility = () => {
    hidden = document.hidden;
  };
  document.addEventListener("visibilitychange", onVisibility);
  start();

  return {
    ok: true as const,
    register(tile: StudyTile) {
      tiles.set(tile.id, { ...tile, params: tile.params ?? defaultStudyParams });
      if (tile.visible) drawTile(tiles.get(tile.id)!);
    },
    unregister(id: number) {
      tiles.delete(id);
    },
    setParams(id: number, params: StudyParams) {
      const tile = tiles.get(id);
      if (!tile) return;
      tile.params = params;
    },
    setStudy(id: number, study: number) {
      const tile = tiles.get(id);
      if (!tile) return;
      tile.study = study;
    },
    setTime(next: number) {
      time = next;
    },
    setClock(next: boolean) {
      clock = next;
    },
    setVisible(id: number, visible: boolean) {
      const tile = tiles.get(id);
      if (!tile) return;
      tile.visible = visible;
      if (visible) drawTile(tile);
    },
    setReduced(next: boolean) {
      reduced = next;
      if (reduced) {
        time = 0;
        frame = 0;
      }
    },
    renderTo(target, study, params, width, height) {
      const w = Math.max(1, Math.round(width));
      const h = Math.max(1, Math.round(height));
      const canvas = target.canvas;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      applyPass(study, params, w, h);
      target.drawImage(glCanvas, 0, 0, w, h);
    },
    destroy() {
      running = false;
      if (raf !== 0) cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      glCanvas.remove();
      tiles.clear();
    }
  };
}

function uniforms(gl: WebGL2RenderingContext, program: WebGLProgram) {
  const names = [
    "uResolution",
    "uTime",
    "uFrame",
    "uStudy",
    "uBg",
    "uGrain",
    "uGrainSize",
    "uGrainAnimate",
    "uReduced",
    "uWarp",
    "uScale",
    "uDensity",
    "uThickness",
    "uSplit",
    "uIntensity"
  ] as const;
  return Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) as Uniforms;
}

function linkProgram(gl: WebGL2RenderingContext): WebGLProgram | string | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexShader);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentShader);
  if (vertex.error) return vertex.error;
  if (fragment.error) return fragment.error;
  if (!vertex.shader || !fragment.shader) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertex.shader);
  gl.attachShader(program, fragment.shader);
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);
  gl.deleteShader(vertex.shader);
  gl.deleteShader(fragment.shader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) ?? "Shader program failed to link.";
    gl.deleteProgram(program);
    return log;
  }
  return program;
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return { shader: null, error: "Could not create a shader." };
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const error = gl.getShaderInfoLog(shader) ?? "Shader failed to compile.";
    gl.deleteShader(shader);
    return { shader: null, error };
  }
  return { shader, error: null };
}
