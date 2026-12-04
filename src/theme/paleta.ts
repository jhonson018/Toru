import type { IdTema } from '@/data/tipos';

/**
 * Paleta de la lámina v16, un objeto por tema.
 *
 * Un tema solo recolorea la interfaz (fondo, marcos, textos, navegación).
 * Las fotos del mecha no leen estos hex: se pintan tal cual.
 *
 * Los nombres coinciden con la spec (§3.1 y §3.2). Si cambias un hex
 * aquí, cambia en todas las pantallas a la vez.
 */

export type FormaPanel = 'notch' | 'round' | 'bevel4' | 'round2' | 'cutR';
export type EstiloNav = 'muesca' | 'pill';

export type Cromo = {
  id: IdTema;
  nombre: string;
  descripcion: string;
  lamina: string;
  fondo: string;
  panel: string;
  linea: string;
  linea2: string;
  texto: string;
  texto2: string;
  apagado: string;
  tenue: string;
  cian: string;
  cian2: string;
  magenta: string;
  naranja: string;
  amarillo: string;
  verde: string;
  rojo: string;
  ambar: string;
  marino: string;
  prioMedia: string;
  prioBaja: string;
  track: string;
  cabMfd: string;
  chipFondo: string;
  navFondo: string;
  codigoGris: string;
  diaVacio: string;
  bordeBoton: string;
  trama: string;
  flujo: string;
  glass: [string, string, string];
  espacio: [string, string];
  tunel: [string, string, string];
  accent: [string, string, string];
  c1: string;
  c2: string;
  forma: FormaPanel;
  nav: EstiloNav;
};

type Fila = Omit<Cromo, 'id' | 'bordeBoton' | 'trama' | 'diaVacio' | 'prioBaja'>;

function armar(id: IdTema, fila: Fila): Cromo {
  return {
    ...fila,
    id,
    // Estos tres no cambian de tema en la tabla v16 (salvo el tinte del flujo).
    bordeBoton: '#FFE3A8',
    trama: '#4E6C9E',
    diaVacio: '#0A1224',
    prioBaja: fila.cian,
  };
}

