import { TextInput, View } from 'react-native';

import { Texto } from '@/components/Texto';
import { useTema } from '@/theme/TemaProvider';

type Props = {
  etiqueta: string;
  valor: string;
  alCambiar: (valor: string) => void;
  marcador?: string;
  error?: string;
  multilinea?: boolean;
};

/**
 * Campo controlado.
 *
 * El valor no vive dentro del campo: lo guarda el padre y lo devuelve
 * por la prop `valor`. `alCambiar` avisa de cada letra. Así el padre
 * puede calcular el XP mientras escribes, sin esperar a enviar.
 */
export function Campo({ etiqueta, valor, alCambiar, marcador, error, multilinea }: Props) {
  const tema = useTema();
  return (
    <View style={{ gap: 6 }}>
      <Texto variante="etiqueta" color={tema.colores.textoSuave}>
        {etiqueta}
      </Texto>
      <TextInput
        value={valor}
        onChangeText={alCambiar}
        placeholder={marcador}
        placeholderTextColor={tema.colores.textoTenue}
        multiline={multilinea}
        accessibilityLabel={etiqueta}
        style={{
          minHeight: multilinea ? tema.px(78) : tema.px(46),
          borderWidth: 1,
          borderColor: error ? tema.colores.peligro : tema.colores.linea,
          borderRadius: tema.radio.md,
          paddingHorizontal: 12,
          paddingVertical: 10,
          color: tema.colores.texto,
          fontFamily: tema.tipo.cuerpo,
          fontSize: tema.px(16),
          textAlignVertical: multilinea ? 'top' : 'center',
          backgroundColor: 'rgba(0,0,0,0.25)',
        }}
      />
      {error ? (
        <Texto variante="etiqueta" color={tema.colores.peligro}>
          {error}
        </Texto>
      ) : null}
    </View>
  );
}
