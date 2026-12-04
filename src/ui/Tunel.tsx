import { useId, type ReactNode } from 'react';
import { Circle, ClipPath, Defs, G, Path, Rect, Svg } from 'react-native-svg';

import type { Cromo } from '@/theme/paleta';
import { mezclar } from '@/theme/paleta';
import { usePhi } from '@/ui/fase';
import { smoothstep } from '@/ui/geom';

/**
 * Túnel de 10 anillos dentados.
 *
 * Cada anillo tiene posición s = i + φ y radio R = R0 · 1,25^s.
 * En un bucle, cada anillo ocupa el sitio del siguiente: por eso el
 * movimiento no salta al volver a φ = 0.
 *
 * Tipo U: la pantalla lo coloca encima del panel y debajo del mecha.
 * Tipo F: encima del fondo y debajo de toda la interfaz.
 */

export type TunelProps = {
  cx: number;
  cy: number;
  r0: number;
  opacidad: number;
  cromo: Cromo;
  reducir: boolean;
  /** Recorte en pt. Fuera de esta caja el túnel no se dibuja. */
  clip: { x: number; y: number; w: number; h: number };
  agujero?: number;
};

const DIENTES = 36;

function anillo(cx: number, cy: number, radio: number, giro: number): string {
  const exterior: string[] = [];
  const interior: string[] = [];
  const medio = Math.PI / DIENTES;
  for (let k = 0; k < DIENTES * 2; k += 1) {
    const angulo = giro + (k / (DIENTES * 2)) * Math.PI * 2;
    const r = k % 2 === 0 ? radio : radio * 0.9;
    exterior.push(
      `${k === 0 ? 'M' : 'L'} ${cx + Math.cos(angulo) * r} ${cy + Math.sin(angulo) * r}`,
    );
    const anguloInt = giro + medio + (k / (DIENTES * 2)) * Math.PI * 2;
    const ri = k % 2 === 0 ? radio * 0.8 : radio * 0.735;
    interior.push(`${cx + Math.cos(anguloInt) * ri} ${cy + Math.sin(anguloInt) * ri}`);
  }
  interior.reverse();
  return `${exterior.join(' ')} L ${interior.join(' L ')} Z`;
}

function arco(cx: number, cy: number, radio: number, centro: number, ancho: number): string {
  const a0 = centro - ancho;
  const a1 = centro + ancho;
  const x0 = cx + Math.cos(a0) * radio;
  const y0 = cy + Math.sin(a0) * radio;
  const x1 = cx + Math.cos(a1) * radio;
  const y1 = cy + Math.sin(a1) * radio;
  return `M ${x0} ${y0} A ${radio} ${radio} 0 0 1 ${x1} ${y1}`;
}

export function Tunel({ cx, cy, r0, opacidad, cromo, reducir, clip, agujero }: TunelProps) {
  const phi = usePhi();
  const fase = reducir ? 0 : phi;
  const trazos: ReactNode[] = [];

  for (let i = -1; i <= 9; i += 1) {
    const s = i + fase;
    const alpha = smoothstep((s + 1) / 1.3) * (1 - smoothstep((s - 8.3) / 1.7));
    if (alpha < 0.02) continue;
    const radio = r0 * 1.25 ** s;
    const giro = 0.11 * s;
    const pulso = reducir ? 0 : Math.exp(-(((s - (-2.5 + 14 * fase)) / 0.75) ** 2));
    const d = anillo(cx, cy, radio, giro);
    const opTrazo = opacidad * alpha;
    trazos.push(
      <Path
        key={`cuerpo-${i}`}
        d={d}
        fill={cromo.tunel[1]}
        opacity={opacidad * alpha * 0.85}
        stroke={cromo.rojo}
        strokeWidth={1}
        strokeOpacity={0.5 * opTrazo * (0.55 + 0.45 * (reducir ? 0 : 0.5 + pulso * 0.5))}
      />,
    );
    if (!reducir) {
      const colorLuz = mezclar(cromo.rojo, '#FFFFFF', 0.55);
      for (let h = 0; h < 3; h += 1) {
        const angulo = Math.PI * 2 * (fase + h / 3) + Math.PI * 2 * 0.37 * s;
        trazos.push(
          <Path
            key={`luz-${i}-${h}`}
            d={arco(cx, cy, radio * 0.76, angulo, 0.28)}
            stroke={colorLuz}
            strokeWidth={2.5}
            fill="none"
            opacity={Math.min(1, 3.2 * opacidad) * 0.8 * alpha}
          />,
        );
      }
    }
  }

  const id = useId().replace(/:/g, '');

  return (
    <Svg
      width={390}
      height={844}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      <Defs>
        <ClipPath id={id}>
          <Rect x={clip.x} y={clip.y} width={clip.w} height={clip.h} />
        </ClipPath>
      </Defs>
      <G clipPath={`url(#${id})`}>
        {trazos}
        {agujero ? <Circle cx={cx} cy={cy} r={agujero} fill={cromo.fondo} /> : null}
      </G>
    </Svg>
  );
}
