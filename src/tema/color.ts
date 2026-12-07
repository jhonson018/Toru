/** Pasa #RRGGBB a canales 0–255. */
export function rgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

/** Canales 0–1, para los shaders de Skia. */
export function rgb01(hex: string): [number, number, number] {
  const [r, g, b] = rgb(hex);
  return [r / 255, g / 255, b / 255];
}

export function mezclar(a: string, b: string, t: number): string {
  const pa = rgb(a);
  const pb = rgb(b);
  const u = Math.min(1, Math.max(0, t));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * u));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Degradado de los medidores: magenta → naranja en [0, 0.55]
 * y naranja → amarillo en [0.55, 1]. §3.4 lerp_grad.
 */
export function lerpGrad(u: number, magenta: string, naranja: string, amarillo: string): string {
  if (u <= 0.55) return mezclar(magenta, naranja, u / 0.55);
  return mezclar(naranja, amarillo, (u - 0.55) / 0.45);
}
