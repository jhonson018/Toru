import { Image } from 'expo-image';
import { View } from 'react-native';

import { ARMAS, FOTOS, type VistaMecha } from '@/ui/mecha';

/**
 * El mecha es una foto con alfa. Ni el tema ni un tinte la recolorean.
 * Si falta la unidad, se enseña el Halcón: es la unidad de las láminas.
 */

type Props = {
  unidad?: string;
  vista?: VistaMecha;
  x: number;
  y: number;
  w: number;
  h: number;
  opacidad?: number;
};

export function Foto({ unidad = 'halcon', vista = 'heroe', x, y, w, h, opacidad = 1 }: Props) {
  const fuente = FOTOS[unidad]?.[vista] ?? FOTOS.halcon[vista];
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: opacidad }}
    >
      <Image source={fuente} style={{ width: '100%', height: '100%' }} contentFit="contain" />
    </View>
  );
}

export function FotoArma({
  id,
  x,
  y,
  w,
  h,
}: {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  const fuente = ARMAS[id];
  if (!fuente) return null;
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', left: x, top: y, width: w, height: h }}
    >
      <Image source={fuente} style={{ width: '100%', height: '100%' }} contentFit="contain" />
    </View>
  );
}
