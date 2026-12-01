import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useTema } from '@/theme/TemaProvider';

/**
 * Tarjeta de la cabina, con las cuatro esquinas marcadas.
 * `children` es lo que pongas entre `<Panel>` y `</Panel>`.
 */
export function Panel({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const tema = useTema();
  const marca = {
    position: 'absolute' as const,
    width: 12,
    height: 12,
    borderColor: tema.colores.c1,
  };
  return (
    <View
      style={[
        {
          position: 'relative',
          backgroundColor: tema.colores.panel,
          borderColor: tema.colores.linea,
          borderWidth: 1,
          borderRadius: tema.radio.lg,
          padding: tema.espacio.md,
          gap: tema.espacio.sm,
        },
        style,
      ]}
    >
      <View style={[marca, { top: -1, left: -1, borderTopWidth: 2, borderLeftWidth: 2 }]} />
      <View style={[marca, { top: -1, right: -1, borderTopWidth: 2, borderRightWidth: 2 }]} />
      <View style={[marca, { bottom: -1, left: -1, borderBottomWidth: 2, borderLeftWidth: 2 }]} />
      <View style={[marca, { bottom: -1, right: -1, borderBottomWidth: 2, borderRightWidth: 2 }]} />
      {children}
    </View>
  );
}
