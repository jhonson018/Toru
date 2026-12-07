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
  Line,
  LinearGradient,
  Path,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

import { retroalimentar } from '../feedback/retroalimentacion';
import { FUENTE } from '../tema/fuentes';
import { useTema } from '../tema/tienda';
import { estaHundido, estaMuerto, trazoNotch, type EstadoPieza } from './forma';
import { useHundir } from './usoHundir';

const PAD = 6;

type Props = {
  texto: string;
  ancho: number;
  alto?: number;
  corte?: number;
  variante?: 'primario' | 'secundario';
  estado?: EstadoPieza;
  tamano?: number;
  alPulsar?: () => void;
  testID?: string;
};

export function BotonChaflan({
  texto,
  ancho,
  alto = 36,
  corte = 10,
  variante = 'primario',
  estado = 'activo',
  tamano = 13,
  alPulsar,
  testID = 'Boton',
}: Props) {
  const tema = useTema();
  const id = useId().replace(/:/g, '');
  const [tocando, setTocando] = useState(false);
  const muerto = estaMuerto(estado);
  const hundido = estaHundido(estado, tocando);
  const estilo = useHundir(hundido);
  const primario = variante === 'primario' && !muerto;
  const forma = trazoNotch(0, 0, ancho, alto, corte);
  const interior = trazoNotch(2, 2, ancho - 4, alto - 4, Math.max(4, corte - 2));
  const sombra = hundido ? 1 : 3;
  const brillo = primario && !hundido;
  const baseline = alto / 2 + tamano * 0.36;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={texto}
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
      <Animated.View
        style={[{ width: ancho + PAD, height: alto + PAD, opacity: muerto ? 0.7 : 1 }, estilo]}
      >
        <Svg width={ancho + PAD} height={alto + PAD}>
          <Defs>
            <LinearGradient id={`${id}-acento`} x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={tema.acento[0]} />
              <Stop offset="0.6" stopColor={tema.acento[1]} />
              <Stop offset="1" stopColor={tema.acento[2]} />
            </LinearGradient>
            <Filter id={`${id}-brillo`} x="-50%" y="-50%" width="200%" height="200%">
              <FeGaussianBlur stdDeviation="1.2" result="b" />
              <FeMerge>
                <FeMergeNode in="b" />
                <FeMergeNode in="SourceGraphic" />
              </FeMerge>
            </Filter>
          </Defs>
          <G transform="translate(3 3)">
            <Path
              d={forma}
              fill="#000000"
              fillOpacity={0.5}
              transform={`translate(${sombra} ${sombra})`}
            />
            <Path
              d={forma}
              fill={primario ? `url(#${id}-acento)` : tema.chipFondo}
              fillOpacity={primario ? 1 : 0.85}
              stroke={muerto ? tema.tenue : primario ? 'none' : tema.cian}
              strokeWidth={muerto || !primario ? 1 : 0}
            />
            {primario ? (
              <Path
                d={interior}
                fill="none"
                stroke={tema.bordeBoton}
                strokeWidth={0.8}
                filter={brillo ? `url(#${id}-brillo)` : undefined}
              />
            ) : null}
            {primario ? (
              <Line
                x1={12}
                y1={1.5}
                x2={ancho - 2}
                y2={1.5}
                stroke="#FFFFFF"
                strokeOpacity={0.35}
                strokeWidth={1}
              />
            ) : null}
            <SvgText
              x={ancho / 2}
              y={baseline}
              fill={muerto ? tema.tenue : primario ? tema.marino : tema.cian}
              fontFamily={primario || muerto ? FUENTE.orbitron800 : FUENTE.orbitron700}
              fontSize={tamano}
              letterSpacing={primario ? 2 : 1.5}
              textAnchor="middle"
            >
              {texto}
            </SvgText>
          </G>
        </Svg>
      </Animated.View>
    </Pressable>
  );
}
