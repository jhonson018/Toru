export const BUCLE_MS = 5000;
export const FPS = 30;

export function smoothstep(t: number): number {
  'worklet';
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

/** Las 71 líneas del SVG dan una vuelta completa en el bucle de 5 s. */
export const PASO_LINEA = 9;
export const LINEAS_CODIGO = 71;
export const ALTO_CODIGO = LINEAS_CODIGO * PASO_LINEA;
export const TOP_CODIGO = 105.8;
export const CLIP_CODIGO = { x: 5, y: 98, w: 24, h: 638 };

export function yCodigo(indice: number, phi: number): number {
  'worklet';
  const y = TOP_CODIGO + indice * PASO_LINEA + ALTO_CODIGO * phi;
  const m = (y - TOP_CODIGO) % ALTO_CODIGO;
  return TOP_CODIGO + (m < 0 ? m + ALTO_CODIGO : m);
}

/** El recorte desvanece 4 líneas (36 pt) arriba y abajo. */
export function fadeCodigo(y: number): number {
  'worklet';
  const arriba = (y - CLIP_CODIGO.y) / 36;
  const abajo = (CLIP_CODIGO.y + CLIP_CODIGO.h - y) / 36;
  return Math.max(0, Math.min(1, arriba, abajo));
}
