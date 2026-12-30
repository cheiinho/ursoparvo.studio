/**
 * Paints the film with the colours of the page. The film has no colour and no
 * background: its upper part is the ink of each drawing, and the lower left
 * quarter, at half the size, says where the bear, the rod and the fish are solid.
 * Whatever is neither stays transparent, so the page itself is the background.
 */

const VERTEX = `
attribute vec2 corner;
varying vec2 at;
void main() {
  at = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

/** Of the rows of the film, two thirds are the ink. */
const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 at;
uniform sampler2D film;
uniform float line;
uniform float fill;
const vec3 yellow = vec3(1.0, 1.0, 80.0 / 255.0);
void main() {
  float ink = smoothstep(0.05, 0.93, texture2D(film, vec2(at.x, at.y * 0.6660)).r);
  float body = smoothstep(0.10, 0.90, texture2D(film, vec2(at.x * 0.4995, 0.6672 + at.y * 0.3322)).r) * fill;
  vec3 black = vec3(10.0 / 255.0) * (1.0 - line);
  vec3 solid = mix(yellow, black, ink);
  vec3 loose = mix(black, yellow, line);
  float alpha = body + (1.0 - body) * ink;
  gl_FragColor = vec4(solid * body + loose * ink * (1.0 - body), alpha);
}`;

export type Ink = {
  /** Paints the picture the film is on. False when there is none, or the canvas was lost. */
  draw: (film: HTMLVideoElement, line: number, fill: number) => boolean;
  /** Paints the last picture again, in other colours. */
  tint: (line: number, fill: number) => void;
};

export function createInk(canvas: HTMLCanvasElement): Ink | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [kind, text] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(kind);
    if (!shader) return null;
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  for (const size of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, size, gl.LINEAR);

  const lineAt = gl.getUniformLocation(program, "line");
  const fillAt = gl.getUniformLocation(program, "fill");
  let painted = false;

  const tint = (line: number, fill: number) => {
    if (!painted || gl.isContextLost()) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(lineAt, line);
    gl.uniform1f(fillAt, fill);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  return {
    tint,
    draw: (film, line, fill) => {
      if (gl.isContextLost() || film.readyState < 2 || !film.videoWidth) return false;
      const height = Math.round((film.videoHeight * 2) / 3);
      if (canvas.width !== film.videoWidth || canvas.height !== height) {
        canvas.width = film.videoWidth;
        canvas.height = height;
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, film);
      painted = true;
      tint(line, fill);
      return true;
    },
  };
}
