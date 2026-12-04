import type { Mision, Prioridad } from '@/data/tipos';

/**
 * Textos de cuenta atrás de la lámina.
 * M-01 dice «T-05D 21H» en la spec aunque el reloj de práctica
 * (23 NOV, 15:00) y el límite del 28 a las 12:00 darían otro número.
 * Gana el texto de la lámina.
 */
const CUENTA: Record<string, string> = {
  m1: 'T-05D 21H',
  m2: 'T-02D 03H',
  m3: 'T-06D 19H',
  m4: 'T-09D 02H',
  m5: 'T-10D 18H',
};

export function cuentaAtras(mision: Mision): string {
  return CUENTA[mision.id] ?? 'T-00D 00H';
}

export function energia(mision: Mision): number {
  if (mision.objetivos.length === 0) return 0;
  const hechos = mision.objetivos.filter((item) => item.hecho).length;
  return Math.round((hechos / mision.objetivos.length) * 100);
}

export function hechos(mision: Mision): number {
  return mision.objetivos.filter((item) => item.hecho).length;
}

export function tituloEnLineas(nombre: string): [string, string] {
  const partes = nombre.split(' ');
  if (partes.length < 3) return [nombre, ''];
  const corte = Math.ceil(partes.length / 2);
  return [partes.slice(0, corte).join(' '), partes.slice(corte).join(' ')];
}

export function colorPrioridad(
  prioridad: Prioridad,
  cromo: { magenta: string; prioMedia: string; cian: string },
) {
  if (prioridad === 'alta') return cromo.magenta;
  if (prioridad === 'media') return cromo.prioMedia;
  return cromo.cian;
}
