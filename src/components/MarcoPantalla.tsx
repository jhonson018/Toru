import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FondoCabina } from '@/components/FondoCabina';
import { useTema } from '@/theme/TemaProvider';

type Props = {
  children: ReactNode;
  /** Con false, la pantalla no se desplaza. El carrusel lo necesita. */
  scroll?: boolean;
};

/**
 * Marco de cada pantalla: fondo, margen y zona segura.
 *
 * La zona segura (`useSafeAreaInsets`) es el hueco del notch y de la
 * barra de gestos. Sin ella, el título queda debajo del reloj.
 */
export function MarcoPantalla({ children, scroll = true }: Props) {
  const tema = useTema();
  const insets = useSafeAreaInsets();
  const cuerpo = (
    <View
      style={{
        paddingHorizontal: tema.espacio.lg,
        paddingTop: insets.top + 8,
        gap: tema.espacio.md,
      }}
    >
      {children}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: tema.colores.fondo }}>
      <FondoCabina />
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
        >
          {cuerpo}
        </ScrollView>
      ) : (
        <View style={{ flex: 1, paddingBottom: insets.bottom + 88 }}>{cuerpo}</View>
      )}
    </View>
  );
}
