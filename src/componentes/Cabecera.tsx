import Svg, { Text as SvgText } from 'react-native-svg';

import { FUENTE } from '../tema/fuentes';
import { useTema } from '../tema/tienda';
import { LIENZO } from '../tema/temas';

type Props = {
  /**
   * `piloto` es la cabecera de Inicio: «PILOTO // UNIDAD 07» y el nombre de la unidad.
   * `pantalla` es la cabecera C2: título en y=74 y subtítulo en y=90.
   */
  variante: 'piloto' | 'pantalla';
  kicker: string;
  titulo: string;
  contador?: string;
  testID?: string;
};

export function Cabecera({ variante, kicker, titulo, contador, testID = 'Cabecera' }: Props) {
  const tema = useTema();
  const piloto = variante === 'piloto';

  return (
    <Svg
      testID={testID}
      width={LIENZO.ancho}
      height={130}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      {piloto ? (
        <>
          <SvgText
            x={78}
            y={68}
            fill={tema.apagado}
            fontFamily={FUENTE.mono}
            fontSize={8.5}
            letterSpacing={1.4}
          >
            {kicker}
          </SvgText>
          <SvgText
            x={78}
            y={89}
            fill={tema.texto}
            fontFamily={FUENTE.orbitron800}
            fontSize={15}
            letterSpacing={1}
          >
            {titulo}
          </SvgText>
        </>
      ) : (
        <>
          <SvgText
            x={34}
            y={74}
            fill={tema.texto}
            fontFamily={FUENTE.orbitron800}
            fontSize={15}
            letterSpacing={1.5}
          >
            {titulo}
          </SvgText>
          <SvgText
            x={34}
            y={90}
            fill={tema.tenue}
            fontFamily={FUENTE.mono}
            fontSize={7}
            letterSpacing={1}
          >
            {kicker}
          </SvgText>
          {contador ? (
            <SvgText
              x={376}
              y={74}
              fill={tema.cian}
              fontFamily={FUENTE.orbitron700}
              fontSize={13}
              textAnchor="end"
            >
              {contador}
            </SvgText>
          ) : null}
        </>
      )}
    </Svg>
  );
}
