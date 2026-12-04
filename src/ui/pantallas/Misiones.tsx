import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { formatoLimite } from '@/data/fechas';
import { tocar } from '@/feedback/retro';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';
import { Boton, Chip, MarcoFijado, Medidor, Panel } from '@/ui/cromo';
import { Foto } from '@/ui/Foto';
import { Lienzo } from '@/ui/Lienzo';
import { Linea } from '@/ui/Linea';
import { colorPrioridad, cuentaAtras, energia, hechos } from '@/ui/misionVista';

/**
 * 02 · Misiones, con el carrusel 02b / 02c / 02d.
 * Deslizar cambia la tarjeta activa. COMPLETAR abre el informe.
 */

const FONDO = ['02d', '02', '02b', '02c', '02'] as const;

export function PantallaMisiones() {
  const tema = useTema();
  const c = tema.cromo;
  const misiones = useCabina((estado) => estado.misiones);
  const alternar = useCabina((estado) => estado.alternarObjetivo);
  const activaId = useCabina((estado) => estado.misionActivaId);
  const inicial = Math.max(
    0,
    misiones.findIndex((item) => item.id === activaId),
  );
  const [indice, setIndice] = useState(inicial < 0 ? 1 : inicial);
  const mision = misiones[indice];
  if (!mision) return null;
  const pct = energia(mision);
  const color = colorPrioridad(mision.prioridad, c);
  const fondo = FONDO[indice] ?? '02';

  function mover(delta: number) {
    const siguiente = Math.min(misiones.length - 1, Math.max(0, indice + delta));
    if (siguiente === indice) {
      tocar('error');
      return;
    }
    tocar('carrusel');
    setIndice(siguiente);
    useCabina.getState().elegirMision(misiones[siguiente].id);
  }

  return (
    <Lienzo id={fondo} mfd={2} nav="misiones">
      <Linea x={34} y={74} familia="T800" tam={15} ls={1.5} color={c.texto}>
        MISIONES
      </Linea>
      <Linea x={34} y={90} familia="M" tam={6.8} ls={1} color={c.tenue}>
        DESLIZA PARA CAMBIAR DE MISIÓN
      </Linea>
      <Linea x={376} y={74} familia="T700" tam={13} color={c.cian} align="end">
        {`${String(indice + 1).padStart(2, '0')} / 0${misiones.length}`}
      </Linea>
      <Panel x={70} y={100} w={250} h={628} cromo={c} borde={c.cian2} corte={12} pestana hi />
      <MarcoFijado x={64} y={108} w={262} h={626} cromo={c} />
      <Foto x={72} y={102} w={100} h={166} />
      <Linea x={80} y={252} familia="M" tam={6} ls={0.8} color={c.apagado}>
        ARMADURA
      </Linea>
      <Linea x={164} y={254} familia="T800" tam={11} color={c.ambar} align="end">
        {`${pct}%`}
      </Linea>
      <Medidor x={80} y={257} n={10} ancho={78} alto={4} pct={pct} cromo={c} />
      <Chip
        x={179}
        y={114}
        w={78}
        h={17}
        texto={mision.prioridad.toUpperCase()}
        cromo={c}
        relleno={mision.prioridad !== 'media'}
        color={color}
        tam={8}
      />
      <Linea x={174} y={156} familia="B700" tam={17} color={c.texto} ancho={140}>
        {mision.nombre}
      </Linea>
      <Linea x={174} y={197} familia="B500" tam={11} color={c.texto2} ancho={140}>
        {mision.objetivo}
      </Linea>
      <Linea x={174} y={232} familia="M" tam={6.4} ls={0.6} color={c.cian}>
        PIEZAS = SUB-OBJ.
      </Linea>
      <Linea x={82} y={288} familia="M" tam={7} ls={1.4} color={c.apagado}>
        FECHA LÍMITE
      </Linea>
      <Linea x={188} y={288} familia="M" tam={7} ls={1.4} color={c.apagado}>
        RESTANTE
      </Linea>
      <Linea x={266} y={288} familia="M" tam={7} ls={1.4} color={c.apagado}>
        SUB-OBJ.
      </Linea>
      <Linea x={82} y={307} familia="B700" tam={12.5} color={c.texto}>
        {formatoLimite(mision.limite)}
      </Linea>
      <Linea x={188} y={307} familia="B700" tam={12.5} color={color}>
        {cuentaAtras(mision)}
      </Linea>
      <Linea x={266} y={307} familia="B700" tam={12.5} color={c.texto}>
        {`${hechos(mision)}/${mision.objetivos.length}`}
      </Linea>
      <Linea x={86} y={340} familia="M" tam={7.5} ls={1.4} color={c.cian}>
        LISTA DE OBJETIVOS
      </Linea>
      <Linea x={304} y={340} familia="M" tam={7.5} color={c.cian} align="end">
        {`${hechos(mision)}/${mision.objetivos.length}`}
      </Linea>
      {mision.objetivos.slice(0, 9).map((objetivo, i) => (
        <FilaObjetivo
          key={objetivo.id}
          n={i + 1}
          y={358 + i * 26.5}
          titulo={objetivo.titulo}
          hecho={objetivo.hecho}
          actual={!objetivo.hecho && mision.objetivos.findIndex((item) => !item.hecho) === i}
          onPress={() => alternar(mision.id, objetivo.id)}
        />
      ))}
      <Linea x={88} y={618} familia="M" tam={7.5} ls={1.4} color={c.cian}>
        NOTAS DE CAMPO
      </Linea>
      <Linea x={300} y={618} familia="M" tam={7.5} color={c.tenue} align="end">
        {`LOG-0${indice + 1}`}
      </Linea>
      <Linea x={116} y={632} familia="M" tam={8} color={c.texto2} ancho={180}>
        {`> ${mision.notas.slice(0, 28)}`}
      </Linea>
      <Boton
        x={78}
        y={670}
        w={160}
        h={46}
        texto="COMPLETAR"
        cromo={c}
        onPress={() => {
          const cierre = useCabina.getState().completarMision(mision.id);
          if (!cierre) {
            tocar('error');
            return;
          }
          tocar('completada', { xp: cierre.xpGanada });
          router.push(`/mision/${mision.id}/completada`);
        }}
      />
      <Boton
        x={246}
        y={670}
        w={66}
        h={46}
        texto="EDITAR"
        cromo={c}
        variante="secundario"
        tam={10}
        onPress={() => router.push(`/mision/${mision.id}/editar`)}
      />
      <Pressable
        accessibilityLabel="ANTERIOR"
        onPress={() => mover(-1)}
        style={{ position: 'absolute', left: 8, top: 600, width: 50, height: 70 }}
      />
      <Pressable
        accessibilityLabel="SIGUIENTE"
        onPress={() => mover(1)}
        style={{ position: 'absolute', left: 332, top: 600, width: 50, height: 70 }}
      />
      <Linea x={30} y={658} familia="M" tam={6} ls={0.6} color={c.cian}>
        ANTERIOR
      </Linea>
      <Linea x={360} y={658} familia="M" tam={6} ls={0.6} color={c.cian} align="end">
        SIGUIENTE
      </Linea>
    </Lienzo>
  );
}

