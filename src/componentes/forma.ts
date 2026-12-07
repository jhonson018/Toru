/**
 * Chaflanes del diseño. No son esquinas redondeadas.
 * notch corta arriba-izquierda y abajo-derecha.
 * Con pestaña solo si el ancho pasa de 90.
 */
export function trazoNotch(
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

/** Chip: corte de 5 en arriba-izquierda y abajo-derecha. */
export function trazoChip(x: number, y: number, w: number, h: number): string {
  return `M ${x + 5} ${y} H ${x + w} V ${y + h - 5} L ${x + w - 5} ${y + h} H ${x} V ${y + 5} Z`;
}

export type EstadoPieza = 'activo' | 'inactivo' | 'pulsado' | 'deshabilitado';

export function estaHundido(estado: EstadoPieza | undefined, pulsado: boolean): boolean {
  return estado === 'pulsado' || (pulsado && estado !== 'deshabilitado');
}

export function estaMuerto(estado: EstadoPieza | undefined): boolean {
  return estado === 'deshabilitado';
}
