import type { Ajustes, IdTema } from '@/data/tipos';

import { ORDEN_TEMAS, PALETA, cromoContraste, type Cromo } from '@/theme/paleta';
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

function desdeCromo(cromo: Cromo): ColoresTema {
  return {
    id: cromo.id,
    nombre: cromo.nombre,
    c1: cromo.c1,
    c2: cromo.c2,
    fondo: cromo.fondo,
    panel: cromo.panel,
    texto: cromo.texto,
    textoSuave: cromo.texto2,
    textoTenue: cromo.apagado,
    linea: cromo.linea,
    exito: cromo.verde,
    aviso: cromo.ambar,
    peligro: cromo.rojo,
    bloqueado: cromo.tenue,
    accionInicio: colorAccion.inicio,
    accionFin: colorAccion.fin,
    sobreAccion: colorAccion.texto,
  };
}

/** Los seis temas, ya con los hex de la lámina. Lo leen las pantallas viejas y las nuevas. */
export const TEMAS: Record<IdTema, ColoresTema> = {
  visor: desdeCromo(PALETA.visor),
  hielo: desdeCromo(PALETA.hielo),
  ambar: desdeCromo(PALETA.ambar),
  oliva: desdeCromo(PALETA.oliva),
  violeta: desdeCromo(PALETA.violeta),
  oro: desdeCromo(PALETA.oro),
};

export { ORDEN_TEMAS };

export type Tema = {
  id: IdTema;
  nombre: string;
  colores: ColoresTema;
  /** Tokens completos de la lámina. Las pantallas v16 leen esto, no inventan hex. */
  cromo: Cromo;
  espacio: typeof espacio;
  radio: typeof radio;
  tipo: typeof familias;
  escala: number;
  textoGrande: boolean;
  reducirEfectos: boolean;
  altoContraste: boolean;
  /**
   * Tamaño de letra ya multiplicado por la escala de Ajustes.
   * El rango mínimo y máximo no está definido en v16: se conserva el tope
   * que ya tenía el proyecto (0,85–1,45) para no inventar otro.
   */
  px: (puntos: number) => number;
};

export function construirTema(temaId: IdTema, ajustes: Ajustes, sistemaReduce: boolean): Tema {
  const cromoBase = PALETA[temaId] ?? PALETA.visor;
  const cromo = ajustes.altoContraste ? cromoContraste(cromoBase) : cromoBase;
  const escala = Math.min(1.45, Math.max(0.85, ajustes.escalaTexto));
  return {
    id: cromo.id,
    nombre: cromo.nombre,
    colores: desdeCromo(cromo),
    cromo,
    espacio,
    radio,
    tipo: familias,
    escala,
    textoGrande: ajustes.textoGrande,
    reducirEfectos: ajustes.reducirEfectos || sistemaReduce,
    altoContraste: ajustes.altoContraste,
    px: (puntos: number) => Math.round(puntos * escala),
  };
}
