import { Pressable, ScrollView } from 'react-native';

import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import { useTema } from '@/theme/TemaProvider';

type Opcion<T extends string> = { id: T; etiqueta: string };

/**
 * Filtros en fila.
 *
 * `T` es el tipo del id (`'todas' | 'alta' | ...`). Así, si alguien
 * pasa un id que no existe, TypeScript se queja en el padre.
 */
export function FilaChips<T extends string>({
  opciones,
  activo,
  alElegir,
}: {
  opciones: Opcion<T>[];
  activo: T;
  alElegir: (id: T) => void;
}) {
  const tema = useTema();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0 }}
      contentContainerStyle={{ gap: 8, alignItems: 'center' }}
    >
      {opciones.map((opcion) => {
        const encendido = opcion.id === activo;
        return (
          <Pressable
            key={opcion.id}
            accessibilityRole="button"
            accessibilityState={{ selected: encendido }}
            accessibilityLabel={opcion.etiqueta}
            onPress={() => {
              tocar('toque');
              alElegir(opcion.id);
            }}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 7,
              borderRadius: tema.radio.pill,
              borderWidth: 1,
              borderColor: encendido ? tema.colores.c1 : tema.colores.linea,
              backgroundColor: encendido ? tema.colores.c1 : 'transparent',
            }}
          >
            <Texto variante="etiqueta" color={encendido ? '#071018' : tema.colores.textoSuave}>
              {opcion.etiqueta}
            </Texto>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
