/**
 * Trazos de la lámina. Casi nada usa esquinas redondas:
 * el corte (chaflán) es la forma de la cabina.
 *
 * Las fórmulas son las del §3.5. Un cambio aquí se ve en todos los paneles.
 */

export function pathNotch(
  x: number,
  y: number,
  w: number,
  h: number,
  c: number,
  pestana = false,
): string {
  if (pestana && w > 90) {
    return `M ${x + c} ${y} H ${x + w - 36} L ${x + w - 32} ${y + 3} H ${x + w} V ${y + h - c} L ${x + w - c} ${y + h} H ${x} V ${y + c} Z`;
  }
  return `M ${x + c} ${y} H ${x + w} V ${y + h - c} L ${x + w - c} ${y + h} H ${x} V ${y + c} Z`;
}

export function pathChip(x: number, y: number, w: number, h: number): string {
  return `M ${x + 5} ${y} H ${x + w} V ${y + h - 5} L ${x + w - 5} ${y + h} H ${x} V ${y + 5} Z`;
}

/** Cuatro esquinas cortadas (tema ÁMBAR). */
export function pathBisel4(x: number, y: number, w: number, h: number, c: number): string {
  return `M ${x + c} ${y} H ${x + w - c} L ${x + w} ${y + c} V ${y + h - c} L ${x + w - c} ${y + h} H ${x + c} L ${x} ${y + h - c} V ${y + c} Z`;
}

/** Corte arriba-derecha y abajo-izquierda (tema ORO). */
export function pathCutR(x: number, y: number, w: number, h: number, c: number): string {
  return `M ${x} ${y} H ${x + w - c} L ${x + w} ${y + c} V ${y + h} H ${x + c} L ${x} ${y + h - c} Z`;
}

export function pathPanel(
  forma: 'notch' | 'round' | 'bevel4' | 'round2' | 'cutR',
  x: number,
  y: number,
  w: number,
  h: number,
  c: number,
  pestana = false,
): string {
  if (forma === 'bevel4') return pathBisel4(x, y, w, h, c);
  if (forma === 'cutR') return pathCutR(x, y, w, h, c);
  return pathNotch(x, y, w, h, c, pestana);
}

/** Radio de las píldoras y de los temas redondos. El resto de la app no lo usa. */
export function radioTema(forma: 'round' | 'round2', c: number): number {
  return forma === 'round2' ? Math.max(10, c * 1.7) : Math.max(6, c * 1.1);
}

export function smoothstep(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}
