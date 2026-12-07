import pinturas from '../fondo/datos/pinturas.json';

export type IdTema = 'visor' | 'hielo' | 'ambar' | 'oliva' | 'violeta' | 'oro';

export type RolCodigo = 'dim' | 'medio' | 'calido' | 'vivo';

export type Parada = { t: number; c: string; o: number | null };

export type Tema = {
  id: IdTema;
  nombre: string;
  descripcion: string;
  /** v7 y v10 notch · v8 round · v9 bevel4 · v11 round2 · v12 cutR. En las pantallas principales manda notch. */
  formaPanel: 'notch' | 'round' | 'bevel4' | 'round2' | 'cutR';
  /** v8 y v11 usan píldora en el Inicio de ese tema. El resto, barra con muescas. */
  navInicio: 'muescas' | 'pildora';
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
  track: string;
  cabMfd: string;
  chipFondo: string;
  navFondo: string;
  codigoGris: string;
  diaVacio: string;
  bordeBoton: string;
  trama: string;
  c1: string;
  c2: string;
  espacio: [string, string];
  glass: [string, string, string];
  glassOpacidad: [number, number, number];
  tunel: [string, string, string];
  acento: [string, string, string];
  codigo: Record<RolCodigo, string>;
  cinta: string;
  pie: string[];
  rombos: [string, string, string];
  romboTrazo: string;
  hazeM: string;
  hazeMOpacidad: number;
  hazeC: string;
  hazeCOpacidad: number;
  /**
   * Cuerpo del planeta. OLIVA y ORO no lo dibujan en su Inicio,
   * así que aquí queda el de VISOR y `planetaDefinido` es false.
   */
  planetaDefinido: boolean;
  planeta: string[];
  terminador: string;
  nube: string;
  aro: string;
  limbo: string;
  meridiano: string;
  luna: string[];
};

const GLASS_OP: [number, number, number] = [0.95, 0.95, 0.97];

type Base = Omit<
  Tema,
  | 'cinta'
  | 'pie'
  | 'hazeM'
  | 'hazeMOpacidad'
  | 'hazeC'
  | 'hazeCOpacidad'
  | 'planetaDefinido'
  | 'planeta'
  | 'terminador'
  | 'nube'
  | 'aro'
  | 'limbo'
  | 'meridiano'
  | 'luna'
>;

const BASE: Record<IdTema, Base> = {
  visor: {
    id: 'visor',
    nombre: 'VISOR',
    descripcion: 'Cian · magenta',
    formaPanel: 'notch',
    navInicio: 'muescas',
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
    diaVacio: '#0A1224',
    bordeBoton: '#FFE3A8',
    trama: '#4E6C9E',
    c1: '#7FD8FF',
    c2: '#FF2E88',
    espacio: ['#081024', '#010207'],
    glass: ['#0D1A34', '#081022', '#040811'],
    glassOpacidad: GLASS_OP,
    tunel: ['#060406', '#17121A', '#2A2430'],
    acento: ['#FF2E88', '#FF7A2B', '#FFC83D'],
    codigo: { dim: '#2F4572', medio: '#5A7BB0', calido: '#FF9A3C', vivo: '#FF2E88' },
    rombos: ['#070F22', '#0A162E', '#0E1E3C'],
    romboTrazo: '#1C3360',
  },
  hielo: {
    id: 'hielo',
    nombre: 'HIELO',
    descripcion: 'Cian-blanco',
    formaPanel: 'round',
    navInicio: 'pildora',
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
    diaVacio: '#0A1224',
    bordeBoton: '#FFE3A8',
    trama: '#4E6C9E',
    c1: '#BFEFFF',
    c2: '#7FD8FF',
    espacio: ['#0E151E', '#020406'],
    glass: ['#161F2B', '#0E141C', '#070A0E'],
    glassOpacidad: GLASS_OP,
    tunel: ['#040506', '#141418', '#27282D'],
    acento: ['#2E8AFF', '#A2D1D2', '#B1D4DA'],
    codigo: { dim: '#386071', medio: '#6B9BAC', calido: '#B1D7D9', vivo: '#2E8AFF' },
    rombos: ['#0D141C', '#121B26', '#182432'],
    romboTrazo: '#2B3C51',
  },
  ambar: {
    id: 'ambar',
    nombre: 'ÁMBAR',
    descripcion: 'Ámbar-rojo',
    formaPanel: 'bevel4',
    navInicio: 'muescas',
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
    diaVacio: '#0A1224',
    bordeBoton: '#FFE3A8',
    trama: '#4E6C9E',
    c1: '#FFB547',
    c2: '#FF5A3C',
    espacio: ['#19130E', '#050302'],
    glass: ['#251B15', '#18120E', '#0C0907'],
    glassOpacidad: GLASS_OP,
    tunel: ['#060404', '#151512', '#282723'],
    acento: ['#FF342E', '#FF702B', '#FF943D'],
    codigo: { dim: '#725F2F', medio: '#B0965A', calido: '#FF833C', vivo: '#FF342E' },
    rombos: ['#18110D', '#201812', '#2B1F18'],
    romboTrazo: '#46352A',
  },
  oliva: {
    id: 'oliva',
    nombre: 'OLIVA',
    descripcion: 'Verde militar',
    formaPanel: 'notch',
    navInicio: 'muescas',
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
    diaVacio: '#0A1224',
    bordeBoton: '#FFE3A8',
    trama: '#4E6C9E',
    c1: '#9BC46A',
    c2: '#E8D27A',
    espacio: ['#0E190E', '#020503'],
    glass: ['#152515', '#0E180E', '#070C07'],
    glassOpacidad: GLASS_OP,
    tunel: ['#060404', '#121513', '#232825'],
    acento: ['#FF5E2E', '#FF7B2B', '#FF9D3D'],
    codigo: { dim: '#496140', medio: '#7C9B70', calido: '#FF8D3C', vivo: '#FF5E2E' },
    rombos: ['#0D180D', '#122012', '#182B18'],
    romboTrazo: '#2A462A',
  },
  violeta: {
    id: 'violeta',
    nombre: 'VIOLETA',
    descripcion: 'Violeta-magenta',
    formaPanel: 'round2',
    navInicio: 'pildora',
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
    diaVacio: '#0A1224',
    bordeBoton: '#FFE3A8',
    trama: '#4E6C9E',
    c1: '#B48CFF',
    c2: '#FF2E88',
    espacio: ['#170B21', '#040206'],
    glass: ['#211130', '#160B1F', '#0B0510'],
    glassOpacidad: GLASS_OP,
    tunel: ['#060406', '#181319', '#2D252F'],
    acento: ['#FF2EC1', '#FA3F91', '#FB5187'],
    codigo: { dim: '#5C3772', medio: '#9369AE', calido: '#FB5095', vivo: '#FF2EC1' },
    rombos: ['#150A1F', '#1D0E2A', '#261337'],
    romboTrazo: '#3F2359',
  },
  oro: {
    id: 'oro',
    nombre: 'ORO',
    descripcion: 'Oro y blanco',
    formaPanel: 'cutR',
    navInicio: 'muescas',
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
    diaVacio: '#0A1224',
    bordeBoton: '#FFE3A8',
    trama: '#4E6C9E',
    c1: '#FFD36B',
    c2: '#FFFFFF',
    espacio: ['#121318', '#030304'],
    glass: ['#1B1C23', '#111217', '#09090B'],
    glassOpacidad: GLASS_OP,
    tunel: ['#060504', '#141416', '#272729'],
    acento: ['#FABC42', '#F1C756', '#F3DE69'],
    codigo: { dim: '#72683C', medio: '#ADA172', calido: '#F3D268', vivo: '#FABC42' },
    rombos: ['#111116', '#17181E', '#1E2028'],
    romboTrazo: '#343642',
  },
};

