import { useState } from 'react';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { G, Path, Text as SvgText } from 'react-native-svg';

import { retroalimentar } from '../feedback/retroalimentacion';
import { FUENTE } from '../tema/fuentes';
import { useTema } from '../tema/tienda';
import { estaHundido, estaMuerto, trazoNotch, type EstadoPieza } from './forma';
import { useHundir } from './usoHundir';

const PAD = 4;

type Props = {
  texto: string;
  ancho?: number;
  alto?: number;
  corte?: number;
  estado?: EstadoPieza;
  alPulsar?: () => void;
  testID?: string;
};

/** Tecla con chaflán. Activa: relleno cian al 0.16. Inactiva: chip-fondo. */
export function TeclaChaflan({
  texto,
  ancho = 81,
  alto = 36,
  corte = 8,
  estado = 'inactivo',
  alPulsar,
  testID = 'Tecla',
}: Props) {
  const tema = useTema();
  const [tocando, setTocando] = useState(false);
  const muerto = estaMuerto(estado);
  const hundido = estaHundido(estado, tocando);
  const estilo = useHundir(hundido);
  const activa = estado === 'activo' || estado === 'pulsado';
  const forma = trazoNotch(0, 0, ancho, alto, corte);
  const color = muerto ? tema.tenue : tema.cian;
  const baseline = alto / 2 + 10 * 0.36;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={texto}
      accessibilityState={{ disabled: muerto, selected: activa && !muerto }}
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
          <G transform="translate(2 2)">
            <Path
              d={forma}
              fill="#000000"
              fillOpacity={0.55}
              transform={`translate(${hundido ? 1 : 3} ${hundido ? 1 : 3})`}
            />
            <Path
              d={forma}
              fill={activa && !muerto ? tema.cian : tema.chipFondo}
              fillOpacity={activa && !muerto ? 0.16 : 0.85}
              stroke={color}
              strokeWidth={1}
            />
            <SvgText
              x={ancho / 2}
              y={baseline}
              fill={color}
              fontFamily={FUENTE.orbitron700}
              fontSize={10}
              letterSpacing={1}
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