export const PALETA: Record<IdTema, Cromo> = {
  visor: armar('visor', {
    nombre: 'VISOR',
    descripcion: 'Cian · magenta',
    lamina: 'v7',
    fondo: '#02040A',
    panel: '#070D1A',
    linea: '#1E2F52',
    linea2: '#2E4A7C',
    texto: '#EDF2FA',
    texto2: '#C9D5E6',
    apagado: '#93A3BE',
    tenue: '#5A6C8E',
    cian: '#7FD8FF',
    cian2: '#3A6FC4',
    magenta: '#FF2E88',
    naranja: '#FF7A2B',
    amarillo: '#FFC83D',
    verde: '#3DF2A6',
    rojo: '#FF3347',
    ambar: '#FF9A3C',
    marino: '#04060D',
    prioMedia: '#FF8A2B',
    track: '#15213A',
    cabMfd: '#0B1A36',
    chipFondo: '#050A14',
    navFondo: '#03060E',
    codigoGris: '#3E5072',
    flujo: '#5A7BB0',
    glass: ['#0D1A34', '#081022', '#040811'],
    espacio: ['#081024', '#010207'],
    tunel: ['#060406', '#17121A', '#2A2430'],
    accent: ['#FF2E88', '#FF7A2B', '#FFC83D'],
    c1: '#7FD8FF',
    c2: '#FF2E88',
    forma: 'notch',
    nav: 'muesca',
  }),
  hielo: armar('hielo', {
    nombre: 'HIELO',
    descripcion: 'Cian-blanco',
    lamina: 'v8',
    fondo: '#040608',
    panel: '#0B1016',
    linea: '#2A3646',
    linea2: '#38687A',
    texto: '#F4F9FB',
    texto2: '#DAE6EB',
    apagado: '#A1B8C0',
    tenue: '#648390',
    cian: '#9DE6F4',
    cian2: '#509EBA',
    magenta: '#2E8AFF',
    naranja: '#A2D1D2',
    amarillo: '#B1D4DA',
    verde: '#46E9C8',
    rojo: '#3375FF',
    ambar: '#B1D7D9',
    marino: '#06080B',
    prioMedia: '#A2D0D2',
    track: '#1D2632',
    cabMfd: '#151F2C',
    chipFondo: '#080C11',
    navFondo: '#05080C',
    codigoGris: '#476672',
    flujo: '#6B9BAC',
    glass: ['#161F2B', '#0E141C', '#070A0E'],
    espacio: ['#0E151E', '#020406'],
    tunel: ['#040506', '#141418', '#27282D'],
    accent: ['#2E8AFF', '#A2D1D2', '#B1D4DA'],
    c1: '#BFEFFF',
    c2: '#7FD8FF',
    forma: 'round',
    nav: 'pill',
  }),
  ambar: armar('ambar', {
    nombre: 'ÁMBAR',
    descripcion: 'Ámbar-rojo',
    lamina: 'v9',
    fondo: '#070504',
    panel: '#130E0B',
    linea: '#3D3028',
    linea2: '#7C662E',
    texto: '#FAF6ED',
    texto2: '#E6DDC9',
    apagado: '#BEB193',
    tenue: '#8E7F5A',
    cian: '#FFCB7F',
    cian2: '#C49B3A',
    magenta: '#FF342E',
    naranja: '#FF702B',
    amarillo: '#FF943D',
    verde: '#AEE946',
    rojo: '#FF5133',
    ambar: '#FF833C',
    marino: '#090706',
    prioMedia: '#FF762B',
    track: '#2B221C',
    cabMfd: '#261B15',
    chipFondo: '#0E0B08',
    navFondo: '#0A0705',
    codigoGris: '#72633E',
    flujo: '#B0965A',
    glass: ['#251B15', '#18120E', '#0C0907'],
    espacio: ['#19130E', '#050302'],
    tunel: ['#060404', '#151512', '#282723'],
    accent: ['#FF342E', '#FF702B', '#FF943D'],
    c1: '#FFB547',
    c2: '#FF5A3C',
    forma: 'bevel4',
    nav: 'muesca',
  }),
  oliva: armar('oliva', {
    nombre: 'OLIVA',
    descripcion: 'Verde militar',
    lamina: 'v10',
    fondo: '#040704',
    panel: '#0B130B',
    linea: '#283D28',
    linea2: '#4D6842',
    texto: '#F2F7F0',
    texto2: '#D5DFD0',
    apagado: '#A4B39E',
    tenue: '#6E8167',
    cian: '#B9DF9F',
    cian2: '#71A25D',
    magenta: '#FF5E2E',
    naranja: '#FF7B2B',
    amarillo: '#FF9D3D',
    verde: '#4FE053',
    rojo: '#FF7933',
    ambar: '#FF8D3C',
    marino: '#060906',
    prioMedia: '#FF802B',
    track: '#1C2B1C',
    cabMfd: '#152615',
    chipFondo: '#080E08',
    navFondo: '#050A06',
    codigoGris: '#52654B',
    flujo: '#7C9B70',
    glass: ['#152515', '#0E180E', '#070C07'],
    espacio: ['#0E190E', '#020503'],
    tunel: ['#060404', '#121513', '#232825'],
    accent: ['#FF5E2E', '#FF7B2B', '#FF9D3D'],
    c1: '#9BC46A',
    c2: '#E8D27A',
    forma: 'notch',
    nav: 'muesca',
  }),
  violeta: armar('violeta', {
    nombre: 'VIOLETA',
    descripcion: 'Violeta-magenta',
    lamina: 'v11',
    fondo: '#060309',
    panel: '#110918',
    linea: '#39234D',
    linea2: '#61367C',
    texto: '#F8F4FB',
    texto2: '#E4D9EB',
    apagado: '#B4A0C1',
    tenue: '#7F6391',
    cian: '#C89AF7',
    cian2: '#914DBE',
    magenta: '#FF2EC1',
    naranja: '#FA3F91',
    amarillo: '#FB5187',
    verde: '#46E9CD',
    rojo: '#FF33AB',
    ambar: '#FB5095',
    marino: '#09050C',
    prioMedia: '#FA3F8C',
    track: '#281936',
    cabMfd: '#210F32',
    chipFondo: '#0D0712',
    navFondo: '#09040D',
    codigoGris: '#624574',
    flujo: '#9369AE',
    glass: ['#211130', '#160B1F', '#0B0510'],
    espacio: ['#170B21', '#040206'],
    tunel: ['#060406', '#181319', '#2D252F'],
    accent: ['#FF2EC1', '#FA3F91', '#FB5187'],
    c1: '#B48CFF',
    c2: '#FF2E88',
    forma: 'round2',
    nav: 'pill',
  }),
  oro: armar('oro', {
    nombre: 'ORO',
    descripcion: 'Oro y blanco',
    lamina: 'v12',
    fondo: '#050507',
    panel: '#0E0E12',
    linea: '#30323B',
    linea2: '#7B703C',
    texto: '#FBF9F4',
    texto2: '#EFECE3',
    apagado: '#C4BEA8',
    tenue: '#928B68',
    cian: '#F3DCAA',
    cian2: '#B9A659',
    magenta: '#FABC42',
    naranja: '#F1C756',
    amarillo: '#F3DE69',
    verde: '#61CE9B',
    rojo: '#FAD347',
    ambar: '#F3D268',
    marino: '#070709',
    prioMedia: '#F1CB56',
    track: '#222329',
    cabMfd: '#1A1C23',
    chipFondo: '#0A0B0D',
    navFondo: '#070709',
    codigoGris: '#746C4A',
    flujo: '#ADA172',
    glass: ['#1B1C23', '#111217', '#09090B'],
    espacio: ['#121318', '#030304'],
    tunel: ['#060504', '#141416', '#272729'],
    accent: ['#FABC42', '#F1C756', '#F3DE69'],
    c1: '#FFD36B',
    c2: '#FFFFFF',
    forma: 'cutR',
    nav: 'muesca',
  }),
};

