import {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Svg,
  Text as TextoSvg,
} from 'react-native-svg';

import type { Cromo } from '@/theme/paleta';
import { estrellasDe, type IdFondo } from '@/ui/estrellas';
import flujoData from '@/ui/extraido/flujo.json';
import matrizData from '@/ui/extraido/matriz.json';
import { usePhi } from '@/ui/fase';

/**
 * Textos y máscara sacados de los SVG de v16 (grupo Flujo_codigo y Matriz_puntos).
 * El rol sirve para recolorear cuando el tema no es el de esa lámina.
 */
type LineaCodigo = { y: number; t: string; fill: string; rol: number };
const FLUJO = flujoData as Record<string, LineaCodigo[]>;
const MATRIZ = matrizData.d;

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

/** La lámina de origen de cada fondo. Si el tema activo es otro, se remapea el rol. */
const ORIGEN: Partial<Record<IdFondo, Cromo['id']>> = {
  v8: 'hielo',
  v9: 'ambar',
  v10: 'oliva',
  v11: 'violeta',
  v12: 'oro',
};

function colorCodigo(linea: LineaCodigo, cromo: Cromo, id: IdFondo): string {
  if (cromo.id === (ORIGEN[id] ?? 'visor')) return linea.fill;
  if (linea.rol === 3) return cromo.magenta;
  if (linea.rol === 2) return cromo.ambar;
  if (linea.rol === 1) return cromo.flujo;
  return cromo.codigoGris;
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

const FASES_LED = [0.12, 0.41, 0.77, 0.23, 0.58, 0.9, 0.33, 0.66, 0.08, 0.51, 0.84, 0.27, 0.63];

const TRAMA = ['#FF2E88', '#FF456C', '#FF5C50', '#FF7333', '#FF8E30', '#FFAB36', '#FFC83D'];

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
  const lineas = FLUJO[id] ?? FLUJO['01'];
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
          {/* Forma de Colonia_espacial, copiada del SVG de 01. */}
          <Rect
            x={-40}
            y={-6}
            width={80}
            height={12}
            fill="#0B1428"
            stroke="#6F86A8"
            strokeWidth={0.6}
          />
          <Ellipse
            cx={-40}
            cy={0}
            rx={2.5}
            ry={6}
            fill="#0B1428"
            stroke="#6F86A8"
            strokeWidth={0.6}
          />
          <Ellipse
            cx={40}
            cy={0}
            rx={2.5}
            ry={6}
            fill="#1A2A48"
            stroke="#6F86A8"
            strokeWidth={0.6}
          />
          <Path d="M-36 -2H36M-36 2H36" stroke="#36D6FF" strokeWidth={0.5} opacity={0.6} />
          <Path
            d="M-30 -6L-34 -18H-10L-14 -6M-30 6L-34 18H-10L-14 6"
            fill="none"
            stroke="#6F86A8"
            strokeWidth={0.5}
          />
          <Path d="M40 0H54" stroke="#6F86A8" strokeWidth={0.5} />
          <Circle cx={54} cy={0} r={1.4} fill="#FF7A2B" />
        </G>
      ) : null}

      <Path d={MATRIZ} fill="#FFFFFF" opacity={opacidadMatriz(id) * (reducir ? 1 : pulso)} />

      <G opacity={reducir ? 1 : pulso}>
        <Polygon
          points="10,760 80,830 10,900 -60,830"
          fill="#070F22"
          stroke="#1C3360"
          strokeWidth={0.8}
        />
        <Polygon
          points="10,780 60,830 10,880 -40,830"
          fill="#0A162E"
          stroke="#1C3360"
          strokeWidth={0.8}
        />
        <Polygon
          points="10,798 42,830 10,862 -22,830"
          fill="#0E1E3C"
          stroke="#1C3360"
          strokeWidth={0.8}
        />
        <Polygon points="10,816.56 23.44,830 10,843.44 -3.44,830" fill={cromo.accent[1]} />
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
        {lineas.map((linea, indice) => {
          const alto = lineas.length * 9;
          const yBase = linea.y - (offsetCodigo % alto);
          const y = yBase < 90 ? yBase + alto : yBase;
          if (y < 90 || y > 748) return null;
          const borde = Math.min(y - 98, 736 - y);
          const fade = Math.min(1, Math.max(0, borde / 36));
          return (
            <TextoCodigo
              key={`${linea.t}-${indice}`}
              x={7}
              y={y}
              fill={colorCodigo(linea, cromo, id)}
              fontSize={5.8}
              opacity={fade}
            >
              {linea.t}
            </TextoCodigo>
          );
        })}
      </G>

      {Array.from({ length: 74 }, (_, i) => {
        const y = 134.4 + i * 8;
        const largo = i % 5 === 0 ? 7 : 3;
        return (
          <Line
            key={`cinta${i}`}
            x1={388}
            y1={y}
            x2={388 - largo}
            y2={y}
            stroke="#4E6C9E"
            strokeWidth={0.8}
            opacity={0.7}
          />
        );
      })}
      {TRAMA.map((color, i) => (
        <Line
          key={`trama${i}`}
          x1={330 + i * 4}
          y1={821}
          x2={333.5 + i * 4}
          y2={816}
          stroke={color}
          strokeWidth={1.5}
        />
      ))}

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
