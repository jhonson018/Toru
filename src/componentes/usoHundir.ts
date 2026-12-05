import { useEffect } from 'react';
import { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

/**
 * Pulsado: la pieza se hunde +1,+1 pt.
 * Al soltar, vuelve en 80 ms con ease-out. El brillo lo apaga quien dibuja.
 */
export function useHundir(hundido: boolean) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.value = withTiming(hundido ? 1 : 0, {
      duration: hundido ? 40 : 80,
      easing: Easing.out(Easing.quad),
    });
  }, [hundido, v]);
  return useAnimatedStyle(() => ({
    transform: [{ translateX: v.value }, { translateY: v.value }],
  }));
}
