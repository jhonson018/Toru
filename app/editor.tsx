import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { EncabezadoPagina } from '@/components/Encabezado';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { Texto } from '@/components/Texto';
import { TunelAnillos } from '@/components/TunelAnillos';
import { tocar } from '@/feedback/retro';
import { RANURAS, type Ranura } from '@/data/tipos';
import { HangarView } from '@/hangar/HangarView';
import {
  sumaEquipo,
  varianteEquipada,
  vistaHangar,
  type CambioPieza,
} from '@/features/unidades/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/**
 * 07 · Editor de piezas.
 * `vistaPrevia` es local: la unidad del store no cambia hasta APLICAR.
 * COMPARAR enseña el «antes» en el visor. El delta verde o rojo
 * sale de restar las sumas, no de un texto escrito a mano.
 */
export default function Editor() {
  const tema = useTema();
  const params = useLocalSearchParams<{ unidad?: string }>();
  const pedida = Array.isArray(params.unidad) ? params.unidad[0] : params.unidad;
  const piloto = useCabina((estado) => estado.piloto);
  const unidades = useCabina((estado) => estado.unidades);
  const variantes = useCabina((estado) => estado.variantes);
  const aplicarVariante = useCabina((estado) => estado.aplicarVariante);
  const unidad = unidades.find((item) => item.id === (pedida ?? piloto.unidadId)) ?? unidades[0];

  const [ranura, setRanura] = useState<Ranura>('hombroDer');
  const [vistaPrevia, setVistaPrevia] = useState<string | null>(null);
  const [comparar, setComparar] = useState(false);

  if (!unidad) {
    return (
      <MarcoPantalla>
        <Texto>No hay unidad.</Texto>
      </MarcoPantalla>
    );
  }

  const cambio: CambioPieza | undefined =
    vistaPrevia && !comparar ? { ranura, varianteId: vistaPrevia } : undefined;
  const vista = vistaHangar(unidad, variantes, cambio);
  const antes = sumaEquipo(unidad, variantes);
  const despues = sumaEquipo(
    unidad,
    variantes,
    vistaPrevia ? { ranura, varianteId: vistaPrevia } : undefined,
  );
  const opciones = variantes.filter(
    (item) => item.unidadId === unidad.id && item.ranura === ranura,
  );
  const equipadaId = unidad.equipo[ranura];

  function elegir(id: string) {
    const siguiente = sumaEquipo(unidad, variantes, { ranura, varianteId: id });
    tocar(siguiente.poder >= antes.poder ? 'sube' : 'baja');
    setVistaPrevia(id === equipadaId ? null : id);
    setComparar(false);
  }

  return (
    <MarcoPantalla>
      <EncabezadoPagina
        titulo="EDITOR DE PIEZAS"
        derecha={
          <Texto variante="etiqueta" color={tema.colores.textoSuave}>
            {unidad.codigo}
          </Texto>
        }
      />
      <TunelAnillos reducirEfectos={tema.reducirEfectos} />
      <Panel>
        <Texto variante="etiqueta" color={tema.colores.c1}>
          Vista de montaje {comparar ? '· antes' : vistaPrevia ? '· vista previa' : ''}
        </Texto>
        <HangarView
          unitId={vista.unitId}
          parts={vista.parts}
          themeColor={vista.themeColor}
          complexion={vista.complexion}
          reducirEfectos={tema.reducirEfectos}
          altura={220}
          onPartPress={(partId) => {
            const pieza = variantes.find((item) => item.id === partId);
            if (pieza) setRanura(pieza.ranura);
          }}
        />
        <Texto variante="etiqueta" color={tema.colores.textoTenue}>
          En la web, arrastra para girar. Pulsa una pieza para elegir su ranura.
        </Texto>
      </Panel>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {RANURAS.map((item) => {
          const activa = item.id === ranura;
          return (
            <Pressable
              key={item.id}
              onPress={() => {
                tocar('toque');
                setRanura(item.id);
                setVistaPrevia(null);
              }}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 8,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: activa ? tema.colores.aviso : tema.colores.linea,
              }}
            >
              <Texto
                variante="etiqueta"
                color={activa ? tema.colores.aviso : tema.colores.textoSuave}
              >
                {item.nombre}
              </Texto>
            </Pressable>
          );
        })}
      </View>

      <Texto variante="etiqueta">
        Variantes · {RANURAS.find((item) => item.id === ranura)?.nombre}
      </Texto>
      {opciones.map((opcion) => {
        const marcada = (vistaPrevia ?? equipadaId) === opcion.id;
        const esLaEquipada = opcion.id === equipadaId;
        return (
          <Pressable key={opcion.id} onPress={() => elegir(opcion.id)}>
            <Panel style={{ borderColor: marcada ? tema.colores.aviso : tema.colores.linea }}>
              <Texto variante="etiqueta" color={tema.colores.c1}>
                {opcion.codigo}
              </Texto>
              <Texto variante="subtitulo">{opcion.nombre}</Texto>
              <Texto
                variante="etiqueta"
                color={esLaEquipada ? tema.colores.exito : tema.colores.textoTenue}
              >
                {esLaEquipada ? 'Equipada' : marcada ? 'Vista previa' : 'Cambiar pieza'}
              </Texto>
            </Panel>
          </Pressable>
        );
      })}

      <Panel>
        <Texto variante="etiqueta">Antes → después</Texto>
        <Delta nombre="Blindaje" antes={antes.blindaje} despues={despues.blindaje} />
        <Delta nombre="Movilidad" antes={antes.movilidad} despues={despues.movilidad} />
        <Delta nombre="Poder" antes={antes.poder} despues={despues.poder} />
      </Panel>

      <Boton
        titulo="APLICAR"
        sonido="ninguno"
        deshabilitado={!vistaPrevia}
        alPulsar={() => {
          if (!vistaPrevia) return;
          aplicarVariante(unidad.id, ranura, vistaPrevia);
          setVistaPrevia(null);
          tocar('lock');
        }}
      />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Boton
            titulo="COMPARAR"
            variante="secundario"
            sonido="ninguno"
            deshabilitado={!vistaPrevia}
            alPulsar={() => {
              setComparar((valor) => !valor);
              tocar('comparar');
            }}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Boton
            titulo="RESTABLECER"
            variante="secundario"
            alPulsar={() => {
              setVistaPrevia(null);
              setComparar(false);
            }}
          />
        </View>
      </View>
      <Texto variante="etiqueta" color={tema.colores.textoTenue}>
        Equipada ahora: {varianteEquipada(unidad, variantes, ranura)?.nombre ?? '—'}
      </Texto>
    </MarcoPantalla>
  );
}

function Delta({ nombre, antes, despues }: { nombre: string; antes: number; despues: number }) {
  const tema = useTema();
  const delta = despues - antes;
  const color =
    delta > 0 ? tema.colores.exito : delta < 0 ? tema.colores.peligro : tema.colores.textoSuave;
  const signo = delta > 0 ? `+${delta}` : String(delta);
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Texto>{nombre}</Texto>
      <Texto>
        {antes} → {despues} <Texto color={color}>{signo}</Texto>
      </Texto>
    </View>
  );
}
