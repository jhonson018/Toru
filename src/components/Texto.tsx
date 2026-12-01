import { Text as RNText, type TextProps, type TextStyle } from 'react-native';

import { useTema } from '@/theme/TemaProvider';

type Variante = 'titulo' | 'subtitulo' | 'cuerpo' | 'etiqueta' | 'numero';

type Props = TextProps & {
  variante?: Variante;
  color?: string;
  centrado?: boolean;
};

/**
 * El texto de la cabina.
 *
 * Una prop (`variante`) elige la fuente y el tamaño. El color, si no
 * lo pasas, sale del tema. Así un cambio de tema no obliga a tocar
 * cada frase de cada pantalla.
 *
 * `allowFontScaling` está apagado porque el tamaño lo manda Ajustes.
 * Si además dejáramos el del sistema, un «texto grande» se duplicaría.
 */
export function Texto({ children, variante = 'cuerpo', color, centrado, style, ...rest }: Props) {
  const tema = useTema();
  const estilos: Record<Variante, TextStyle> = {
    titulo: { fontFamily: tema.tipo.display, fontSize: tema.px(22), letterSpacing: 0.8 },
    subtitulo: { fontFamily: tema.tipo.display, fontSize: tema.px(15), letterSpacing: 0.6 },
    cuerpo: { fontFamily: tema.tipo.cuerpo, fontSize: tema.px(16), letterSpacing: 0.2 },
    etiqueta: {
      fontFamily: tema.tipo.mono,
      fontSize: tema.px(11),
      letterSpacing: 1.1,
      textTransform: 'uppercase',
    },
    numero: { fontFamily: tema.tipo.mono, fontSize: tema.px(18), letterSpacing: 0.4 },
  };

  return (
    <RNText
      allowFontScaling={false}
      {...rest}
      style={[
        estilos[variante],
        { color: color ?? tema.colores.texto, textAlign: centrado ? 'center' : 'left' },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
