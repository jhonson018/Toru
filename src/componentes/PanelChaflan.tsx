import { useId, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Defs, G, Line, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { useTema } from '../tema/tienda';
import { retroalimentar } from '../feedback/retroalimentacion';
import { estaHundido, estaMuerto, trazoNotch, type EstadoPieza } from './forma';
import { useHundir } from './usoHundir';

const PAD = 4;

type Props = {
  ancho: number;
  alto: number;
  corte?: number;
  pestana?: boolean;
  estado?: EstadoPieza;
  /** Color del borde cuando está activo. Por defecto cian2. */
  bordeActivo?: string;
  barraAcento?: boolean;
  alPulsar?: () => void;
  testID?: string;
  children?: React.ReactNode;
};

export function PanelChaflan({
  ancho,
  alto,
  corte = 8,
  pestana = false,
  estado = 'inactivo',
  bordeActivo,
  barraAcento = false,
  alPulsar,
  testID = 'PanelVidrio',
  children,
}: Props) {
  const tema = useTema();
  const id = useId().replace(/:/g, '');
  const [tocando, setTocando] = useState(false);
  const muerto = estaMuerto(estado);
  const hundido = estaHundido(estado, tocando);
  const estilo = useHundir(hundido);
  const borde = muerto
    ? tema.tenue
    : estado === 'inactivo'
      ? tema.linea
      : (bordeActivo ?? tema.cian2);
  const forma = trazoNotch(0, 0, ancho, alto, corte, pestana);
  const sombra = hundido ? 1 : 3;
  const lineas = Math.ceil(alto / 3);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: muerto }}
      disabled={muerto}
      testID={testID}
      onPressIn={() => {
        if (muerto) return;
        setTocando(true);
      }}
      onPressOut={() => setTocando(false)}
      onPress={() => {
        if (muerto) return;
        void retroalimentar('toque');
        alPulsar?.();
      }}
    >
      <Animated.View
        style={[
          { width: ancho + PAD * 2, height: alto + PAD * 2, opacity: muerto ? 0.7 : 1 },
          estilo,
        ]}
      >
        <Svg width={ancho + PAD * 2} height={alto + PAD * 2}>
          <Defs>
            <LinearGradient id={`${id}-vidrio`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={tema.glass[0]} stopOpacity={tema.glassOpacidad[0]} />
              <Stop offset="0.35" stopColor={tema.glass[1]} stopOpacity={tema.glassOpacidad[1]} />
              <Stop offset="1" stopColor={tema.glass[2]} stopOpacity={tema.glassOpacidad[2]} />
            </LinearGradient>
            <LinearGradient id={`${id}-acento`} x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={tema.acento[0]} />
              <Stop offset="0.6" stopColor={tema.acento[1]} />
              <Stop offset="1" stopColor={tema.acento[2]} />
            </LinearGradient>
          </Defs>
          <G transform={`translate(${PAD} ${PAD})`}>
            <Path
              d={forma}
              fill="#000000"
              fillOpacity={0.55}
              transform={`translate(${sombra} ${sombra})`}
            />
            <Path
              d={forma}
              fill="none"
              stroke={tema.linea2}
              strokeWidth={0.5}
              strokeOpacity={0.45}
              transform="translate(-2 -2)"
            />
            <Path d={forma} fill={`url(#${id}-vidrio)`} stroke={borde} strokeWidth={1} />
            <G clipPath={undefined}>
              {Array.from({ length: lineas }, (_, i) => (
                <Rect
                  key={i}
                  x={0}
                  y={i * 3}
                  width={ancho}
                  height={1}
                  fill="#9FD3FF"
                  fillOpacity={0.06}
                />
              ))}
            </G>
            {muerto ? null : (
              <Line
                x1={corte + 2}
                y1={1}
                x2={ancho - 38}
                y2={1}
                stroke="#FFFFFF"
                strokeOpacity={0.1}
                strokeWidth={1}
              />
            )}
            {barraAcento && !muerto ? (
              <Rect
                x={corte}
                y={-0.75}
                width={ancho * 0.42}
                height={1.5}
                fill={`url(#${id}-acento)`}
              />
            ) : null}
          </G>
        </Svg>
        {children ? (
          <View
            pointerEvents="none"
            style={{ position: 'absolute', left: PAD, top: PAD, width: ancho, height: alto }}
          >
            {children}
          </View>
        ) : null}
      </Animated.View>
    </Pressable>
  );
}
