import { Circle, G, Line, Rect, Svg, Text as TextoSvg } from 'react-native-svg';

import type { Cromo } from '@/theme/paleta';
import { estrellasDe, type IdFondo } from '@/ui/estrellas';
import { usePhi } from '@/ui/fase';

/**
 * Fondo animado de la cabina.
 *
 * Se dibuja en vivo (SVG + la fase de 5 s). Los MP4 del paquete son
 * solo la vista previa: no se usan como fondo.
 *
 * Con «Reducir efectos» se apagan partículas, barrido, destello,
 * paralaje, titileo, el código que se desplaza y los LEDs.
 * Queda la rejilla respirando entre 1,5 % y 4,5 %.
 *
 * Alto contraste no llama a este componente: el lienzo queda en negro.
 */

type Astro = {
  planeta?: [number, number, number];
  luna?: [number, number, number];
  colonia?: { x: number; y: number; rot: number; escala: number };
};

const ASTROS: Partial<Record<IdFondo, Astro>> = {
  '01': {
    planeta: [404, 250, 150],
    luna: [58, 150, 10],
    colonia: { x: 340, y: 664, rot: -24, escala: 0.5 },
  },
  v7: {
    planeta: [404, 250, 150],
    luna: [58, 150, 10],
    colonia: { x: 340, y: 664, rot: -24, escala: 0.5 },
  },
  '02': { planeta: [430, 760, 140] },
  '02b': { planeta: [430, 760, 140] },
  '02c': { planeta: [430, 760, 140] },
  '02d': { planeta: [430, 760, 140] },
  '03': { planeta: [-120, 900, 270], colonia: { x: 338, y: 470, rot: -32, escala: 0.55 } },
  '04': { planeta: [205, 650, 300], luna: [340, 128, 11] },
  '05': { planeta: [404, 120, 90] },
  '06': { planeta: [404, 200, 120] },
  '08': { planeta: [404, 150, 100] },
  '08b': { planeta: [404, 150, 100] },
  '10': { planeta: [404, 160, 110] },
  v8: { planeta: [60, 210, 120] },
  v9: { planeta: [420, 120, 110] },
  v11: { planeta: [40, 140, 90] },
};

const OSCUROS = new Set(['04', '07', '08', '08b', '09', '10', '11']);

function colorCodigo(id: IdFondo, cromo: Cromo): string {
  if (cromo.id !== 'visor') return cromo.flujo;
  if (id === '09b') return '#ADA172';
  if (OSCUROS.has(id)) return '#2F4572';
  return '#5A7BB0';
}

function opacidadMatriz(id: IdFondo): number {
  if (id === '11') return 0.12;
  if (
    ['05', '06', '07', '08', '08b', '09', '09b', '10', 'v8', 'v9', 'v10', 'v11', 'v12'].includes(id)
  ) {
    return 0.2;
  }
  return 0.18;
}

type Polvo = { x: number; y: number; sube: number; r: number; c1: boolean; fase: number };

