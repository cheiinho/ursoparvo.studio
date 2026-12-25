/**
 * The bear between day and night, drawn in WebGL.
 *
 * By day the fishing is a video. When night falls this takes the frame on
 * screen and carries it, without a cut, to the seated pose, then to sleep, and
 * keeps it breathing. By day again it runs back the same way and hands over to
 * the video, whose first frame is the seated pose.
 *
 * bear.webp: fourteen drawings of the body, from seated to asleep, plus the rod
 * and the river. flow-*.webp: how far each point moves from one drawing to the
 * next (13 tiles), then from the seated pose to every third frame of the video.
 */

/** Sizes in the space of the wide video, 1440 by 810. */
const BOX = { width: 1440, height: 810 };
const VIDEO_FPS = 12;
const FLOW_EVERY = 3;
const FLOW_FRAMES = 51;
const POSES = 13;

/** Seconds along the way from fishing (0) to asleep (END). */
const BRIDGE = 0.55;
const LIE_FROM = 0.35;
const LIE_FOR = 2.35;
const END = LIE_FROM + LIE_FOR;

/** Where the wide box falls in each video, in shares of the video. */
const VIDEO_MAP = {
  desktop: [0, 0, 1, 1],
  mobile: [-312 / 720, 448 / 1280, 1042 / 720, 586 / 1280],
} as const;

export type Shape = keyof typeof VIDEO_MAP;

const VERTEX = `
attribute vec2 corner;
varying vec2 at;
void main() {
  at = vec2(corner.x * 0.5 + 0.5, 0.5 - corner.y * 0.5) * vec2(1440.0, 810.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 at;
uniform sampler2D drawings;
uniform sampler2D flows;
uniform sampler2D fishing;
uniform vec4 map;
uniform float pose;
uniform float bridge;
uniform float tile;
uniform vec3 rod;
uniform float asleep;
uniform float breath;
uniform float ear;
uniform float night;
uniform float time;

const vec2 SHEET = vec2(2400.0, 1712.0);
const vec3 PAPER = vec3(1.0, 1.0, 0.3137);
const vec3 INK = vec3(0.039);

vec2 flow(float index, vec2 share, float reach) {
  vec2 size = vec2(96.0, 54.0);
  vec2 inside = clamp(share * size, vec2(0.5), size - 0.5);
  vec2 cell = vec2(mod(index, 8.0), floor(index / 8.0)) * size;
  vec2 value = texture2D(flows, (cell + inside) / (size * 8.0)).rg;
  return (value * 255.0 - 128.0) / 127.0 * reach;
}

float within(vec2 p, vec2 size) {
  vec2 edge = step(vec2(0.5), p) * step(p, size - 0.5);
  return edge.x * edge.y;
}

vec4 body(float index, vec2 p) {
  vec2 q = p - vec2(360.0, 0.0);
  vec2 cell = vec2(mod(index, 4.0), floor(index / 4.0)) * vec2(600.0, 428.0);
  return texture2D(drawings, (cell + q) / SHEET) * within(q, vec2(600.0, 428.0));
}

vec4 stick(vec2 p) {
  float c = cos(rod.x);
  float s = sin(rod.x);
  vec2 d = p - rod.yz;
  vec2 q = vec2(c * d.x + s * d.y, c * d.y - s * d.x) + vec2(286.0, 172.0);
  return texture2D(drawings, (vec2(1206.0, 1290.0) + q) / SHEET) * within(q, vec2(294.0, 185.0));
}

/* The bear and its rod, in the pixels of the drawings: 960 by 428 */
vec4 bear(vec2 p) {
  vec2 b = p;
  float back = exp(-pow((p.x - 700.0) / 190.0, 2.0));
  float head = exp(-pow((p.x - 455.0) / 90.0, 2.0));
  float rise = clamp((400.0 - p.y) / 240.0, 0.0, 1.2);
  b.y += breath * rise * (back * 8.0 + head * 2.6);
  b.x += breath * rise * (p.x - 700.0) * 0.008;
  vec2 e = p - vec2(503.0, 196.0);
  float near = exp(-dot(e, e) / 700.0);
  b += ear * near * vec2(7.0, 3.0);

  float k = min(floor(pose), 12.0);
  float t = pose - k;
  vec2 f = flow(k, vec2((b.x - 360.0) / 600.0, b.y / 428.0), 32.0);
  vec4 drawn = mix(body(k, b + t * f), body(k + 1.0, b - (1.0 - t) * f), t);
  vec4 r = stick(p);
  return drawn + r * (1.0 - drawn.a);
}

float river(vec2 p) {
  float calm = 1.0 - asleep;
  vec2 q = p - vec2(0.0, 625.0);
  q.y += asleep * (sin(p.x * 0.013 + time * 0.7) * 2.6 + sin(p.x * 0.031 - time * 0.5) * 1.3);
  q.x += asleep * sin(time * 0.33 + p.y * 0.06) * 7.0;
  vec2 share = q / vec2(1440.0, 80.0);
  vec2 size = vec2(1188.0, 66.0);
  float ink = texture2D(drawings, (vec2(1206.0, 1600.0) + share * size) / SHEET).a * within(share * size, size);
  float glint = 0.72 + 0.28 * sin(p.x * 0.02 - time * 0.9 + p.y * 0.2);
  return ink * mix(glint, 1.0, calm);
}

void main() {
  vec2 f = flow(tile, at / vec2(1440.0, 810.0), 96.0);
  vec4 drawn = bear((at - (1.0 - bridge) * f - vec2(205.0, 170.0)) / 1.25);

  float fished = 0.0;
  if (bridge < 1.0) {
    vec2 v = map.xy + (at + bridge * f) / vec2(1440.0, 810.0) * map.zw;
    float inside = step(0.0, v.x) * step(v.x, 1.0) * step(0.0, v.y) * step(v.y, 1.0);
    fished = clamp((0.97 - texture2D(fishing, v).r) / 0.9, 0.0, 1.0) * inside;
    fished *= 1.0 - smoothstep(0.3, 1.0, bridge);
  }
  float ink = max(fished, (drawn.a - drawn.r) * smoothstep(0.0, 0.7, bridge));
  float water = river(at) * bridge;

  vec4 colour = vec4(mix(INK, PAPER, night) * water, water);
  float alpha = drawn.a + ink * (1.0 - drawn.a);
  vec3 bearInk = PAPER * drawn.a * (1.0 - ink) + INK * ink;
  colour = vec4(bearInk, alpha) + colour * (1.0 - alpha);
  gl_FragColor = colour;
}`;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const x = clamp01(value);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const mix = (from: number, to: number, share: number) => from + (to - from) * share;

