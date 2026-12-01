import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { Texto } from '@/components/Texto';
import { tocar, type EventoSonido } from '@/feedback/retro';
import { useTema } from '@/theme/TemaProvider';

type Props = {
  titulo: string;
  alPulsar: () => void;
  variante?: 'primario' | 'secundario' | 'fantasma';
  /** `ninguno` deja el sonido al padre, cuando el evento lleva un dato extra. */
  sonido?: EventoSonido | 'ninguno';
  deshabilitado?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Botón de la cabina.
 *
 * `alPulsar` es una prop-función: el botón no sabe qué misión cierra,
 * solo avisa «me pulsaron». Quien lo coloca decide el efecto.
 * El sonido sí lo hace él, para que todos los botones suenen igual.
 */
export function Boton({
  titulo,
  alPulsar,
  variante = 'primario',
  sonido = 'toque',
  deshabilitado,
  style,
}: Props) {
  const tema = useTema();

  function pulsar() {
    if (deshabilitado) return;
    if (sonido !== 'ninguno') tocar(sonido);
    alPulsar();
  }

  const alto = tema.px(48);
  const contenido = (
    <Texto
      variante="subtitulo"
      centrado
      color={variante === 'primario' ? tema.colores.sobreAccion : tema.colores.c1}
      style={{ fontSize: tema.px(14) }}
    >
      {titulo}
    </Texto>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ disabled: deshabilitado }}
      onPress={pulsar}
      style={({ pressed }) => [{ opacity: deshabilitado ? 0.4 : pressed ? 0.82 : 1 }, style]}
    >
      {variante === 'primario' ? (
        <LinearGradient
          colors={[tema.colores.accionInicio, tema.colores.accionFin]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            minHeight: alto,
            borderRadius: tema.radio.md,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 16,
          }}
        >
          {contenido}
        </LinearGradient>
      ) : (
        <View
          style={{
            minHeight: alto,
            borderRadius: tema.radio.md,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 16,
            borderWidth: variante === 'secundario' ? 1 : 0,
            borderColor: tema.colores.linea,
          }}
        >
          {contenido}
        </View>
      )}
    </Pressable>
  );
}
