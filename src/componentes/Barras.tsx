import { useId, useState } from 'react';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, {
  Defs,
  FeGaussianBlur,
  FeMerge,
  FeMergeNode,
  Filter,
  G,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

import { lerpGrad } from '../tema/color';
import { retroalimentar } from '../feedback/retroalimentacion';
import { FUENTE } from '../tema/fuentes';
import { useTema } from '../tema/tienda';
import { estaHundido, estaMuerto, type EstadoPieza } from './forma';
import { useHundir } from './usoHundir';

type Props = {
  valor: number;
  estado?: EstadoPieza;
  etiqueta?: string;
  segmentos?: number;
  ancho?: number;
  alto?: number;
  alPulsar?: () => void;
  testID?: string;
};

function Medidor({
  valor,
  estado = 'activo',
  etiqueta,
  segmentos,
  ancho,
  alto,
  colorValor,
  alPulsar,
  testID,
}: Props & { colorValor: string }) {
  const tema = useTema();
  const id = useId().replace(/:/g, '');
  const [tocando, setTocando] = useState(false);
  const muerto = estaMuerto(estado);
  const hundido = estaHundido(estado, tocando);
  const estilo = useHundir(hundido);
  const n = segmentos ?? 10;
  const w = ancho ?? 160;
  const h = alto ?? 6;
  const seg = (w - (n - 1) * 2) / n;
  const encendidos = Math.round((Math.min(100, Math.max(0, valor)) / 100) * n);
  const mostrarBrillo = !muerto && !hundido;
  const arriba = 14;

  return (
    <Pressable
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: valor }}
      accessibilityState={{ disabled: muerto }}
      disabled={muerto}
      testID={testID}
      onPressIn={() => {
        if (!muerto) setTocando(true);
      }}
      onPressOut={() => setTocando(false)}
      onPress={() => {
        if (muerto) return;
        void retroalimentar('toque');
        alPulsar?.();
      }}
    >
      <Animated.View style={[{ opacity: muerto ? 0.7 : 1 }, estilo]}>
        <Svg width={w} height={arriba + h}>
          <Defs>
            <Filter id={`${id}-brillo`} x="-80%" y="-80%" width="260%" height="260%">
              <FeGaussianBlur stdDeviation="1.2" result="b" />
              <FeMerge>
                <FeMergeNode in="b" />
                <FeMergeNode in="SourceGraphic" />
              </FeMerge>
            </Filter>
          </Defs>
          {etiqueta ? (
            <SvgText
              x={0}
              y={10}
              fill={muerto ? tema.tenue : tema.apagado}
              fontFamily={FUENTE.mono}
              fontSize={7}
              letterSpacing={1}
            >
              {etiqueta}
            </SvgText>
          ) : null}
          <SvgText
            x={w}
            y={11}
            fill={muerto ? tema.tenue : colorValor}
            fontFamily={FUENTE.orbitron700}
            fontSize={11}
            textAnchor="end"
          >
            {`${Math.round(valor)}%`}
          </SvgText>
          <G transform={`translate(0 ${arriba})`}>
            {Array.from({ length: n }, (_, i) => {
              const encendido = i < encendidos;
              const ultimo = encendido && i === encendidos - 1;
              const color = muerto
                ? tema.tenue
                : encendido
                  ? lerpGrad(n === 1 ? 1 : i / (n - 1), tema.magenta, tema.naranja, tema.amarillo)
                  : tema.track;
              return (
                <Rect
                  key={i}
                  x={i * (seg + 2)}
                  y={0}
                  width={seg}
                  height={h}
                  fill={color}
                  opacity={muerto ? 0.85 : 1}
                  filter={mostrarBrillo && ultimo ? `url(#${id}-brillo)` : undefined}
                />
              );
            })}
          </G>
        </Svg>
      </Animated.View>
    </Pressable>
  );
}

/** Medidor de progreso (variante XP: 10 segmentos, alto 6). */
export function BarraProgreso(props: Props) {
  const tema = useTema();
  return (
    <Medidor
      segmentos={10}
      ancho={160}
      alto={6}
      colorValor={tema.cian}
      testID="BarraProgreso"
      {...props}
    />
  );
}

/** Energía de misión: 20 segmentos × alto 7, valor en ámbar. */
export function BarraEnergia(props: Props) {
  const tema = useTema();
  return (
    <Medidor
      segmentos={20}
      ancho={220}
      alto={7}
      etiqueta="ENERGÍA"
      colorValor={tema.ambar}
      testID="BarraEnergia"
      {...props}
    />
  );
}
