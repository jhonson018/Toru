import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { EncabezadoPagina } from '@/components/Encabezado';
import { FilaChips } from '@/components/FilaChips';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { Texto } from '@/components/Texto';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/**
 * 08 · Arsenal.
 * El filtro es un id de unidad. La lista sale de filtrar `armas`:
 * no hay una lista distinta por cada chip.
 */
export default function Arsenal() {
  const tema = useTema();
  const params = useLocalSearchParams<{ unidad?: string }>();
  const pedida = Array.isArray(params.unidad) ? params.unidad[0] : params.unidad;
  const unidades = useCabina((estado) => estado.unidades);
  const armas = useCabina((estado) => estado.armas);
  const piloto = useCabina((estado) => estado.piloto);
  const [unidadId, setUnidadId] = useState(pedida ?? piloto.unidadId);
  const unidad = unidades.find((item) => item.id === unidadId);
  const lista = armas.filter((arma) => arma.unidadId === unidadId);

  return (
    <MarcoPantalla>
      <EncabezadoPagina titulo="ARSENAL" />
      <Texto color={tema.colores.textoSuave}>
        {lista.length} piezas de {unidad?.nombre ?? 'la unidad'}. Cada unidad tiene su silueta de
        arma.
      </Texto>
      <FilaChips
        opciones={unidades.map((item) => ({ id: item.id, etiqueta: item.nombre }))}
        activo={unidadId}
        alElegir={setUnidadId}
      />
      {lista.map((arma) => (
        <Panel key={arma.id}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Texto variante="etiqueta" color={unidad?.acento ?? tema.colores.c1}>
              {arma.tipo}
            </Texto>
            <Texto variante="numero" color={tema.colores.aviso}>
              {arma.poder}
            </Texto>
          </View>
          <Texto variante="subtitulo">{arma.nombre}</Texto>
          <Texto color={tema.colores.textoSuave}>{arma.nota}</Texto>
        </Panel>
      ))}
      {lista.length === 0 ? <Texto>Esta unidad no tiene armas en el mock.</Texto> : null}
    </MarcoPantalla>
  );
}
