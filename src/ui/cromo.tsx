import { useId, useState } from 'react';
import { Pressable, View } from 'react-native';
import { router, type Href } from 'expo-router';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Pattern,
  Rect,
  Stop,
} from 'react-native-svg';

import { tocar } from '@/feedback/retro';
import type { Cromo, FormaPanel } from '@/theme/paleta';
import { lerpAcento } from '@/theme/paleta';
import { Linea } from '@/ui/Linea';
import { pathChip, pathPanel } from '@/ui/geom';

/**
 * Piezas que se repiten en las 16 pantallas: panel, chip, medidor,
 * dial, botones y la barra de abajo.
 *
 * Pulsado (v16.1): el control baja 1 pt y la sombra se acorta.
 * Deshabilitado: opacidad 0,70, sin brillo y sin háptica.
 */

function clave(prefijo: string, id: string) {
  return `${prefijo}${id.replace(/:/g, '')}`;
}

type PanelProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  cromo: Cromo;
  borde?: string;
  corte?: number;
  pestana?: boolean;
  hi?: boolean;
  forma?: FormaPanel;
  hundido?: boolean;
};

export function Panel({
  x,
  y,
  w,
  h,
  cromo,
  borde,
  corte = 8,
  pestana = false,
  hi = false,
  forma = 'notch',
  hundido = false,
}: PanelProps) {
  const id = clave('p', useId());
  const scan = clave('s', useId());
  const d = pathPanel(forma, x, y, w, h, corte, pestana);
  const sombra = hundido ? 1 : 3;
  const colorBorde = borde ?? cromo.linea;

  return (
    <Svg
      width={390}
      height={844}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={cromo.glass[0]} stopOpacity={0.95} />
          <Stop offset="0.35" stopColor={cromo.glass[1]} stopOpacity={0.95} />
          <Stop offset="1" stopColor={cromo.glass[2]} stopOpacity={0.97} />
        </LinearGradient>
        <LinearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={cromo.accent[0]} />
          <Stop offset="0.6" stopColor={cromo.accent[1]} />
          <Stop offset="1" stopColor={cromo.accent[2]} />
        </LinearGradient>
        <Pattern id={scan} width={8} height={3} patternUnits="userSpaceOnUse">
          <Rect width={8} height={1} fill="#9FD3FF" opacity={0.06} />
        </Pattern>
      </Defs>
      <Path d={d} fill="#000000" opacity={0.55} transform={`translate(${sombra} ${sombra})`} />
      <Path
        d={d}
        fill="none"
        stroke={cromo.linea2}
        strokeWidth={0.5}
        opacity={0.45}
        transform="translate(-2 -2)"
      />
      <Path d={d} fill={`url(#${id})`} stroke={colorBorde} strokeWidth={1} />
      <Path d={d} fill={`url(#${scan})`} />
      <Line
        x1={x + corte + 2}
        y1={y + 1}
        x2={x + w - 38}
        y2={y + 1}
        stroke="#FFFFFF"
        strokeWidth={1}
        opacity={0.1}
      />
      {hi ? (
        <Rect x={x + corte} y={y - 0.75} width={w * 0.42} height={1.5} fill={`url(#${id}h)`} />
      ) : null}
    </Svg>
  );
}

type ChipProps = {
  x: number;
  y: number;
  w: number;
  h?: number;
  texto: string;
  cromo: Cromo;
  relleno?: boolean;
  color?: string;
  tam?: number;
  onPress?: () => void;
  activo?: boolean;
};

