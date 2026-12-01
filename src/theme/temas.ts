import type { Ajustes, IdTema } from '@/data/tipos';

import { colorAccion, espacio, familias, radio } from '@/theme/tokens';

/**
 * Seis temas de la lámina v16.
 * c1 y c2 colorean la interfaz y los efectos del fondo.
 * No llegan al mecha: ese tiene sus colores en la unidad.
 */

export type ColoresTema = {
  id: IdTema;
  nombre: string;
  c1: string;
  c2: string;
  fondo: string;
  panel: string;
  texto: string;
  textoSuave: string;
  textoTenue: string;
  linea: string;
  exito: string;
  aviso: string;
  peligro: string;
  bloqueado: string;
  accionInicio: string;
  accionFin: string;
  sobreAccion: string;
};

const BASE = {
  fondo: '#070B12',
  panel: 'rgba(8, 16, 30, 0.92)',
  texto: '#EAF2FB',
  textoSuave: '#9AADC2',
  textoTenue: '#6E8298',
  exito: '#3DDC97',
  aviso: '#FFB547',
  peligro: '#FF5A3C',
  bloqueado: '#5C6B7C',
  accionInicio: colorAccion.inicio,
  accionFin: colorAccion.fin,
  sobreAccion: colorAccion.texto,
};

function armar(id: IdTema, nombre: string, c1: string, c2: string): ColoresTema {
  return { ...BASE, id, nombre, c1, c2, linea: c1 };
}

export const TEMAS: Record<IdTema, ColoresTema> = {
  visor: armar('visor', 'VISOR', '#7FD8FF', '#FF2E88'),
  hielo: armar('hielo', 'HIELO', '#BFEFFF', '#7FD8FF'),
  ambar: armar('ambar', 'ÁMBAR', '#FFB547', '#FF5A3C'),
  oliva: armar('oliva', 'OLIVA', '#9BC46A', '#E8D27A'),
  violeta: armar('violeta', 'VIOLETA', '#B48CFF', '#FF2E88'),
  oro: armar('oro', 'ORO', '#FFD36B', '#FFFFFF'),
};

export const ORDEN_TEMAS: IdTema[] = ['visor', 'hielo', 'ambar', 'oliva', 'violeta', 'oro'];

const CONTRASTE: ColoresTema = {
  ...TEMAS.visor,
  id: 'visor',
  nombre: 'VISOR',
  c1: '#FFFFFF',
  c2: '#FFFFFF',
  fondo: '#000000',
  panel: '#000000',
  texto: '#FFFFFF',
  textoSuave: '#FFFFFF',
  textoTenue: '#FFFFFF',
  linea: '#FFFFFF',
  exito: '#FFFFFF',
  aviso: '#FFFFFF',
  peligro: '#FFFFFF',
  bloqueado: '#FFFFFF',
};

export type Tema = {
  id: IdTema;
  nombre: string;
  colores: ColoresTema;
  espacio: typeof espacio;
  radio: typeof radio;
  tipo: typeof familias;
  escala: number;
  reducirEfectos: boolean;
  altoContraste: boolean;
  /** Tamaño de letra ya multiplicado por la escala de Ajustes. */
  px: (puntos: number) => number;
};

export function construirTema(temaId: IdTema, ajustes: Ajustes, sistemaReduce: boolean): Tema {
  const base = TEMAS[temaId] ?? TEMAS.visor;
  const escala = Math.min(1.45, Math.max(0.85, ajustes.escalaTexto));
  return {
    id: base.id,
    nombre: base.nombre,
    colores: ajustes.altoContraste ? { ...CONTRASTE, id: base.id, nombre: base.nombre } : base,
    espacio,
    radio,
    tipo: familias,
    escala,
    reducirEfectos: ajustes.reducirEfectos || sistemaReduce,
    altoContraste: ajustes.altoContraste,
    px: (puntos: number) => Math.round(puntos * escala),
  };
}
