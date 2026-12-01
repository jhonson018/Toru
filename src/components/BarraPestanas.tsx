import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icono } from '@/components/Iconos';
import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import { useTema } from '@/theme/TemaProvider';

const PESTANAS = [
  { nombre: 'index', etiqueta: 'Inicio', icono: 'inicio' },
  { nombre: 'misiones', etiqueta: 'Misiones', icono: 'misiones' },
  { nombre: 'nueva', etiqueta: 'Nueva misión', icono: 'mas' },
  { nombre: 'hangar', etiqueta: 'Hangar', icono: 'hangar' },
  { nombre: 'perfil', etiqueta: 'Perfil', icono: 'perfil' },
] as const;

type Props = {
  state: { index: number; routes: { name: string; key: string }[] };
  /** Expo Router ya no pasa `navigation`. Pide la key de la ruta. */
  navigateToTab: (routeKey: string) => void;
};

/**
 * Barra de abajo. Expo Router nos da `state` (qué pestaña está activa)
 * y `navigation` (cómo cambiarla). El dibujo es nuestro.
 */
export function BarraPestanas({ state, navigateToTab }: Props) {
  const tema = useTema();
  const insets = useSafeAreaInsets();

  function ir(nombre: string) {
    const ruta = state.routes.find((item) => item.name === nombre);
    if (!ruta) return;
    tocar('toque');
    navigateToTab(ruta.key);
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingBottom: Math.max(insets.bottom, 8),
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: tema.colores.linea,
        backgroundColor: 'rgba(5, 8, 14, 0.96)',
      }}
    >
      {PESTANAS.map((pestana) => {
        const activa = state.routes[state.index]?.name === pestana.nombre;
        const color = activa ? tema.colores.c1 : tema.colores.textoSuave;
        if (pestana.nombre === 'nueva') {
          return (
            <Pressable
              key={pestana.nombre}
              accessibilityRole="button"
              accessibilityLabel="Nueva misión"
              onPress={() => ir(pestana.nombre)}
              style={{ flex: 1, alignItems: 'center' }}
            >
              <LinearGradient
                colors={[tema.colores.accionInicio, tema.colores.accionFin]}
                style={{
                  width: 58,
                  height: 58,
                  marginTop: -28,
                  borderRadius: 12,
                  transform: [{ rotate: '45deg' }],
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <View style={{ transform: [{ rotate: '-45deg' }] }}>
                  <Icono nombre="mas" color={tema.colores.sobreAccion} tamano={26} />
                </View>
              </LinearGradient>
              <Texto
                variante="etiqueta"
                color={activa ? tema.colores.aviso : tema.colores.textoSuave}
                style={{ marginTop: 6, fontSize: tema.px(8) }}
              >
                Nueva
              </Texto>
            </Pressable>
          );
        }
        return (
          <Pressable
            key={pestana.nombre}
            accessibilityRole="button"
            accessibilityLabel={pestana.etiqueta}
            accessibilityState={{ selected: activa }}
            onPress={() => ir(pestana.nombre)}
            style={{ flex: 1, alignItems: 'center', gap: 4, paddingVertical: 4 }}
          >
            <Icono nombre={pestana.icono} color={color} />
            <Texto variante="etiqueta" color={color} style={{ fontSize: tema.px(8) }}>
              {pestana.etiqueta}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