export function Chip({
  x,
  y,
  w,
  h = 18,
  texto,
  cromo,
  relleno = false,
  color,
  tam = 8.5,
  onPress,
  activo = false,
}: ChipProps) {
  const tinte = color ?? (activo || relleno ? cromo.cian : cromo.tenue);
  const [hundido, setHundido] = useState(false);
  const d = pathChip(x, y + (hundido ? 1 : 0), w, h);

  return (
    <>
      <Svg
        width={390}
        height={844}
        pointerEvents="none"
        style={{ position: 'absolute', left: 0, top: 0 }}
      >
        <Path
          d={d}
          fill={relleno ? tinte : cromo.chipFondo}
          opacity={relleno ? 0.95 : 0.85}
          stroke={relleno ? 'none' : tinte}
          strokeWidth={relleno ? 0 : 1}
        />
      </Svg>
      <Pressable
        accessibilityRole="button"
        onPressIn={() => setHundido(true)}
        onPressOut={() => setHundido(false)}
        onPress={() => {
          tocar('toque');
          onPress?.();
        }}
        style={{ position: 'absolute', left: x, top: y, width: w, height: h }}
      />
      <Linea
        x={x + w / 2}
        y={y + h / 2 + tam * 0.36 + (hundido ? 1 : 0)}
        familia="B700"
        tam={tam}
        color={relleno ? cromo.marino : tinte}
        ls={1}
        align="middle"
        ancho={w}
      >
        {texto}
      </Linea>
    </>
  );
}

type MedidorProps = {
  x: number;
  y: number;
  n: number;
  ancho: number;
  alto: number;
  pct: number;
  cromo: Cromo;
};

export function Medidor({ x, y, n, ancho, alto, pct, cromo }: MedidorProps) {
  const encendidos = Math.round((pct / 100) * n);
  const seg = (ancho - (n - 1) * 2) / n;
  return (
    <Svg
      width={390}
      height={844}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      {Array.from({ length: n }, (_, i) => {
        const on = i < encendidos;
        const ultimo = on && i === encendidos - 1;
        return (
          <Rect
            key={i}
            x={x + i * (seg + 2)}
            y={y}
            width={seg}
            height={alto}
            fill={on ? lerpAcento(cromo, n === 1 ? 1 : i / (n - 1)) : cromo.track}
            opacity={ultimo ? 1 : 0.95}
            stroke={ultimo ? lerpAcento(cromo, n === 1 ? 1 : i / Math.max(1, n - 1)) : 'none'}
            strokeWidth={ultimo ? 1.2 : 0}
          />
        );
      })}
    </Svg>
  );
}

type DialProps = {
  cx: number;
  cy: number;
  r: number;
  sw: number;
  segs: number;
  pct: number;
  color: string;
  cromo: Cromo;
};

export function Dial({ cx, cy, r, sw, segs, pct, color, cromo }: DialProps) {
  const encendidos = Math.round((pct / 100) * segs);
  const paso = 360 / segs;
  return (
    <Svg
      width={390}
      height={844}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      <Circle cx={cx} cy={cy} r={r} fill={cromo.navFondo} opacity={0.6} />
      {Array.from({ length: segs }, (_, i) => {
        const a0 = ((-90 + i * paso + 1) * Math.PI) / 180;
        const a1 = ((-90 + (i + 1) * paso - 1) * Math.PI) / 180;
        const x0 = cx + Math.cos(a0) * r;
        const y0 = cy + Math.sin(a0) * r;
        const x1 = cx + Math.cos(a1) * r;
        const y1 = cy + Math.sin(a1) * r;
        return (
          <Path
            key={i}
            d={`M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`}
            stroke={i < encendidos ? color : cromo.track}
            strokeWidth={sw}
            fill="none"
            strokeLinecap="butt"
          />
        );
      })}
    </Svg>
  );
}

type BotonProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  texto: string;
  cromo: Cromo;
  onPress?: () => void;
  deshabilitado?: boolean;
  tam?: number;
  variante?: 'primario' | 'secundario' | 'ambar';
};

