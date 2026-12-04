import { useWindowDimensions, View } from 'react-native';
import type { ReactNode } from 'react';

import { useTema } from '@/theme/TemaProvider';
import { BarraEstado, EtiquetaSistema, Navegacion } from '@/ui/cromo';
import type { IdFondo } from '@/ui/estrellas';
import { ProveedorFase } from '@/ui/fase';
import { FondoVivo } from '@/ui/FondoVivo';

/**
 * Lienzo de diseño: 390×844 pt.
 *
 * La spec pide escala uniforme por el ancho. En un teléfono más ancho
 * todo crece igual, sin reordenar los paneles.
 */

type Nav = 'inicio' | 'misiones' | 'hangar' | 'perfil' | null;

type Props = {
  id: IdFondo;
  mfd: number;
  /** `null` enseña la barra sin pestaña activa (pantalla Nueva misión). */
  nav?: Nav;
  ocultarNav?: boolean;
  destello?: boolean;
  children: ReactNode;
};

export function Lienzo({
  id,
  mfd,
  nav = null,
  ocultarNav = false,
  destello = false,
  children,
}: Props) {
  const tema = useTema();
  const { width } = useWindowDimensions();
  const escala = width / 390;

  return (
    <View style={{ flex: 1, backgroundColor: '#000000', alignItems: 'center' }}>
      <View style={{ width: 390 * escala, height: 844 * escala, overflow: 'hidden' }}>
        <View
          style={{
            width: 390,
            height: 844,
            backgroundColor: tema.altoContraste ? '#000000' : tema.cromo.fondo,
            transformOrigin: 'top left',
            transform: [{ scale: escala }],
          }}
        >
          <ProveedorFase reducir={tema.reducirEfectos} fps={30}>
            {tema.altoContraste ? null : (
              <FondoVivo
                id={id}
                cromo={tema.cromo}
                reducir={tema.reducirEfectos}
                destello={destello}
              />
            )}
            <View
              pointerEvents="box-none"
              style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 844 }}
            >
              {children}
              <BarraEstado cromo={tema.cromo} />
              <EtiquetaSistema cromo={tema.cromo} mfd={mfd} />
              {ocultarNav ? null : <Navegacion cromo={tema.cromo} activa={nav} estilo="muesca" />}
            </View>
          </ProveedorFase>
        </View>
      </View>
    </View>
  );
}
