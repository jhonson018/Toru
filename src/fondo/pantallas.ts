import type { IdTema } from '../tema/temas';

export type IdFondo = 'inicio' | 'misiones' | 'hangar' | 'perfil' | 'catalogo';

type Astro = { cx: number; cy: number; r: number };

type Tunel = {
  cx: number;
  cy: number;
  r0: number;
  opacidad: number;
  clip: { x: number; y: number; w: number; h: number };
};

type Colonia = { x: number; y: number; rot: number; escala: number; opacidad: number };

export type ConfigFondo = {
  estrellas: string;
  codigo: string;
  matriz: number;
  planeta?: Astro;
  luna?: Astro;
  colonia?: Colonia;
  tunel?: Tunel;
  mfd: number;
  destello: boolean;
};

const INICIO: Record<IdTema, ConfigFondo> = {
  visor: {
    estrellas: '01_inicio',
    codigo: '01_inicio',
    matriz: 0.18,
    planeta: { cx: 404, cy: 250, r: 150 },
    luna: { cx: 58, cy: 150, r: 10 },
    colonia: { x: 340, y: 664, rot: -24, escala: 0.5, opacidad: 0.4 },
    tunel: {
      cx: 205,
      cy: 263.5,
      r0: 30.9,
      opacidad: 0.3,
      clip: { x: 34.7, y: 151.7, w: 340.7, h: 243.7 },
    },
    mfd: 1,
    destello: true,
  },
  hielo: {
    estrellas: 'inicio_tema_v8',
    codigo: '01_inicio',
    matriz: 0.2,
    planeta: { cx: 60, cy: 210, r: 120 },
    tunel: {
      cx: 205,
      cy: 300,
      r0: 34.9,
      opacidad: 1,
      clip: { x: 0, y: 40.6, w: 390, h: 518.9 },
    },
    mfd: 1,
    destello: false,
  },
  ambar: {
    estrellas: 'inicio_tema_v9',
    codigo: '01_inicio',
    matriz: 0.2,
    planeta: { cx: 420, cy: 120, r: 110 },
    tunel: {
      cx: 290,
      cy: 380,
      r0: 34.9,
      opacidad: 1,
      clip: { x: 29.2, y: 120.8, w: 360.8, h: 518.4 },
    },
    mfd: 1,
    destello: false,
  },
  oliva: {
    estrellas: 'inicio_tema_v10',
    codigo: '01_inicio',
    matriz: 0.2,
    mfd: 1,
    destello: false,
  },
  violeta: {
    estrellas: 'inicio_tema_v11',
    codigo: '01_inicio',
    matriz: 0.2,
    planeta: { cx: 40, cy: 140, r: 90 },
    tunel: {
      cx: 260,
      cy: 220,
      r0: 29.6,
      opacidad: 1,
      clip: { x: 39.5, y: 0.5, w: 350.5, h: 439.3 },
    },
    mfd: 1,
    destello: false,
  },
  oro: {
    estrellas: 'inicio_tema_v12',
    codigo: '01_inicio',
    matriz: 0.2,
    tunel: {
      cx: 205,
      cy: 300,
      r0: 28.2,
      opacidad: 1,
      clip: { x: 0, y: 90.5, w: 390, h: 419.2 },
    },
    mfd: 1,
    destello: false,
  },
};

const OTRAS: Record<Exclude<IdFondo, 'inicio' | 'catalogo'>, ConfigFondo> = {
  misiones: {
    estrellas: '02_misiones',
    codigo: '02_misiones',
    matriz: 0.18,
    planeta: { cx: 430, cy: 760, r: 140 },
    mfd: 2,
    destello: false,
  },
  hangar: {
    estrellas: '05_hangar',
    codigo: '05_hangar',
    matriz: 0.2,
    planeta: { cx: 404, cy: 120, r: 90 },
    mfd: 5,
    destello: true,
  },
  perfil: {
    estrellas: '10_perfil',
    codigo: '10_perfil',
    matriz: 0.2,
    planeta: { cx: 404, cy: 160, r: 110 },
    mfd: 10,
    destello: false,
  },
};

export function configFondo(pantalla: IdFondo, tema: IdTema): ConfigFondo {
  if (pantalla === 'inicio' || pantalla === 'catalogo') return INICIO[tema];
  return OTRAS[pantalla];
}