function FilaObjetivo({
  n,
  y,
  titulo,
  hecho,
  actual,
  onPress,
}: {
  n: number;
  y: number;
  titulo: string;
  hecho: boolean;
  actual: boolean;
  onPress: () => void;
}) {
  const c = useTema().cromo;
  return (
    <>
      <Linea x={86} y={y} familia="M" tam={6.8} color={c.tenue}>
        {String(n).padStart(2, '0')}
      </Linea>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: hecho }}
        onPress={() => {
          tocar('toque');
          onPress();
        }}
        style={{
          position: 'absolute',
          left: 104,
          top: y - 12,
          width: 14,
          height: 14,
          borderWidth: 1.2,
          borderColor: hecho ? c.cian : actual ? c.ambar : c.tenue,
          backgroundColor: hecho ? c.cian : 'transparent',
        }}
      />
      <Linea
        x={126}
        y={y}
        familia="B600"
        tam={12.5}
        color={hecho ? c.apagado : c.texto}
        ancho={160}
        tachado={hecho}
        opacidad={hecho ? 0.85 : 1}
      >
        {actual ? `>> ${titulo}` : titulo}
      </Linea>
      <Linea
        x={304}
        y={y}
        familia="M"
        tam={7}
        color={hecho ? c.verde : actual ? c.ambar : c.tenue}
        align="end"
      >
        {hecho ? 'OK' : actual ? '>>' : '--'}
      </Linea>
    </>
  );
}
