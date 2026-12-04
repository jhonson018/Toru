import { Text, type TextStyle } from 'react-native';

import { useTema } from '@/theme/TemaProvider';
import { familias } from '@/theme/tokens';

/**
 * Una línea de la lámina.
 *
 * En el SVG, `y` es la baseline (la línea donde se apoyan las letras).
 * React Native coloca el texto por arriba de la caja. Restamos el ascenso
 * para que la baseline caiga donde dice la spec.
 *
 * El ratio de ascenso no está definido en v16: se midió una vez por familia
 * y se usa en toda la app. Orbitron es más alto que Rajdhani.
 */

export type FamiliaTexto = 'T800' | 'T700' | 'T500' | 'B700' | 'B600' | 'B500' | 'B400' | 'M';

const ASCENSO: Record<FamiliaTexto, number> = {
  T800: 0.8,
  T700: 0.8,
  T500: 0.8,
  B700: 0.78,
  B600: 0.78,
  B500: 0.76,
  B400: 0.76,
  M: 0.82,
};

const FUENTE: Record<FamiliaTexto, string> = {
  T800: familias.displayFuerte,
  T700: familias.display,
  T500: familias.displayMedia,
  B700: familias.cuerpoNegrita,
  B600: familias.cuerpoFuerte,
  B500: familias.cuerpo,
  B400: familias.cuerpoRegular,
  M: familias.mono,
};

type Props = {
  x: number;
  /** Baseline, en pt del lienzo 390×844. */
  y: number;
  children: string;
  familia: FamiliaTexto;
  tam: number;
  color: string;
  ls?: number;
  align?: 'start' | 'end' | 'middle';
  ancho?: number;
  tachado?: boolean;
  opacidad?: number;
};

export function Linea({
  x,
  y,
  children,
  familia,
  tam,
  color,
  ls = 0,
  align = 'start',
  ancho,
  tachado,
  opacidad = 1,
}: Props) {
  const tema = useTema();
  const escala = tema.textoGrande ? tema.escala : 1;
  const size = tam * escala;
  const top = y - size * ASCENSO[familia];

  const caja: TextStyle = {
    position: 'absolute',
    pointerEvents: 'none',
    top,
    fontFamily: FUENTE[familia],
    fontSize: size,
    letterSpacing: ls,
    lineHeight: size,
    color,
    opacity: opacidad,
    textDecorationLine: tachado ? 'line-through' : 'none',
    ...(align === 'end'
      ? { right: 390 - x, textAlign: 'right' as const, width: ancho }
      : align === 'middle'
        ? { left: ancho ? x - ancho / 2 : x, width: ancho, textAlign: 'center' as const }
        : { left: x, width: ancho }),
  };

  return <Text style={caja}>{children}</Text>;
}
