import { useRef } from 'react';
import { View } from 'react-native';

import { Texto } from '@/components/Texto';
import { useTema } from '@/theme/TemaProvider';

type Props = {
  etiqueta: string;
  valor: number;
  minimo: number;
  maximo: number;
  texto: string;
  alCambiar: (valor: number) => void;
};

/**
 * Barra para arrastrar un número.
 *
 * `onLayout` nos dice el ancho real, que no conocemos al escribir el
 * componente: depende de la pantalla. Con ese ancho, la posición del
 * dedo se convierte en un valor entre minimo y maximo.
 */
export function BarraRango({ etiqueta, valor, minimo, maximo, texto, alCambiar }: Props) {
  const tema = useTema();
  const ancho = useRef(1);
  const porcentaje = (valor - minimo) / (maximo - minimo);

  function poner(x: number) {
    const t = Math.min(1, Math.max(0, x / ancho.current));
    alCambiar(minimo + t * (maximo - minimo));
  }

  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Texto variante="cuerpo">{etiqueta}</Texto>
        <Texto variante="numero" color={tema.colores.c1}>
          {texto}
        </Texto>
      </View>
      <View
        accessibilityRole="adjustable"
        accessibilityLabel={etiqueta}
        onLayout={(evento) => {
          ancho.current = evento.nativeEvent.layout.width;
        }}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(evento) => poner(evento.nativeEvent.locationX)}
        onResponderMove={(evento) => poner(evento.nativeEvent.locationX)}
        style={{ height: 28, justifyContent: 'center' }}
      >
        <View style={{ height: 6, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.12)' }}>
          <View
            style={{
              width: `${Math.max(0, Math.min(1, porcentaje)) * 100}%`,
              height: '100%',
              borderRadius: 99,
              backgroundColor: tema.colores.c1,
            }}
          />
        </View>
        <View
          style={{
            position: 'absolute',
            left: `${Math.max(0, Math.min(1, porcentaje)) * 100}%`,
            marginLeft: -9,
            width: 18,
            height: 18,
            borderRadius: 9,
            backgroundColor: tema.colores.texto,
          }}
        />
      </View>
    </View>
  );
}