export function Boton({
  x,
  y,
  w,
  h,
  texto,
  cromo,
  onPress,
  deshabilitado = false,
  tam = 13,
  variante = 'primario',
}: BotonProps) {
  const id = clave('b', useId());
  const [hundido, setHundido] = useState(false);
  const dy = hundido && !deshabilitado ? 1 : 0;
  const d = pathPanel('notch', x, y + dy, w, h, variante === 'secundario' ? 8 : 10);
  const primario = variante === 'primario' && !deshabilitado;

  return (
    <>
      <Svg
        width={390}
        height={844}
        pointerEvents="none"
        style={{ position: 'absolute', left: 0, top: 0, opacity: deshabilitado ? 0.7 : 1 }}
      >
        <Defs>
          <LinearGradient id={id} x1="0" y1="1" x2="1" y2="0">
            <Stop offset="0" stopColor={cromo.accent[0]} />
            <Stop offset="0.6" stopColor={cromo.accent[1]} />
            <Stop offset="1" stopColor={cromo.accent[2]} />
          </LinearGradient>
        </Defs>
        {primario ? (
          <Path
            d={d}
            fill="#000"
            opacity={0.5}
            transform={`translate(${hundido ? 1 : 3} ${hundido ? 1 : 3})`}
          />
        ) : null}
        <Path
          d={d}
          fill={
            deshabilitado
              ? cromo.chipFondo
              : primario
                ? `url(#${id})`
                : variante === 'ambar'
                  ? cromo.ambar
                  : cromo.chipFondo
          }
          opacity={deshabilitado ? 0.85 : variante === 'ambar' ? 0.12 : primario ? 1 : 0.85}
          stroke={
            deshabilitado
              ? cromo.tenue
              : variante === 'ambar'
                ? cromo.ambar
                : primario
                  ? cromo.bordeBoton
                  : cromo.cian
          }
          strokeWidth={primario && !deshabilitado ? 0.8 : 1}
        />
      </Svg>
      <Linea
        x={x + w / 2}
        y={y + h / 2 + tam * 0.36 + dy}
        familia={variante === 'primario' ? 'T800' : 'T700'}
        tam={tam}
        ls={variante === 'primario' ? 2 : 1}
        color={
          deshabilitado
            ? cromo.tenue
            : primario
              ? cromo.marino
              : variante === 'ambar'
                ? cromo.ambar
                : cromo.cian
        }
        align="middle"
        ancho={w - 8}
      >
        {texto}
      </Linea>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: deshabilitado }}
        disabled={deshabilitado}
        onPressIn={() => setHundido(true)}
        onPressOut={() => setHundido(false)}
        onPress={() => {
          if (deshabilitado) return;
          tocar('toque');
          onPress?.();
        }}
        style={{ position: 'absolute', left: x, top: y, width: w, height: h }}
      />
    </>
  );
}

export function BarraEstado({ cromo }: { cromo: Cromo }) {
  const ahora = new Date();
  const hora = `${String(ahora.getHours()).padStart(2, '0')}:${String(ahora.getMinutes()).padStart(2, '0')}`;
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 50 }}
    >
      <Svg width={390} height={50}>
        {[4, 6, 8, 10].map((alto, i) => (
          <Rect
            key={alto}
            x={316 + i * 4}
            y={35 - alto}
            width={2.5}
            height={alto}
            fill={cromo.cian}
          />
        ))}
        <Rect
          x={338}
          y={23}
          width={26}
          height={12}
          rx={2}
          stroke={cromo.ambar}
          strokeWidth={1}
          fill="none"
        />
        <Rect x={340} y={25} width={19} height={8} fill={cromo.ambar} />
        <Rect x={365} y={27} width={2} height={4} fill={cromo.ambar} />
      </Svg>
      <Linea x={28} y={33} familia="M" tam={15} color={cromo.texto}>
        {hora}
      </Linea>
      <Linea x={296} y={33} familia="M" tam={9.5} color={cromo.apagado}>
        LNK
      </Linea>
    </View>
  );
}

const NAV: {
  id: 'inicio' | 'misiones' | 'hangar' | 'perfil';
  x: number;
  etiqueta: string;
  ruta: Href;
}[] = [
  { id: 'inicio', x: 44.5, etiqueta: 'INICIO', ruta: '/' },
  { id: 'misiones', x: 114.5, etiqueta: 'MISIONES', ruta: '/misiones' },
  { id: 'hangar', x: 276.5, etiqueta: 'HANGAR', ruta: '/hangar' },
  { id: 'perfil', x: 346.5, etiqueta: 'PERFIL', ruta: '/perfil' },
];

