import { router } from 'expo-router';

import { EncabezadoPagina } from '@/components/Encabezado';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Texto } from '@/components/Texto';
import { FormularioMision } from '@/features/misiones/FormularioMision';
import { borradorVacio, codigoNuevo } from '@/features/misiones/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/**
 * 03 · Nueva misión.
 * Al desplegar, la misión entra en el store y el carrusel puede enseñarla.
 */
export default function NuevaMision() {
  const tema = useTema();
  const cantidad = useCabina((estado) => estado.misiones.length);
  const guardado = useCabina((estado) => estado.borrador);
  const guardarBorrador = useCabina((estado) => estado.guardarBorrador);
  const desplegarMision = useCabina((estado) => estado.desplegarMision);
  const codigo = codigoNuevo(cantidad);

  return (
    <MarcoPantalla>
      <EncabezadoPagina
        titulo="NUEVA MISIÓN"
        alCerrar={() => router.navigate('/')}
        derecha={
          <Texto variante="etiqueta" color={tema.colores.aviso}>
            Borrador
          </Texto>
        }
      />
      <FormularioMision
        codigo={codigo}
        inicial={guardado ?? borradorVacio()}
        textoBoton="DESPLEGAR MISIÓN"
        alGuardarBorrador={guardarBorrador}
        alEnviar={(borrador) => {
          const resultado = desplegarMision(borrador);
          if (!resultado.ok) return;
          router.navigate('/misiones');
        }}
      />
    </MarcoPantalla>
  );
}
