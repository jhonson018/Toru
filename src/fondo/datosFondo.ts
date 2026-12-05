import flujoJson from './datos/flujo.json';
import estrellasJson from './datos/estrellas.json';
import matrizJson from './datos/matriz.json';
import planetaJson from './datos/planeta.json';

import type { RolCodigo } from '../tema/temas';

export type LineaCodigo = { t: string; rol: RolCodigo };
export type Estrella = { x: number; y: number; r: number; fill: string; o: number; cruz?: number };
export type Nube = { d: string; o: number };
export type Arco = { d: string; sw: number; o: number };

export const FLUJO = flujoJson as unknown as Record<string, LineaCodigo[]>;
export const ESTRELLAS = estrellasJson as unknown as Record<string, Estrella[]>;
export const MATRIZ = matrizJson as { lado: number; puntos: number[][] };
export const PLANETA = planetaJson as {
  cx: number;
  cy: number;
  r: number;
  nubes: Nube[];
  arcos: Arco[];
};

export const CUBOS = 12;

export function cuboEstrella(x: number, y: number): number {
  const cx = Math.floor(x / 14);
  const cy = Math.floor(y / 14);
  const n = Math.abs((cx * 73856093) ^ (cy * 19349663));
  return n % CUBOS;
}

/** Semilla fija. v16 pide una fase propia por LED y no lista los números. */
export const FASES_LED = [
  0.17, 0.83, 0.41, 0.62, 0.28, 0.91, 0.05, 0.54, 0.73, 0.36, 0.64, 0.22, 0.48,
];

export type Polvo = {
  x: number;
  y: number;
  r: number;
  sube: number;
  fase: number;
  vida0: number;
  c2: boolean;
};

function crearPolvo(): Polvo[] {
  let s = 0x70e016;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  return Array.from({ length: 56 }, () => ({
    x: rnd() * 390,
    y: rnd() * 844,
    r: 0.43 + rnd() * 0.87,
    sube: 43 + rnd() * 76,
    fase: rnd() * Math.PI * 2,
    vida0: rnd(),
    c2: rnd() >= 0.7,
  }));
}

export const POLVO = crearPolvo();