function semilla(n: number): () => number {
  let s = n;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const POLVO: Polvo[] = (() => {
  const aleatorio = semilla(20261123);
  return Array.from({ length: 56 }, () => ({
    x: aleatorio() * 390,
    y: 80 + aleatorio() * 700,
    sube: 43 + aleatorio() * 76,
    r: 0.43 + aleatorio() * 0.87,
    c1: aleatorio() < 0.7,
    fase: aleatorio(),
  }));
})();

/**
 * La máscara exacta de Matriz_puntos no venía en el paquete (estaba en el SVG).
 * Esta retícula de paso 12 pt es el mismo paso de la spec; el recorte fino queda anotado.
 */
const MATRIZ: [number, number][] = (() => {
  const puntos: [number, number][] = [];
  let n = 0;
  for (let y = 8.2; y < 830 && puntos.length < 666; y += 12) {
    for (let x = 8.2; x < 390 && puntos.length < 666; x += 12) {
      n += 1;
      if ((n * 17) % 10 < 3) puntos.push([x, y]);
    }
  }
  return puntos;
})();

const FASES_LED = [0.12, 0.41, 0.77, 0.23, 0.58, 0.9, 0.33, 0.66, 0.08, 0.51, 0.84, 0.27, 0.63];

function lineasHex(id: string): string[] {
  // El texto exacto de Flujo_codigo vivía en el SVG, que no está en el paquete.
  // El ciclo (12 líneas, paso 9 pt, desplazamiento 108·φ) sí está definido.
  let s = 0;
  for (const ch of id) s = (s * 33 + ch.charCodeAt(0)) >>> 0;
  return Array.from({ length: 12 }, (_, i) => {
    s = (Math.imul(s, 1664525) + 1013904223 + i) >>> 0;
    return (s & 0xffff).toString(16).toUpperCase().padStart(4, '0');
  });
}

const PANTALLAS_HEX = [
  '01',
  '02',
  '02b',
  '02c',
  '02d',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '08b',
  '09',
  '09b',
  '10',
  '11',
  'v7',
  'v8',
  'v9',
  'v10',
  'v11',
  'v12',
] as const;

const HEX: Record<string, string[]> = Object.fromEntries(
  PANTALLAS_HEX.map((pantalla) => [pantalla, lineasHex(pantalla)]),
);

type Props = {
  id: IdFondo;
  cromo: Cromo;
  reducir: boolean;
  destello?: boolean;
};

export function FondoVivo({ id, cromo, reducir, destello }: Props) {
  const phi = usePhi();
  const ondaY = (phi * 1.3 - 0.15) * 844;
  const estrellas = estrellasDe(id);
  const astro = ASTROS[id];
  const dx = reducir ? 0 : 1.6 * Math.sin(Math.PI * 2 * phi);
  const dy = reducir ? 0 : 1.1 * Math.cos(Math.PI * 2 * phi);
  const paralajeX = reducir ? 0 : 3.25 * Math.sin(Math.PI * 2 * phi);
  const paralajeY = reducir ? 0 : 1.6 * Math.sin(Math.PI * 2 * phi + 1);
  const pulso = 0.72 + 0.28 * Math.sin(Math.PI * 2 * phi);
  const respirar = 0.03 + 0.015 * Math.sin(Math.PI * 2 * phi);
  const lineas = HEX[id] ?? lineasHex(id);
  const offsetCodigo = reducir ? 0 : 108 * phi;
  const barridoY = (phi * 1.25 - 0.12) * 844;
  const colorLed = cromo.id === 'oro' ? cromo.c1 : cromo.c2;

  const verticales: number[] = [];
  for (let x = 0; x <= 390; x += 19.5) verticales.push(x);
  const horizontales: number[] = [];
  for (let y = 0; y <= 844; y += 19.5) horizontales.push(y);

  return (
    <Svg
      width={390}
      height={844}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      <Rect x={0} y={0} width={390} height={844} fill={cromo.espacio[1]} />
      <Circle cx={195} cy={338} r={360} fill={cromo.espacio[0]} opacity={0.9} />
      <Circle cx={39} cy={0} r={280} fill={cromo.magenta} opacity={0.16} />
      <Circle cx={390} cy={0} r={260} fill="#36D6FF" opacity={0.12} />

      {verticales.map((x) => (
        <Line
          key={`v${x}`}
          x1={x}
          y1={0}
          x2={x}
          y2={844}
          stroke={cromo.c1}
          strokeWidth={0.65}
          opacity={reducir ? respirar : 0.045}
        />
      ))}
      {horizontales.map((y) => {
        const onda = Math.exp(-(((y - ondaY) / 81) ** 2));
        const op = reducir ? respirar : 0.035 + 0.075 * onda;
        return (
          <Line
            key={`h${y}`}
            x1={0}
            y1={y}
            x2={390}
            y2={y}
            stroke={cromo.c1}
            strokeWidth={0.65}
            opacity={op}
          />
        );
      })}

      <G transform={`translate(${dx} ${dy})`}>
        {estrellas.map((estrella, indice) => {
          const celda = Math.floor(estrella.x / 14) + Math.floor(estrella.y / 14);
          const titileo = reducir ? 1 : 0.6 + 0.4 * Math.sin(Math.PI * 4 * phi + celda);
          return (
            <Circle
              key={`e${indice}`}
              cx={estrella.x}
              cy={estrella.y}
              r={estrella.r}
              fill={estrella.fill}
              opacity={estrella.opacity * titileo}
            />
          );
        })}
      </G>

      {astro?.planeta ? (
        <G transform={`translate(${paralajeX} ${paralajeY})`}>
          <Circle cx={astro.planeta[0]} cy={astro.planeta[1]} r={astro.planeta[2]} fill="#1D4F96" />
          <Circle
            cx={astro.planeta[0] - astro.planeta[2] * 0.25}
            cy={astro.planeta[1] - astro.planeta[2] * 0.2}
            r={astro.planeta[2] * 0.72}
            fill="#4A8EDB"
            opacity={0.85}
          />
          <Circle
            cx={astro.planeta[0]}
            cy={astro.planeta[1]}
            r={astro.planeta[2] + 6}
            stroke="#36D6FF"
            strokeWidth={8}
            fill="none"
            opacity={0.1}
          />
        </G>
      ) : null}
      {astro?.luna ? (
        <G transform={`translate(${paralajeX} ${paralajeY})`}>
          <Circle cx={astro.luna[0]} cy={astro.luna[1]} r={astro.luna[2]} fill="#8A97AE" />
        </G>
      ) : null}
      {astro?.colonia ? (
        <G
          opacity={0.4}
          transform={`translate(${astro.colonia.x + paralajeX} ${astro.colonia.y + paralajeY}) rotate(${astro.colonia.rot}) scale(${astro.colonia.escala})`}
        >
          {/* Forma interna de Colonia_espacial: no definida en el paquete. Silueta de módulos. */}
          <Rect x={-40} y={-8} width={80} height={16} fill={cromo.linea2} />
          <Rect x={-8} y={-28} width={16} height={56} fill={cromo.apagado} />
          <Circle cx={0} cy={0} r={10} fill={cromo.c1} opacity={0.8} />
        </G>
      ) : null}

      <G opacity={opacidadMatriz(id) * (reducir ? 1 : pulso)}>
        {MATRIZ.map(([x, y]) => (
          <Rect key={`m${x}-${y}`} x={x} y={y} width={1.6} height={1.6} fill="#FFFFFF" />
        ))}
      </G>

      <G opacity={reducir ? 1 : pulso}>
        <Rect x={-40} y={780} width={70} height={70} fill="#070F22" transform="rotate(45 10 830)" />
      </G>

      {reducir
        ? null
        : POLVO.map((punto, indice) => {
            const vida = (phi + punto.fase) % 1;
            const op = 0.55 * Math.sin(Math.PI * vida);
            if (op < 0.02) return null;
            return (
              <Circle
                key={`p${indice}`}
                cx={punto.x + Math.sin(vida * Math.PI * 2) * 5.4}
                cy={punto.y - punto.sube * vida}
                r={punto.r}
                fill={punto.c1 ? cromo.c1 : cromo.c2}
                opacity={op}
              />
            );
          })}

      {reducir ? null : (
        <Rect x={0} y={barridoY - 20} width={390} height={40} fill={cromo.c1} opacity={0.07} />
      )}

      <G>
        {lineas.map((texto, indice) => {
          const y = 105.8 + indice * 9 - (offsetCodigo % 108);
          const y2 = y + 108;
          const visibles = [y, y2].filter((linea) => linea > 90 && linea < 736);
          return visibles.map((lineaY) => {
            const borde = Math.min(lineaY - 98, 736 - lineaY);
            const fade = Math.min(1, borde / 36);
            return (
              <TextoCodigo
                key={`${texto}-${lineaY}`}
                x={7}
                y={lineaY}
                fill={colorCodigo(id, cromo)}
                fontSize={5.8}
                opacity={fade}
              >
                {texto}
              </TextoCodigo>
            );
          });
        })}
      </G>

      {Array.from({ length: 13 }, (_, i) => {
        const derecha = i < 9;
        const x = derecha ? 382.4 : 5.4;
        const y = derecha ? 162.5 + 24.9 * i : 704 + 16.3 * (i - 9);
        const k = derecha ? [1, 2, 3, 5][i % 4] : [2, 3][(i - 9) % 2];
        const encendido = !reducir && Math.sin(Math.PI * 2 * (k * phi + FASES_LED[i])) > 0.35;
        return (
          <Rect
            key={`led${i}`}
            x={x}
            y={y}
            width={2.2}
            height={2.2}
            fill={colorLed}
            opacity={encendido ? 0.8 : 0.12}
          />
        );
      })}

      {destello && !reducir ? (
        <G transform="rotate(-30 195 422)">
          <Rect
            x={-80}
            y={(phi * 1.6 - 0.3) * 700 - 200}
            width={560}
            height={28}
            fill={cromo.c1}
            opacity={0.09}
          />
        </G>
      ) : null}

      <Circle cx={195} cy={380} r={520} fill="#000000" opacity={0.28} />
    </Svg>
  );
}

function TextoCodigo({
  x,
  y,
  fill,
  fontSize,
  opacity,
  children,
}: {
  x: number;
  y: number;
  fill: string;
  fontSize: number;
  opacity: number;
  children: string;
}) {
  return (
    <TextoSvg
      x={x}
      y={y}
      fill={fill}
      fontSize={fontSize}
      opacity={opacity}
      fontFamily="ShareTechMono_400Regular"
    >
      {children}
    </TextoSvg>
  );
}
