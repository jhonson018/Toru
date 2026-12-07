import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { FondoVivo } from '../fondo/FondoVivo';
import type { IdFondo } from '../fondo/pantallas';
import { FUENTE } from '../tema/fuentes';
import { useTema } from '../tema/tienda';
import { BarraPestanas, type IdPestana } from './BarraPestanas';
import { Cabecera } from './Cabecera';
import { Marco } from './Marco';

const RUTAS = {
  inicio: '/',
  misiones: '/misiones',
  hangar: '/hangar',
  perfil: '/perfil',
} as const;

type Props = {
  fondo: IdFondo;
  activa: IdPestana;
  varianteCabecera: 'piloto' | 'pantalla';
  kicker: string;
  titulo: string;
  contador?: string;
  nota: string;
};

export function PantallaBase({
  fondo,
  activa,
  varianteCabecera,
  kicker,
  titulo,
  contador,
  nota,
}: Props) {
  const tema = useTema();
  const router = useRouter();
  const variante = fondo === 'inicio' && tema.navInicio === 'pildora' ? 'pildora' : 'muescas';

  return (
    <Marco>
      <FondoVivo pantalla={fondo} />
      <Cabecera variante={varianteCabecera} kicker={kicker} titulo={titulo} contador={contador} />
      <View pointerEvents="none" style={{ position: 'absolute', top: 460, left: 46, width: 298 }}>
        <Text
          style={{
            color: tema.tenue,
            fontFamily: FUENTE.mono,
            fontSize: 8,
            letterSpacing: 0.4,
            textAlign: 'center',
          }}
        >
          {nota}
        </Text>
      </View>
      <BarraPestanas
        activa={activa}
        variante={variante}
        alElegir={(id) => router.navigate(RUTAS[id])}
        alNuevaMision={() => {
          // La pantalla 03 llega en la fase 2. El rombo ya late con háptica y sonido.
        }}
      />
    </Marco>
  );
}