/** The rod slips from the paw, its tip falls first and settles on the water. */
function rodAt(pose: number): [number, number, number] {
  const slip = ease(pose / 11);
  const fall = clamp01((pose - 0.6) / 7.4);
  const landed = Math.max(0, pose - 8);
  const settle = pose > 8 ? 0.035 * Math.exp(-landed * 0.9) * Math.sin(landed * 2.4) : 0;
  return [
    mix(0.03, -0.615, fall * fall * (3 - 2 * fall)) + settle,
    mix(474.6, 373.3, slip),
    mix(278.1, 400.4, slip),
  ];
}

/** In quickly, out slowly, then a rest: from 0 to 1 and back. */
function breathAt(seconds: number): number {
  const t = (seconds % 4.8) / 4.8;
  if (t < 0.38) return ease(t / 0.38);
  if (t < 0.88) return 1 - ease((t - 0.38) / 0.5);
  return 0;
}

/** Two quick flicks of an ear, now and then. */
function earAt(seconds: number): number {
  const t = seconds % 11;
  if (t < 7 || t > 7.7) return 0;
  return Math.sin(((t - 7) / 0.7) * Math.PI * 2) ** 2 * (1 - (t - 7) / 0.9);
}

function load(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

type Uniform =
  | "drawings" | "flows" | "fishing" | "map" | "pose" | "bridge" | "tile" | "rod"
  | "asleep" | "breath" | "ear" | "night" | "time";

export class Bear {
  /** Seconds along the way, from 0 (fishing) to END (asleep). */
  private along: number;
  private speed = 0;
  private night: number;
  private tile = POSES;
  private clock = 0;
  private sleptAt = 0;
  private breath = 0;
  private ear = 0;
  private readonly uniforms: Record<Uniform, WebGLUniformLocation | null>;
  private readonly fishing: WebGLTexture;

  private constructor(
    private readonly gl: WebGLRenderingContext,
    program: WebGLProgram,
    private readonly shape: Shape,
    dark: boolean,
    drawings: HTMLImageElement,
    flows: HTMLImageElement,
    first: TexImageSource,
  ) {
    this.along = dark ? END : 0;
    this.night = dark ? 1 : 0;
    const at = (name: Uniform) => gl.getUniformLocation(program, name);
    this.uniforms = {
      drawings: at("drawings"), flows: at("flows"), fishing: at("fishing"), map: at("map"),
      pose: at("pose"), bridge: at("bridge"), tile: at("tile"), rod: at("rod"),
      asleep: at("asleep"), breath: at("breath"), ear: at("ear"), night: at("night"), time: at("time"),
    };
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    this.texture(0, drawings, true);
    this.texture(1, flows, false);
    this.fishing = this.texture(2, first, false);
    gl.uniform1i(this.uniforms.drawings, 0);
    gl.uniform1i(this.uniforms.flows, 1);
    gl.uniform1i(this.uniforms.fishing, 2);
    gl.uniform4fv(this.uniforms.map, VIDEO_MAP[shape]);
  }

  /** Null where WebGL or the drawings are not available: the two scenes then simply fade. */
  static async create(canvas: HTMLCanvasElement, shape: Shape, dark: boolean): Promise<Bear | null> {
    const [drawings, flows, first] = await Promise.all([
      load("/hero/bear.webp"),
      load(`/hero/flow-${shape}.webp`),
      load(`/hero/pescar-${shape}-poster.webp`),
    ]);
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "corner");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    return new Bear(gl, program, shape, dark, drawings, flows, first);
  }

  private texture(unit: number, source: TexImageSource, premultiply: boolean): WebGLTexture {
    const { gl } = this;
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    for (const size of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, size, gl.LINEAR);
    return texture;
  }

  /** The bear leaves for the night from the frame of the video on screen. */
  leaveFrom(video: HTMLVideoElement | null) {
    if (this.along > 0 || !video || video.readyState < 2) return;
    const { gl } = this;
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.fishing);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
    const frame = Math.round((video.currentTime * VIDEO_FPS) / FLOW_EVERY);
    this.tile = POSES + Math.min(FLOW_FRAMES - 1, frame);
  }

  /** Far enough from the video frame it left: the way back can end on the first frame. */
  returnTo(first: TexImageSource) {
    if (this.along < BRIDGE) return false;
    const { gl } = this;
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.fishing);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, first);
    this.tile = POSES;
    return true;
  }

  get fishingAgain() {
    return this.along <= 0;
  }

  get resting() {
    return this.along >= END;
  }

  /** Puts the bear at the end of the way, for whoever asked for no motion. */
  settle(dark: boolean) {
    this.along = dark ? END : 0;
    this.night = dark ? 1 : 0;
    this.speed = 0;
  }

  step(seconds: number, dark: boolean) {
    this.clock += seconds;
    // Speed builds up and turns round gently, so a second click never jerks the bear.
    const wanted = dark ? 1 : -1.15;
    this.speed += (wanted - this.speed) * (1 - Math.exp(-seconds * 9));
    this.along = Math.min(END, Math.max(0, this.along + this.speed * seconds));
    this.night = clamp01(this.night + (dark ? seconds : -seconds) / 1.5);
    if (!this.resting) this.sleptAt = this.clock;
    // Followed, not set: waking up in the middle of a breath lets it out first.
    const slept = this.clock - this.sleptAt;
    const follow = 1 - Math.exp(-seconds * 14);
    this.breath += (breathAt(slept) - this.breath) * follow;
    this.ear += (earAt(slept) - this.ear) * follow;
  }

  draw() {
    const { gl, uniforms } = this;
    const { canvas } = gl;
    const pose = POSES * ease((this.along - LIE_FROM) / LIE_FOR);
    const calm = ease((pose - 9) / 4);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uniforms.pose, pose);
    gl.uniform1f(uniforms.bridge, ease(this.along / BRIDGE));
    gl.uniform1f(uniforms.tile, this.tile);
    gl.uniform3fv(uniforms.rod, rodAt(pose));
    gl.uniform1f(uniforms.asleep, calm);
    gl.uniform1f(uniforms.breath, this.breath);
    gl.uniform1f(uniforms.ear, this.ear);
    gl.uniform1f(uniforms.night, ease(this.night));
    gl.uniform1f(uniforms.time, this.clock);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  resize(width: number, ratio: number) {
    const { canvas } = this.gl;
    const wide = Math.min(1600, Math.round(width * ratio));
    if (canvas.width === wide) return;
    canvas.width = wide;
    canvas.height = Math.round((wide * BOX.height) / BOX.width);
  }
}
