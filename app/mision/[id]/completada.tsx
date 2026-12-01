import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { BarraXp } from '@/components/Barras';
import { Boton } from '@/components/Boton';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { Texto } from '@/components/Texto';
import { TunelAnillos } from '@/components/TunelAnillos';
import { formatoDuracion, numero } from '@/data/fechas';
import { HangarView } from '@/hangar/HangarView';
import { vistaHangar } from '@/features/unidades/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/**
 * 04 · Misión completada.
 * Lee el informe que guardó `completarMision`. Si recargas la página,
 * ese informe se pierde (no está en el repositorio) y se reconstruye
 * con la misión ya cerrada.
 */
export default function MisionCompletada() {
  const tema = useTema();
  const { id } = useLocalSearchParams<{ id: string }>();
  const misionId = Array.isArray(id) ? id[0] : id;
  const cierre = useCabina((estado) => estado.ultimoCierre);
  const misiones = useCabina((estado) => estado.misiones);
  const piloto = useCabina((estado) => estado.piloto);
  const unidades = useCabina((estado) => estado.unidades);
  const variantes = useCabina((estado) => estado.variantes);
  const mision = misiones.find((item) => item.id === misionId);
  const informe = cierre && cierre.misionId === misionId ? cierre : null;
  const unidad = unidades.find((item) => item.id === (mision?.unidadId ?? piloto.unidadId));
  const vista = unidad ? vistaHangar(unidad, variantes) : null;
  const siguiente = misiones.find((item) => item.estado === 'activa');

  const escala = useSharedValue(tema.reducirEfectos ? 1 : 0.4);
  useEffect(() => {
    escala.value = withTiming(1, { duration: tema.reducirEfectos ? 0 : 420 });
  }, [escala, tema.reducirEfectos]);
  const marca = useAnimatedStyle(() => ({ transform: [{ scale: escala.value }] }));

  const xp = informe?.xpGanada ?? mision?.xp ?? 0;
  const nivel = informe?.nivel ?? piloto.nivel;
  const xpActual = informe?.xp ?? piloto.xp;
  const xpNivel = informe?.xpNivel ?? piloto.xpNivel;
  const hechos = informe?.hechos ?? mision?.objetivos.length ?? 0;
  const total = informe?.total ?? mision?.objetivos.length ?? 0;
  const duracion = formatoDuracion(informe?.duracionMs ?? 0);

  return (
    <MarcoPantalla>
      <TunelAnillos reducirEfectos={tema.reducirEfectos} />
      <Texto variante="etiqueta" color={tema.colores.textoSuave} centrado>
        Informe de misión
      </Texto>
      {vista ? (
        <HangarView
          unitId={vista.unitId}
          parts={vista.parts}
          themeColor={vista.themeColor}
          complexion={vista.complexion}
          reducirEfectos={tema.reducirEfectos}
          interactivo={false}
          altura={220}
        />
      ) : null}
      <Animated.View style={[{ alignItems: 'center' }, marca]}>
        <Svg width={88} height={88}>
          <Circle cx={44} cy={44} r={36} stroke={tema.colores.aviso} strokeWidth={3} fill="none" />
          <Path d="M28 46 L40 58 L62 32" stroke={tema.colores.aviso} strokeWidth={4} fill="none" />
        </Svg>
      </Animated.View>
      <Texto variante="titulo" centrado>
        Misión completada
      </Texto>
      <Texto variante="subtitulo" centrado color={tema.colores.c1}>
        {mision?.nombre ?? 'Misión'}
      </Texto>
      <Texto centrado color={tema.colores.textoSuave}>
        Objetivo cumplido. Buen trabajo, piloto.
      </Texto>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Dato etiqueta="XP ganada" valor={`+${numero(xp)}`} />
        <Dato etiqueta="Tiempo" valor={duracion} />
        <Dato etiqueta="Sub-obj." valor={`${hechos}/${total}`} />
      </View>

      <Panel>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Texto variante="etiqueta">Nivel de piloto {String(nivel).padStart(2, '0')}</Texto>
          <Texto variante="etiqueta">
            {numero(xpActual)} / {numero(xpNivel)} XP
          </Texto>
        </View>
        <BarraXp valor={xpActual} maximo={xpNivel} />
      </Panel>

      <Panel>
        <Texto variante="etiqueta" color={tema.colores.c1}>
          Sys.log
        </Texto>
        <Texto color={tema.colores.textoSuave}>{mision?.codigo ?? 'Misión'} completada.</Texto>
        <Texto color={tema.colores.textoSuave}>+{numero(xp)} XP transferidos al piloto.</Texto>
        <Texto color={tema.colores.textoSuave}>Regresando a base.</Texto>
      </Panel>

      <Boton titulo="VOLVER AL HANGAR" alPulsar={() => router.navigate('/hangar')} />
      {siguiente ? (
        <Boton
          titulo="SIGUIENTE MISIÓN ›"
          variante="secundario"
          alPulsar={() => {
            useCabina.getState().elegirMision(siguiente.id);
            router.navigate('/misiones');
          }}
        />
      ) : null}
    </MarcoPantalla>
  );
}

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const tema = useTema();
  return (
    <Panel style={{ flex: 1 }}>
      <Texto variante="etiqueta" color={tema.colores.textoTenue} centrado>
        {etiqueta}
      </Texto>
      <Texto
        variante="numero"
        color={tema.colores.aviso}
        centrado
        style={{ fontSize: tema.px(14) }}
      >
        {valor}
      </Texto>
    </Panel>
  );
}
