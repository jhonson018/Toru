import { useEffect } from 'react';
import { View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useTema } from '@/theme/TemaProvider';

const LINEAS = [
  'A7 F0',
  '12 9C',
  'B4 03',
  '6E 88',
  'D1 2A',
  '09 C4',
  '77 10',
  'E8 5B',
  '3C 91',
  'F0 16',
  '4A D2',
  '8B 07',
];

/**
 * Fondo de la cabina, debajo de las tarjetas.
 *
 * Reanimated mueve la banda de escaneo en el hilo de la animación,
 * no en el de JavaScript. `useSharedValue` es un número que la
 * animación puede cambiar sin pasar por un useState.
 *
 * Con «Reducir efectos» o alto contraste, el barrido no arranca.
 * En alto contraste el fondo es negro plano, como pide la spec.
 *
 * Lo que falta a propósito, y dónde iría:
 * - partículas, estrellas y el código que cae de verdad → Skia;
 * - el túnel de anillos → `TunelAnillos` (Rive o Skia).
 * La spec completa está en docs/especificaciones/FONDOS_ANIMADOS.md.
 */
export function FondoCabina() {
  const tema = useTema();
  const { height } = useWindowDimensions();
  const fase = useSharedValue(0);
  const calma = tema.reducirEfectos || tema.altoContraste;

  useEffect(() => {
    fase.value = 0;
    if (calma) return;
    fase.value = withRepeat(withTiming(1, { duration: 5000, easing: Easing.linear }), -1, false);
  }, [calma, fase]);

  const barrido = useAnimatedStyle(() => ({
    transform: [{ translateY: fase.value * height }],
  }));

  const codigo = useAnimatedStyle(() => ({
    transform: [{ translateY: -fase.value * 180 }],
  }));

  if (tema.altoContraste) {
    return (
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          backgroundColor: '#000',
        }}
      />
    );
  }

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        backgroundColor: tema.colores.fondo,
      }}
    >
      {Array.from({ length: 8 }, (_, indice) => (
        <View
          key={`v-${indice}`}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${(indice + 1) * 11}%`,
            width: 1,
            backgroundColor: tema.colores.c1,
            opacity: calma ? 0.04 : 0.07,
          }}
        />
      ))}
      {Array.from({ length: 14 }, (_, indice) => (
        <View
          key={`h-${indice}`}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 48 + indice * 56,
            height: 1,
            backgroundColor: tema.colores.c1,
            opacity: 0.05,
          }}
        />
      ))}
      {calma ? null : (
        <>
          <Animated.View
            style={[
              {
                position: 'absolute',
                left: 0,
                right: 0,
                height: 70,
                backgroundColor: tema.colores.c1,
                opacity: 0.07,
              },
              barrido,
            ]}
          />
          <Animated.View style={[{ position: 'absolute', left: 8, top: 40 }, codigo]}>
            {LINEAS.map((linea, indice) => (
              <Animated.Text
                key={`${linea}-${indice}`}
                style={{
                  color: tema.colores.c1,
                  opacity: 0.14,
                  fontSize: 9,
                  fontFamily: tema.tipo.mono,
                  lineHeight: 15,
                }}
              >
                {linea}
              </Animated.Text>
            ))}
          </Animated.View>
        </>
      )}
    </View>
  );
}