export function Navegacion({
  cromo,
  activa,
  estilo = 'muesca',
}: {
  cromo: Cromo;
  activa: 'inicio' | 'misiones' | 'hangar' | 'perfil' | null;
  estilo?: 'muesca' | 'pill';
}) {
  const id = clave('n', useId());
  const ir = (ruta: Href) => {
    tocar('toque');
    router.navigate(ruta);
  };

  return (
    <View
      style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 844 }}
      pointerEvents="box-none"
    >
      <Svg width={390} height={844} pointerEvents="none">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={cromo.glass[0]} stopOpacity={0.95} />
            <Stop offset="0.35" stopColor={cromo.glass[1]} stopOpacity={0.95} />
            <Stop offset="1" stopColor={cromo.glass[2]} stopOpacity={0.97} />
          </LinearGradient>
          <LinearGradient id={`${id}d`} x1="0" y1="1" x2="1" y2="0">
            <Stop offset="0" stopColor={cromo.accent[0]} />
            <Stop offset="0.6" stopColor={cromo.accent[1]} />
            <Stop offset="1" stopColor={cromo.accent[2]} />
          </LinearGradient>
        </Defs>
        {estilo === 'pill' ? (
          <Rect
            x={18}
            y={754}
            width={354}
            height={58}
            rx={29}
            fill={cromo.navFondo}
            opacity={0.92}
            stroke={cromo.linea}
          />
        ) : (
          <Path
            d="M0 756 L20 744 H146 L162 756 H228 L244 744 H370 L390 756 V844 H0 Z"
            fill={`url(#${id})`}
            stroke={cromo.linea}
          />
        )}
        <Path
          d="M33 777 L44 767 L55 777 M36 775 V788 H52 V775 M41 788 V781 H47 V788"
          stroke={activa === 'inicio' ? cromo.cian : cromo.tenue}
          strokeWidth={1.6}
          fill="none"
        />
        <Circle
          cx={114}
          cy={778}
          r={9}
          stroke={activa === 'misiones' ? cromo.cian : cromo.tenue}
          strokeWidth={1.5}
          fill="none"
        />
        <Circle
          cx={114}
          cy={778}
          r={3.5}
          stroke={activa === 'misiones' ? cromo.cian : cromo.tenue}
          strokeWidth={1.5}
          fill="none"
        />
        <Path
          d="M114 765V771 M114 785V791 M101 778H107 M121 778H127"
          stroke={activa === 'misiones' ? cromo.cian : cromo.tenue}
          strokeWidth={1.5}
        />
        <Path
          d="M264 788V775L276 767L288 775V788M269 788V779H283V788M269 783H283"
          stroke={activa === 'hangar' ? cromo.cian : cromo.tenue}
          strokeWidth={1.6}
          fill="none"
        />
        <Path
          d="M337 768H355L357 776L352 781H340L335 776Z M334 790Q346 781 358 790 M340 773H352"
          stroke={activa === 'perfil' ? cromo.cian : cromo.tenue}
          strokeWidth={1.6}
          fill="none"
        />
        {activa ? (
          <Rect
            x={NAV.find((item) => item.id === activa)!.x - 14}
            y={746}
            width={28}
            height={2}
            fill={cromo.cian}
          />
        ) : null}
        <Path
          d="M195 728 L225 758 L195 788 L165 758 Z"
          fill={cromo.navFondo}
          stroke={cromo.naranja}
          strokeWidth={1}
        />
        <Path d="M195 735 L218 758 L195 781 L172 758 Z" fill={`url(#${id}d)`} />
        <Path d="M195 750V766 M187 758H203" stroke={cromo.marino} strokeWidth={2.6} />
        <Rect x={128} y={831} width={134} height={5} rx={2.5} fill={cromo.texto} opacity={0.8} />
      </Svg>
      {NAV.map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="button"
          accessibilityLabel={item.etiqueta}
          onPress={() => ir(item.ruta)}
          style={{ position: 'absolute', left: item.x - 28, top: 750, width: 56, height: 70 }}
        />
      ))}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="NUEVA MISIÓN"
        onPress={() => ir('/nueva')}
        style={{ position: 'absolute', left: 165, top: 728, width: 60, height: 70 }}
      />
      {NAV.map((item) => (
        <Linea
          key={`${item.id}-t`}
          x={item.x}
          y={808}
          familia="B700"
          tam={estilo === 'pill' ? 8 : 9}
          ls={1}
          color={activa === item.id ? cromo.cian : cromo.tenue}
          align="middle"
          ancho={70}
        >
          {item.etiqueta}
        </Linea>
      ))}
      <Linea
        x={195.5}
        y={808}
        familia="B700"
        tam={9}
        ls={1}
        color={cromo.naranja}
        align="middle"
        ancho={80}
      >
        NUEVA MISIÓN
      </Linea>
    </View>
  );
}

