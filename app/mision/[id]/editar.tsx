import { router, useLocalSearchParams } from 'expo-router';

import { EncabezadoPagina } from '@/components/Encabezado';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Texto } from '@/components/Texto';
import { FormularioMision } from '@/features/misiones/FormularioMision';
import { misionABorrador } from '@/features/misiones/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/** La misma pieza que «Nueva misión», con los datos de una misión ya creada. */
export default function EditarMision() {
  const tema = useTema();
  const { id } = useLocalSearchParams<{ id: string }>();
  const misionId = Array.isArray(id) ? id[0] : id;
  const mision = useCabina((estado) => estado.misiones.find((item) => item.id === misionId));
  const actualizarMision = useCabina((estado) => estado.actualizarMision);

  return (
    <MarcoPantalla>
      <EncabezadoPagina titulo="EDITAR MISIÓN" />
      {mision ? (
        <FormularioMision
          codigo={mision.codigo}
          inicial={misionABorrador(mision)}
          textoBoton="GUARDAR CAMBIOS"
          alEnviar={(borrador) => {
            const resultado = actualizarMision(mision.id, borrador);
            if (!resultado.ok) return;
            router.back();
          }}
        />
      ) : (
        <Texto color={tema.colores.peligro}>No encuentro esa misión.</Texto>
      )}
    </MarcoPantalla>
  );
}
