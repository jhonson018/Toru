import { Pressable, View } from 'react-native';

import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import { useTema } from '@/theme/TemaProvider';

type Props = {
  titulo: string;
  detalle: string;
  activo: boolean;
  alCambiar: (activo: boolean) => void;
};

/**
 * Interruptor controlado.
 *
 * No guarda si está encendido: eso llega por `activo`. Si lo guardara
 * dentro y el padre también, habría dos verdades y acabarían peleándose.
 */
export function Interruptor({ titulo, detalle, activo, alCambiar }: Props) {
  const tema = useTema();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={titulo}
      accessibilityState={{ checked: activo }}
      onPress={() => {
        tocar('toque');
        alCambiar(!activo);
      }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Texto variante="cuerpo">{titulo}</Texto>
        <Texto
          variante="etiqueta"
          color={tema.colores.textoSuave}
          style={{ textTransform: 'none' }}
        >
          {detalle}
        </Texto>
      </View>
      <View
        style={{
          width: 52,
          height: 30,
          borderRadius: 99,
          backgroundColor: activo ? tema.colores.c1 : 'rgba(255,255,255,0.12)',
          justifyContent: 'center',
          paddingHorizontal: 4,
        }}
      >
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: activo ? '#071018' : tema.colores.texto,
            alignSelf: activo ? 'flex-end' : 'flex-start',
          }}
        />
      </View>
    </Pressable>
  );
}
