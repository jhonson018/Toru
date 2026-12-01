import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Boton } from '@/components/Boton';
import { EncabezadoPagina } from '@/components/Encabezado';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { Texto } from '@/components/Texto';
import { TunelAnillos } from '@/components/TunelAnillos';
import { tocar } from '@/feedback/retro';
import { RANURAS } from '@/data/tipos';
import { HangarView } from '@/hangar/HangarView';
import { vistaHangar } from '@/features/unidades/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

const PASOS = ['Armazón', 'Actuadores', 'Blindaje', 'Calcas'];

/**
 * 06 · Unidad completa.
 * Los cuatro pasos son el hueco de la animación de ensamble.
 * Rive los sustituiría por una timeline; hoy avanzas con un botón
 * para ver el orden sin añadir ese peso al proyecto.
 */
export default function UnidadCompleta() {
  const tema = useTema();
  const { id } = useLocalSearchParams<{ id: string }>();
  const unidadId = Array.isArray(id) ? id[0] : id;
  const unidad = useCabina((estado) => estado.unidades.find((item) => item.id === unidadId));
  const variantes = useCabina((estado) => estado.variantes);
  const [paso, setPaso] = useState(0);
  const vista = unidad ? vistaHangar(unidad, variantes) : null;

  return (
    <MarcoPantalla>
      <EncabezadoPagina titulo={unidad?.nombre ?? 'UNIDAD'} />
      <TunelAnillos reducirEfectos={tema.reducirEfectos} />
      {unidad && vista ? (
        <>
          <HangarView
            unitId={vista.unitId}
            parts={vista.parts}
            themeColor={vista.themeColor}
            complexion={vista.complexion}
            reducirEfectos={tema.reducirEfectos}
            altura={230}
            onPartPress={() => router.push(`/editor?unidad=${unidad.id}`)}
          />
          <Panel>
            <Texto variante="etiqueta" color={tema.colores.c1}>
              Secuencia de ensamble · paso {paso + 1} de 4
            </Texto>
            <Texto variante="titulo">{PASOS[paso]}</Texto>
            <Texto color={tema.colores.textoSuave}>
              {unidad.complexion === 'pesado'
                ? 'Armazón pesado, con pistones dobles.'
                : unidad.complexion === 'ligero'
                  ? 'Armazón ligero, con rieles finos.'
                  : 'Armazón de línea, el de la bahía.'}
            </Texto>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {PASOS.map((nombre, indice) => (
                <View
                  key={nombre}
                  style={{
                    flex: 1,
                    height: 6,
                    borderRadius: 99,
                    backgroundColor: indice <= paso ? tema.colores.c1 : 'rgba(255,255,255,0.12)',
                  }}
                />
              ))}
            </View>
            <Boton
              titulo={paso === PASOS.length - 1 ? 'FIJAR ENSAMBLE' : 'SIGUIENTE PASO'}
              sonido="ninguno"
              alPulsar={() => {
                if (paso === PASOS.length - 1) {
                  tocar('lock');
                  return;
                }
                tocar('ensamble');
                setPaso(paso + 1);
              }}
            />
          </Panel>
          <Panel>
            <Texto variante="etiqueta">Ranuras</Texto>
            {RANURAS.map((ranura) => (
              <View
                key={ranura.id}
                style={{ flexDirection: 'row', justifyContent: 'space-between' }}
              >
                <Texto>{ranura.nombre}</Texto>
                <Texto
                  variante="etiqueta"
                  color={paso === PASOS.length - 1 ? tema.colores.exito : tema.colores.textoTenue}
                >
                  {paso === PASOS.length - 1 ? 'LOCK' : '—'}
                </Texto>
              </View>
            ))}
          </Panel>
          <Boton
            titulo="EDITOR DE PIEZAS"
            alPulsar={() => router.push(`/editor?unidad=${unidad.id}`)}
          />
          <Boton
            titulo="ARSENAL"
            variante="secundario"
            alPulsar={() => router.push(`/arsenal?unidad=${unidad.id}`)}
          />
        </>
      ) : (
        <Texto color={tema.colores.peligro}>No encuentro esa unidad.</Texto>
      )}
    </MarcoPantalla>
  );
}