export const ORDEN_TEMAS: IdTema[] = ['visor', 'hielo', 'ambar', 'oliva', 'violeta', 'oro'];

/** Mezcla magenta → naranja → amarillo. La usan medidores y el calendario. */
export function lerpAcento(cromo: Cromo, u: number): string {
  const t = Math.min(1, Math.max(0, u));
  if (t <= 0.55) return mezclar(cromo.magenta, cromo.naranja, t / 0.55);
  return mezclar(cromo.naranja, cromo.amarillo, (t - 0.55) / 0.45);
}

export function mezclar(a: string, b: string, t: number): string {
  const ca = hex(a);
  const cb = hex(b);
  const u = Math.min(1, Math.max(0, t));
  const n = ca.map((canal, i) => Math.round(canal + (cb[i] - canal) * u));
  return `#${n.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

function hex(color: string): [number, number, number] {
  const limpio = color.replace('#', '');
  return [
    parseInt(limpio.slice(0, 2), 16),
    parseInt(limpio.slice(2, 4), 16),
    parseInt(limpio.slice(4, 6), 16),
  ];
}

/**
 * Alto contraste: la spec pide fondo negro puro y texto blanco.
 * El mecha, que es una imagen, no entra en este remapeo.
 */
export function cromoContraste(base: Cromo): Cromo {
  return {
    ...base,
    fondo: '#000000',
    panel: '#000000',
    linea: '#FFFFFF',
    linea2: '#FFFFFF',
    texto: '#FFFFFF',
    texto2: '#FFFFFF',
    apagado: '#FFFFFF',
    tenue: '#FFFFFF',
    cian: '#FFFFFF',
    cian2: '#FFFFFF',
    navFondo: '#000000',
    chipFondo: '#000000',
    cabMfd: '#000000',
    track: '#222222',
    glass: ['#000000', '#000000', '#000000'],
    espacio: ['#000000', '#000000'],
  };
}