export function Volver({
  texto,
  cromo,
  onPress,
}: {
  texto: string;
  cromo: Cromo;
  onPress: () => void;
}) {
  const [hundido, setHundido] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={texto}
      onPressIn={() => setHundido(true)}
      onPressOut={() => setHundido(false)}
      onPress={() => {
        tocar('toque');
        onPress();
      }}
      style={{ position: 'absolute', left: 0, top: 0, width: 160, height: 100 }}
    >
      <Svg
        width={160}
        height={100}
        style={{ transform: [{ translateX: hundido ? 1 : 0 }, { translateY: hundido ? 1 : 0 }] }}
      >
        <Path
          d="M41 52 H130 V75 L123 82 H34 V59 Z"
          fill={cromo.chipFondo}
          stroke={cromo.linea2}
          strokeWidth={1}
        />
        <Path d="M49 61 l-5 6 l5 6" stroke={cromo.cian} strokeWidth={1.6} fill="none" />
      </Svg>
      <Linea x={58} y={72 + (hundido ? 1 : 0)} familia="B700" tam={12} ls={1} color={cromo.cian}>
        {texto}
      </Linea>
    </Pressable>
  );
}

export function MarcoFijado({
  x,
  y,
  w,
  h,
  cromo,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  cromo: Cromo;
}) {
  const l = 14;
  return (
    <Svg
      width={390}
      height={844}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      <Path
        d={`M ${x} ${y + l} V ${y} H ${x + l}`}
        stroke={cromo.cian}
        strokeWidth={1.4}
        fill="none"
      />
      <Path
        d={`M ${x + w - l} ${y} H ${x + w} V ${y + l}`}
        stroke={cromo.cian}
        strokeWidth={1.4}
        fill="none"
      />
      <Path
        d={`M ${x + w} ${y + h - l} V ${y + h} H ${x + w - l}`}
        stroke={cromo.cian}
        strokeWidth={1.4}
        fill="none"
      />
      <Path
        d={`M ${x + l} ${y + h} H ${x} V ${y + h - l}`}
        stroke={cromo.cian}
        strokeWidth={1.4}
        fill="none"
      />
      <Rect
        x={x - 2}
        y={y + h / 2 - 2}
        width={4}
        height={4}
        fill={cromo.cian}
        transform={`rotate(45 ${x} ${y + h / 2})`}
      />
      <Rect
        x={x + w - 2}
        y={y + h / 2 - 2}
        width={4}
        height={4}
        fill={cromo.cian}
        transform={`rotate(45 ${x + w} ${y + h / 2})`}
      />
    </Svg>
  );
}

export function EtiquetaSistema({ cromo, mfd }: { cromo: Cromo; mfd: number }) {
  return (
    <Linea x={34} y={822} familia="M" tam={6.5} ls={1} color={cromo.tenue}>
      {`YJ-07 · OS 4.2 · MFD-${mfd}`}
    </Linea>
  );
}
