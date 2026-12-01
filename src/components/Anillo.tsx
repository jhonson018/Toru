import Svg, { Circle } from 'react-native-svg';
import { View } from 'react-native';

import { Texto } from '@/components/Texto';
import { useTema } from '@/theme/TemaProvider';

/**
 * Anillo de progreso. El trazo usa `strokeDasharray`: la longitud
 * del círculo es el 100 % y solo pintamos el trozo de `valor`.
 */
export function Anillo({
  valor,
  texto,
  etiqueta,
  tamano = 54,
}: {
  valor: number;
  texto: string;
  etiqueta: string;
  tamano?: number;
}) {
  const tema = useTema();
  const radio = (tamano - 6) / 2;
  const vuelta = 2 * Math.PI * radio;
  const pintado = vuelta * Math.max(0, Math.min(1, valor));
  return (
    <View style={{ width: tamano, height: tamano, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={tamano} height={tamano} style={{ position: 'absolute' }}>
        <Circle
          cx={tamano / 2}
          cy={tamano / 2}
          r={radio}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={3}
          fill="none"
        />
        <Circle
          cx={tamano / 2}
          cy={tamano / 2}
          r={radio}
          stroke={tema.colores.c1}
          strokeWidth={3}
          fill="none"
          strokeDasharray={`${pintado} ${vuelta}`}
          strokeDashoffset={vuelta / 4}
          strokeLinecap="round"
        />
      </Svg>
      <Texto variante="numero" style={{ fontSize: tema.px(tamano > 60 ? 16 : 11) }}>
        {texto}
      </Texto>
      <Texto variante="etiqueta" color={tema.colores.textoSuave} style={{ fontSize: tema.px(8) }}>
        {etiqueta}
      </Texto>
    </View>
  );
}
