import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { EncabezadoPiloto } from '@/components/Encabezado';
import { FilaChips } from '@/components/FilaChips';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { Texto } from '@/components/Texto';
import { TunelAnillos } from '@/components/TunelAnillos';
import { numero } from '@/data/fechas';
import { HangarView } from '@/hangar/HangarView';
import { TarjetaMision } from '@/features/misiones/TarjetaMision';
import { FILTROS_MISION, filtrarMisiones, type FiltroMision } from '@/features/misiones/logica';
import { vistaHangar } from '@/features/unidades/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/**
 * 01 · Inicio.
 * Reúne el visor de la unidad equipada, una misión y las tres cifras del piloto.
 * El filtro de esta pantalla es estado local: no cambia el de Misiones.
 */
export default function Inicio() {
  const tema = useTema();
  const piloto = useCabina((estado) => estado.piloto);
  const misiones = useCabina((estado) => estado.misiones);
  const unidades = useCabina((estado) => estado.unidades);
  const variantes = useCabina((estado) => estado.variantes);
  const elegirMision = useCabina((estado) => estado.elegirMision);
  const activaId = useCabina((estado) => estado.misionActivaId);
  const [filtro, setFiltro] = useState<FiltroMision>('todas');

  const unidad = unidades.find((item) => item.id === piloto.unidadId) ?? unidades[0];
  const visibles = filtrarMisiones(misiones, filtro);
  const mision = visibles.find((item) => item.id === activaId) ?? visibles[0];
  const vista = unidad ? vistaHangar(unidad, variantes) : null;

  return (
    <MarcoPantalla>
      <EncabezadoPiloto />
      <TunelAnillos reducirEfectos={tema.reducirEfectos} />
      {unidad && vista ? (
        <Panel>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Texto variante="etiqueta" color={tema.colores.c1}>
              Hangar · unidad equipada
            </Texto>
            <Texto variante="etiqueta" color={tema.colores.textoSuave}>
              {unidad.bahia}
            </Texto>
          </View>
          <Texto variante="etiqueta" color={tema.colores.exito}>
            Ensamblaje 100%
          </Texto>
          <HangarView
            unitId={vista.unitId}
            parts={vista.parts}
            themeColor={vista.themeColor}
            complexion={vista.complexion}
            reducirEfectos={tema.reducirEfectos}
            interactivo={false}
            altura={210}
          />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
            }}
          >
            <View>
              <Texto variante="etiqueta" color={tema.colores.textoSuave}>
                {unidad.codigo}
              </Texto>
              <Texto variante="subtitulo">{unidad.nombre}</Texto>
            </View>
            <Texto variante="etiqueta" color={tema.colores.exito}>
              Equipada
            </Texto>
          </View>
        </Panel>
      ) : null}

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Texto variante="subtitulo">Misiones activas</Texto>
        <Texto variante="etiqueta" color={tema.colores.textoSuave}>
          {mision
            ? `${String(visibles.findIndex((item) => item.id === mision.id) + 1).padStart(2, '0')} / ${String(visibles.length).padStart(2, '0')}`
            : '00 / 00'}
        </Texto>
      </View>
      <FilaChips opciones={FILTROS_MISION} activo={filtro} alElegir={setFiltro} />
      {mision ? (
        <TarjetaMision
          mision={mision}
          compacta
          alAbrir={() => {
            elegirMision(mision.id);
            router.push('/misiones');
          }}
        />
      ) : (
        <Texto color={tema.colores.textoSuave}>No hay misiones con este filtro.</Texto>
      )}

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Cifra etiqueta="Completadas" valor={numero(piloto.completadas)} />
        <Cifra etiqueta="Racha" valor={`${piloto.racha} días`} />
        <Cifra etiqueta="XP piloto" valor={numero(piloto.xp)} />
      </View>
    </MarcoPantalla>
  );
}

function Cifra({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const tema = useTema();
  return (
    <Panel style={{ flex: 1, alignItems: 'center' }}>
      <Texto variante="etiqueta" color={tema.colores.textoTenue} centrado>
        {etiqueta}
      </Texto>
      <Texto variante="numero" color={tema.colores.aviso} centrado>
        {valor}
      </Texto>
    </Panel>
  );
}
