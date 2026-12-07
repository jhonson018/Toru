import { useWindowDimensions, View } from 'react-native';

import { LIENZO } from '../tema/temas';
import { useTema } from '../tema/tienda';

/**
 * El diseño está medido a 390×844. En una ventana más chica se encoge
 * con la misma escala en los dos ejes. En una más grande se queda a 1:1, centrado.
 * El comportamiento fuera de 390×844 no está cerrado en v16; esta escala es la que
 * la spec permite usar.
 */
export function Marco({ children }: { children: React.ReactNode }) {
  const tema = useTema();
  const { width, height } = useWindowDimensions();
  const escala = Math.min(1, width / LIENZO.ancho, height / LIENZO.alto);
  const ancho = LIENZO.ancho * escala;
  const alto = LIENZO.alto * escala;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: tema.fondo,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={{ width: ancho, height: alto, overflow: 'hidden', backgroundColor: tema.fondo }}>
        <View
          style={{
            position: 'absolute',
            width: LIENZO.ancho,
            height: LIENZO.alto,
            left: (ancho - LIENZO.ancho) / 2,
            top: (alto - LIENZO.alto) / 2,
            transform: [{ scale: escala }],
          }}
        >
          {children}
        </View>
      </View>
    </View>
  );
}
