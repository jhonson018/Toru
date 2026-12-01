import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { BarraXp } from '@/components/Barras';
import { FilaChips } from '@/components/FilaChips';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { SiluetaUnidad } from '@/components/SiluetaUnidad';
import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import { numero } from '@/data/fechas';
import type { Unidad } from '@/data/tipos';
import { HangarView } from '@/hangar/HangarView';
import { desbloqueada, progresoDesbloqueo, vistaHangar } from '@/features/unidades/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

type FiltroHangar = 'nivel' | 'poder' | 'abiertas';

const FILTROS: { id: FiltroHangar; etiqueta: string }[] = [
  { id: 'nivel', etiqueta: 'Por nivel' },
  { id: 'poder', etiqueta: 'Por poder' },
  { id: 'abiertas', etiqueta: 'Desbloqueadas' },
];

/** 05 · Hangar. La barra de XP es la del hangar, distinta de la del piloto. */
export default function Hangar() {
  const tema = useTema();
  const piloto = useCabina((estado) => estado.piloto);
  const unidades = useCabina((estado) => estado.unidades);
  const variantes = useCabina((estado) => estado.variantes);
  const equiparUnidad = useCabina((estado) => estado.equiparUnidad);
  const [filtro, setFiltro] = useState<FiltroHangar>('nivel');
  const [aviso, setAviso] = useState<string | null>(null);

  const equipada = unidades.find((unidad) => unidad.id === piloto.unidadId) ?? unidades[0];
  const resto = ordenar(
    unidades.filter((unidad) => unidad.id !== equipada?.id),
    filtro,
    piloto.xpHangar,
  );
  const vista = equipada ? vistaHangar(equipada, variantes) : null;

  function abrir(unidad: Unidad) {
    if (!desbloqueada(piloto.xpHangar, unidad)) {
      setAviso(
        `${unidad.nombre} sigue cerrado. Faltan ${numero(unidad.xpRequerida - piloto.xpHangar)} XP.`,
      );
      tocar('error');
      return;
    }
    setAviso(null);
    if (equiparUnidad(unidad.id)) tocar('lock');
    router.push(`/unidad/${unidad.id}`);
  }

  return (
    <MarcoPantalla>
      <View
        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}
      >
        <View>
          <Texto variante="titulo">Hangar</Texto>
          <Texto variante="etiqueta" color={tema.colores.textoSuave}>
            Línea YJ · diez niveles · una activa
          </Texto>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Texto variante="etiqueta" color={tema.colores.textoTenue}>
            Poder actual
          </Texto>
          <Texto variante="numero" color={tema.colores.aviso}>
            {numero(equipada?.poder ?? 0)}
          </Texto>
        </View>
      </View>
      <FilaChips opciones={FILTROS} activo={filtro} alElegir={setFiltro} />
      {equipada && vista ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Abrir ${equipada.nombre}`}
          onPress={() => abrir(equipada)}
        >
          <Panel>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Texto variante="etiqueta" color={tema.colores.c1}>
                Bahía 01 · nivel {equipada.nivel} · {equipada.modelo}
              </Texto>
              <Texto variante="etiqueta" color={tema.colores.exito}>
                Equipada
              </Texto>
            </View>
            <HangarView
              unitId={vista.unitId}
              parts={vista.parts}
              themeColor={vista.themeColor}
              complexion={vista.complexion}
              reducirEfectos={tema.reducirEfectos}
              altura={200}
              onPartPress={() => router.push(`/editor?unidad=${equipada.id}`)}
            />
            <Texto variante="titulo">
              {equipada.codigo} {equipada.nombre}
            </Texto>
            <Texto variante="etiqueta" color={tema.colores.textoSuave}>
              XP hangar {numero(piloto.xpHangar)} / {numero(piloto.xpHangarNivel)} · nivel{' '}
              {piloto.nivelHangar}
            </Texto>
            <BarraXp valor={piloto.xpHangar} maximo={piloto.xpHangarNivel} />
          </Panel>
        </Pressable>
      ) : null}
      {aviso ? <Texto color={tema.colores.peligro}>{aviso}</Texto> : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {resto.map((unidad) => {
          const abierta = desbloqueada(piloto.xpHangar, unidad);
          const progreso = progresoDesbloqueo(piloto.xpHangar, unidad);
          return (
            <Pressable
              key={unidad.id}
              style={{ width: '50%', padding: 4 }}
              onPress={() => abrir(unidad)}
            >
              <Panel>
                <Texto variante="etiqueta" color={tema.colores.textoTenue}>
                  Nivel {unidad.nivel} · {unidad.modelo}
                  {abierta ? '' : ' · cerrado'}
                </Texto>
                <SiluetaUnidad
                  principal={unidad.principal}
                  secundario={unidad.secundario}
                  acento={unidad.acento}
                  tamano={52}
                />
                <Texto variante="subtitulo" style={{ fontSize: tema.px(13) }}>
                  {unidad.nombre}
                </Texto>
                {abierta ? (
                  <Texto variante="etiqueta" color={tema.colores.aviso}>
                    Poder {numero(unidad.poder)}
                  </Texto>
                ) : (
                  <Texto variante="etiqueta" color={tema.colores.c1}>
                    Desbloqueo {Math.round(progreso * 100)}%
                  </Texto>
                )}
                <BarraXp valor={abierta ? 1 : progreso} maximo={1} color={unidad.acento} />
              </Panel>
            </Pressable>
          );
        })}
      </View>
      <Texto
        variante="etiqueta"
        color={tema.colores.c1}
        onPress={() => router.push('/arsenal')}
        accessibilityRole="button"
      >
        Abrir arsenal ›
      </Texto>
    </MarcoPantalla>
  );
}

function ordenar(unidades: Unidad[], filtro: FiltroHangar, xpHangar: number): Unidad[] {
  const lista =
    filtro === 'abiertas'
      ? unidades.filter((unidad) => desbloqueada(xpHangar, unidad))
      : [...unidades];
  if (filtro === 'poder') lista.sort((a, b) => b.poder - a.poder);
  else lista.sort((a, b) => a.nivel - b.nivel);
  return lista;
}