function completar(id: IdTema): Tema {
  const base = BASE[id];
  const pintura = pinturas[id];
  const cuerpo = pintura.pg ?? pinturas.visor.pg;
  const terminador = pintura.pt?.[1]?.c ?? pinturas.visor.pt?.[1]?.c ?? '#010207';
  return {
    ...base,
    cinta: pintura.cinta ?? base.trama,
    pie: pintura.pie,
    hazeM: pintura.hazeM?.[0]?.c ?? base.magenta,
    hazeMOpacidad: pintura.hazeM?.[0]?.o ?? 0.16,
    hazeC: pintura.hazeC?.[0]?.c ?? '#36D6FF',
    hazeCOpacidad: pintura.hazeC?.[0]?.o ?? 0.12,
    planetaDefinido: pintura.pg != null,
    planeta: (cuerpo ?? []).map((p) => p.c),
    terminador,
    nube: pintura.nube ?? pinturas.visor.nube ?? '#9FD3FF',
    aro: pintura.aro ?? pinturas.visor.aro ?? '#36D6FF',
    limbo: pintura.limbo ?? pinturas.visor.limbo ?? '#BFEAFF',
    meridiano: pintura.meridiano ?? pinturas.visor.meridiano ?? '#7FD8FF',
    luna: (pintura.luna ?? pinturas.visor.luna ?? []).map((p) => p.c),
  };
}

export const TEMAS: Record<IdTema, Tema> = {
  visor: completar('visor'),
  hielo: completar('hielo'),
  ambar: completar('ambar'),
  oliva: completar('oliva'),
  violeta: completar('violeta'),
  oro: completar('oro'),
};

export const ORDEN_TEMAS: IdTema[] = ['visor', 'hielo', 'ambar', 'oliva', 'violeta', 'oro'];

/** Lienzo de diseño. 1170×2532 px de referencia ÷ 3. */
export const LIENZO = { ancho: 390, alto: 844 } as const;

/** Brillo gaussiano del diseño: σ 1.2 y el grande σ 3. */
export const BRILLO = { normal: 1.2, grande: 3 } as const;

/**
 * `día-vacío` y `borde-botón` no cambian en la tabla de temas.
 * `trama` de la cinta sí cambia: el color sale del SVG de cada tema (`cinta`).
 * El cuerpo del planeta de OLIVA y de ORO no está en v16: su Inicio no lleva planeta.
 */
