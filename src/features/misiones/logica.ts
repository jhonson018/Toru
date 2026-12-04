import { AHORA_DEMO, enSieteDias, fechaLocal, mismoDia } from '@/data/fechas';
import type { BorradorMision, Mision, Objetivo, Prioridad } from '@/data/tipos';

/**
 * Cuentas de las misiones, sin pantalla y sin store.
 * Si la fórmula vive aquí, la tarjeta y el formulario no pueden discrepar.
 */

export type FiltroMision = 'todas' | 'alta' | 'hoy' | 'semana';

export const FILTROS_MISION: { id: FiltroMision; etiqueta: string }[] = [
  { id: 'todas', etiqueta: 'Todas' },
  { id: 'alta', etiqueta: 'Alta' },
  { id: 'hoy', etiqueta: 'Hoy' },
  { id: 'semana', etiqueta: 'Esta semana' },
];

export function objetivosHechos(mision: Mision): number {
  return mision.objetivos.filter((objetivo) => objetivo.hecho).length;
}

/** De 0 a 1. Sale de los checks: no hay un porcentaje guardado aparte. */
export function energia(mision: Mision): number {
  if (mision.objetivos.length === 0) return 0;
  return objetivosHechos(mision) / mision.objetivos.length;
}

export function siguienteObjetivo(mision: Mision): string | null {
  return mision.objetivos.find((objetivo) => !objetivo.hecho)?.titulo ?? null;
}

export function filtrarMisiones(
  misiones: Mision[],
  filtro: FiltroMision,
  ahora = AHORA_DEMO,
): Mision[] {
  const activas = misiones.filter((mision) => mision.estado === 'activa');
  if (filtro === 'alta') return activas.filter((mision) => mision.prioridad === 'alta');
  if (filtro === 'hoy') {
    return activas.filter((mision) => mismoDia(fechaLocal(mision.limite), ahora));
  }
  if (filtro === 'semana') {
    return activas.filter((mision) => enSieteDias(fechaLocal(mision.limite), ahora));
  }
  return activas;
}

export function etiquetaPrioridad(prioridad: Prioridad): string {
  if (prioridad === 'alta') return 'Prioridad alta';
  if (prioridad === 'media') return 'Prioridad media';
  return 'Prioridad baja';
}

const XP_BASE: Record<Prioridad, number> = { alta: 170, media: 190, baja: 120 };

/**
 * Alta + 9 pasos = 350 XP, como la lámina de la misión cerrada.
 * Media + 3 pasos = 250 XP, como el formulario de nueva misión.
 */
export function estimarXp(prioridad: Prioridad, pasos: number): number {
  return XP_BASE[prioridad] + pasos * 20;
}

export function borradorVacio(): BorradorMision {
  return {
    nombre: '',
    objetivo: '',
    prioridad: 'media',
    fecha: '2026-11-30',
    hora: '10:00',
    notas: '',
    subobjetivos: [],
  };
}

export function misionABorrador(mision: Mision): BorradorMision {
  const [fecha, hora] = mision.limite.split('T');
  return {
    nombre: mision.nombre,
    objetivo: mision.objetivo,
    prioridad: mision.prioridad,
    fecha,
    hora: (hora ?? '18:00').slice(0, 5),
    notas: mision.notas,
    subobjetivos: mision.objetivos.map((objetivo) => ({ ...objetivo })),
  };
}

export type ErroresBorrador = Partial<Record<'nombre' | 'objetivo' | 'fecha' | 'hora', string>>;

export function validarBorrador(borrador: BorradorMision): ErroresBorrador {
  const errores: ErroresBorrador = {};
  if (borrador.nombre.trim().length === 0) errores.nombre = 'Ponle un nombre a la misión.';
  else if (borrador.nombre.trim().length > 80) errores.nombre = 'El nombre admite 80 caracteres.';
  if (borrador.objetivo.trim().length === 0) errores.objetivo = 'Escribe el objetivo.';
  else if (borrador.objetivo.trim().length > 280)
    errores.objetivo = 'El objetivo admite 280 caracteres.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(borrador.fecha)) errores.fecha = 'Usa el formato AAAA-MM-DD.';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(borrador.hora))
    errores.hora = 'Usa HH:MM, de 00:00 a 23:59.';
  return errores;
}

export function codigoNuevo(cantidad: number): string {
  return `M-${String(cantidad + 1).padStart(2, '0')}`;
}

let secuencia = 0;

export function nuevoObjetivo(titulo: string): Objetivo {
  secuencia += 1;
  return { id: `obj-${Date.now()}-${secuencia}`, titulo, hecho: false };
}
