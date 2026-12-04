/**
 * Coordenadas de estrellas del grupo `Estrellas` de cada SVG v16.
 * No hay fórmula: cada pantalla trae su lista en pt.
 */

import e01 from '../../assets/backgrounds/estrellas/01_inicio.json';
import e02 from '../../assets/backgrounds/estrellas/02_misiones.json';
import e02b from '../../assets/backgrounds/estrellas/02b_misiones_carrusel_03.json';
import e02c from '../../assets/backgrounds/estrellas/02c_misiones_carrusel_04.json';
import e02d from '../../assets/backgrounds/estrellas/02d_misiones_carrusel_01.json';
import e03 from '../../assets/backgrounds/estrellas/03_nueva_mision.json';
import e04 from '../../assets/backgrounds/estrellas/04_mision_completada.json';
import e05 from '../../assets/backgrounds/estrellas/05_hangar.json';
import e06 from '../../assets/backgrounds/estrellas/06_unidad_completa.json';
import e07 from '../../assets/backgrounds/estrellas/07_editor_piezas.json';
import e08 from '../../assets/backgrounds/estrellas/08_arsenal.json';
import e08b from '../../assets/backgrounds/estrellas/08b_arsenal_filtro_carmesi.json';
import e09 from '../../assets/backgrounds/estrellas/09_tema_fondo.json';
import e09b from '../../assets/backgrounds/estrellas/09b_tema_vista_previa.json';
import e10 from '../../assets/backgrounds/estrellas/10_perfil.json';
import e11 from '../../assets/backgrounds/estrellas/11_ajustes.json';
import v7 from '../../assets/backgrounds/estrellas/inicio_tema_v7.json';
import v8 from '../../assets/backgrounds/estrellas/inicio_tema_v8.json';
import v9 from '../../assets/backgrounds/estrellas/inicio_tema_v9.json';
import v10 from '../../assets/backgrounds/estrellas/inicio_tema_v10.json';
import v11 from '../../assets/backgrounds/estrellas/inicio_tema_v11.json';
import v12 from '../../assets/backgrounds/estrellas/inicio_tema_v12.json';

export type IdFondo =
  | '01'
  | '02'
  | '02b'
  | '02c'
  | '02d'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '08b'
  | '09'
  | '09b'
  | '10'
  | '11'
  | 'v7'
  | 'v8'
  | 'v9'
  | 'v10'
  | 'v11'
  | 'v12';

export type Estrella = { x: number; y: number; r: number; fill: string; opacity: number };

type Archivo = { estrellas: Estrella[] };

const ARCHIVOS: Record<IdFondo, Archivo> = {
  '01': e01,
  '02': e02,
  '02b': e02b,
  '02c': e02c,
  '02d': e02d,
  '03': e03,
  '04': e04,
  '05': e05,
  '06': e06,
  '07': e07,
  '08': e08,
  '08b': e08b,
  '09': e09,
  '09b': e09b,
  '10': e10,
  '11': e11,
  v7: v7,
  v8: v8,
  v9: v9,
  v10: v10,
  v11: v11,
  v12: v12,
};

/**
 * El JSON trae también el núcleo del reactor y algún cráter (fill que no es color).
 * Esas marcas pertenecen a la interfaz, no al cielo.
 */
export function estrellasDe(id: IdFondo): Estrella[] {
  return ARCHIVOS[id].estrellas.filter(
    (estrella) => estrella.fill.startsWith('#') && estrella.r <= 1.15 && estrella.fill !== '#000',
  );
}
