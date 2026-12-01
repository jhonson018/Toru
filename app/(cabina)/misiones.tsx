import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';

import { FilaChips } from '@/components/FilaChips';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import { TarjetaMision } from '@/features/misiones/TarjetaMision';
import { FILTROS_MISION, filtrarMisiones, type FiltroMision } from '@/features/misiones/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/**
 * 02 · Misiones.
 * El carrusel es un ScrollView horizontal con `snapToInterval`:
 * al soltar, la tarjeta se encaja. El índice sale de cuántos
 * píxeles se desplazó, no de un estado que haya que ir sincronizando a mano.
 */
export default function Misiones() {
  const tema = useTema();
  const { width } = useWindowDimensions();
  const ancho = Math.min(width, 480);
  const tarjeta = Math.round(ancho * 0.84);
  const paso = tarjeta + 12;
  const misiones = useCabina((estado) => estado.misiones);
  const unidades = useCabina((estado) => estado.unidades);
  const elegirMision = useCabina((estado) => estado.elegirMision);
  const alternarObjetivo = useCabina((estado) => estado.alternarObjetivo);
  const completarMision = useCabina((estado) => estado.completarMision);
  const [filtro, setFiltro] = useState<FiltroMision>('todas');
  const [indice, setIndice] = useState(1);
  const lista = useRef<ScrollViewInstance>(null);
  const yaColocado = useRef(false);
  const indicePrevio = useRef(1);

  const visibles = filtrarMisiones(misiones, filtro);

  useEffect(() => {
    // No depende de `visibles`: ese array es nuevo en cada render
    // y el efecto se cancelaría solo antes de llegar a desplazar.
    if (yaColocado.current || paso <= 0) return;
    const activas = filtrarMisiones(useCabina.getState().misiones, 'todas');
    const posicion = Math.max(
      0,
      activas.findIndex((mision) => mision.id === 'm2'),
    );
    const marco = requestAnimationFrame(() => {
      lista.current?.scrollTo({ x: posicion * paso, animated: false });
    });
    setIndice(posicion);
    yaColocado.current = true;
    return () => cancelAnimationFrame(marco);
  }, [paso]);

  useEffect(() => {
    if (indicePrevio.current === indice) return;
    indicePrevio.current = indice;
    tocar('carrusel');
  }, [indice]);

  return (
    <MarcoPantalla scroll={false}>
      <View
        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}
      >
        <View>
          <Texto variante="titulo">Misiones</Texto>
          <Texto variante="etiqueta" color={tema.colores.textoSuave}>
            Desliza para cambiar de misión
          </Texto>
        </View>
        <Texto variante="numero" color={tema.colores.c1}>
          {visibles.length === 0
            ? '00 / 00'
            : `${String(indice + 1).padStart(2, '0')} / ${String(visibles.length).padStart(2, '0')}`}
        </Texto>
      </View>
      <FilaChips
        opciones={FILTROS_MISION}
        activo={filtro}
        alElegir={(id) => {
          setFiltro(id);
          setIndice(0);
          lista.current?.scrollTo({ x: 0, animated: false });
        }}
      />
      {visibles.length === 0 ? (
        <Texto color={tema.colores.textoSuave}>No hay misiones con este filtro.</Texto>
      ) : (
        <ScrollView
          ref={lista}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={paso}
          decelerationRate="fast"
          contentContainerStyle={{ paddingRight: 8 }}
          onMomentumScrollEnd={(evento) => {
            const siguiente = Math.round(evento.nativeEvent.contentOffset.x / paso);
            const seguro = Math.max(0, Math.min(visibles.length - 1, siguiente));
            setIndice(seguro);
            const mision = visibles[seguro];
            if (mision) elegirMision(mision.id);
          }}
          style={{ flex: 1 }}
        >
          {visibles.map((mision) => {
            const unidad = unidades.find((item) => item.id === mision.unidadId);
            return (
              <View key={mision.id} style={{ width: tarjeta, marginRight: 12 }}>
                <ScrollView showsVerticalScrollIndicator={false}>
                  <TarjetaMision
                    mision={mision}
                    unidad={unidad}
                    alAlternar={(objetivoId) => alternarObjetivo(mision.id, objetivoId)}
                    alEditar={() => router.push(`/mision/${mision.id}/editar`)}
                    alCompletar={() => {
                      const cierre = completarMision(mision.id);
                      if (!cierre) return;
                      tocar('completada', { xp: cierre.xpGanada });
                      router.push(`/mision/${mision.id}/completada`);
                    }}
                  />
                </ScrollView>
              </View>
            );
          })}
        </ScrollView>
      )}
    </MarcoPantalla>
  );
}
