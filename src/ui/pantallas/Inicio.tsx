import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { formatoCabecera, AHORA_DEMO, formatoLimite } from '@/data/fechas';
import type { Mision } from '@/data/tipos';
import { tocar } from '@/feedback/retro';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';
import { Boton, Chip, Dial, MarcoFijado, Medidor, Navegacion, Panel } from '@/ui/cromo';
import type { IdFondo } from '@/ui/estrellas';
import { Foto } from '@/ui/Foto';
import { Lienzo } from '@/ui/Lienzo';
import { Linea } from '@/ui/Linea';
import { colorPrioridad, cuentaAtras, energia, hechos } from '@/ui/misionVista';
import { Tunel } from '@/ui/Tunel';

/**
 * 01 · Inicio.
 * Si el tema no es VISOR, esta pantalla cambia de diseño (v8–v12).
 * El resto de la app conserva la estructura VISOR y solo cambia de color.
 * El Halcón es la misma foto en todos los temas.
 */

const FONDO_TEMA: Record<string, IdFondo> = {
  visor: '01',
  hielo: 'v8',
  ambar: 'v9',
  oliva: 'v10',
  violeta: 'v11',
  oro: 'v12',
};

export function PantallaInicio() {
  const tema = useTema();
  // Filtrar dentro del selector crea un array nuevo en cada lectura y React entra en bucle.
  const todas = useCabina((estado) => estado.misiones);
  const misiones = todas.filter((item) => item.estado === 'activa');
  const [indice, setIndice] = useState(1);
  const [filtro, setFiltro] = useState<'TODAS' | 'ALTA' | 'HOY' | 'ESTA SEMANA'>('TODAS');
  const activas = misiones.filter((mision) => {
    if (filtro === 'ALTA') return mision.prioridad === 'alta';
    if (filtro === 'HOY') return mision.limite.startsWith('2026-11-23');
    if (filtro === 'ESTA SEMANA') return true;
    return true;
  });
  const mision = activas[Math.min(indice, activas.length - 1)] ?? misiones[1] ?? misiones[0];
  const fondo = FONDO_TEMA[tema.id] ?? '01';

  if (tema.id !== 'visor') {
    return (
      <Lienzo id={fondo} mfd={1} ocultarNav>
        <InicioTema mision={mision} fondo={fondo} />
        <Navegacion cromo={tema.cromo} activa="inicio" estilo={tema.cromo.nav} />
      </Lienzo>
    );
  }

  return (
    <Lienzo id="01" mfd={1} nav="inicio" destello>
      <CabeceraVisor />
      <HangarInicio />
      <Linea x={34} y={418} familia="T700" tam={14} ls={1.5} color={tema.cromo.texto}>
        MISIONES ACTIVAS
      </Linea>
      <Linea x={376} y={418} familia="T700" tam={13} color={tema.cromo.cian} align="end">
        {`${String(Math.min(indice + 1, 5)).padStart(2, '0')} / 05`}
      </Linea>
      <Filtros filtro={filtro} onCambio={setFiltro} />
      {mision ? (
        <TarjetaInicio
          mision={mision}
          onAbrir={() => {
            useCabina.getState().elegirMision(mision.id);
            router.push('/misiones');
          }}
        />
      ) : null}
      <Puntos indice={indice} total={5} />
      <Pressable
        accessibilityLabel="Misión anterior"
        onPress={() => {
          tocar('carrusel');
          setIndice((valor) => Math.max(0, valor - 1));
        }}
        style={{ position: 'absolute', left: 8, top: 560, width: 40, height: 80 }}
      />
      <Pressable
        accessibilityLabel="Misión siguiente"
        onPress={() => {
          tocar('carrusel');
          setIndice((valor) => Math.min(4, valor + 1));
        }}
        style={{ position: 'absolute', left: 342, top: 560, width: 40, height: 80 }}
      />
      <EstadoPiloto />
    </Lienzo>
  );
}

function CabeceraVisor() {
  const tema = useTema();
  const c = tema.cromo;
  return (
    <>
      <Linea x={78} y={68} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        PILOTO // UNIDAD 07
      </Linea>
      <Linea x={78} y={89} familia="T800" tam={15} ls={1} color={c.texto}>
        YJ-07 HALCÓN
      </Linea>
      <Dial cx={270} cy={74} r={12} sw={2.5} segs={16} pct={98} color={c.ambar} cromo={c} />
      <Dial cx={308} cy={74} r={12} sw={2.5} segs={16} pct={100} color={c.verde} cromo={c} />
      <Dial cx={346} cy={74} r={12} sw={2.5} segs={16} pct={81} color={c.cian} cromo={c} />
      <Linea x={270} y={76.5} familia="T800" tam={7} color={c.ambar} align="middle" ancho={24}>
        98
      </Linea>
      <Linea x={308} y={76.5} familia="T800" tam={7} color={c.verde} align="middle" ancho={24}>
        OK
      </Linea>
      <Linea x={346} y={76.5} familia="T800" tam={7} color={c.cian} align="middle" ancho={28}>
        4ms
      </Linea>
      <Linea
        x={270.5}
        y={99}
        familia="M"
        tam={6.5}
        ls={1}
        color={c.tenue}
        align="middle"
        ancho={28}
      >
        RCT
      </Linea>
      <Linea
        x={308.5}
        y={99}
        familia="M"
        tam={6.5}
        ls={1}
        color={c.tenue}
        align="middle"
        ancho={28}
      >
        SNS
      </Linea>
      <Linea
        x={346.5}
        y={99}
        familia="M"
        tam={6.5}
        ls={1}
        color={c.tenue}
        align="middle"
        ancho={28}
      >
        LNK
      </Linea>
      <Linea x={34} y={118} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        {formatoCabecera(AHORA_DEMO)}
      </Linea>
      <Linea x={377} y={118} familia="B700" tam={10} ls={1} color={c.verde} align="end">
        SISTEMAS EN LÍNEA
      </Linea>
    </>
  );
}

function HangarInicio() {
  const tema = useTema();
  const c = tema.cromo;
  return (
    <>
      <Panel x={34} y={134} w={342} h={262} cromo={c} borde={c.linea2} corte={10} />
      <Tunel
        cx={205}
        cy={263.5}
        r0={30.9}
        opacidad={0.3}
        cromo={c}
        reducir={tema.reducirEfectos}
        clip={{ x: 34.7, y: 151.7, w: 340.7, h: 243.7 }}
      />
      <Foto x={35} y={153} w={340} h={238} />
      <Linea x={46} y={152} familia="M" tam={7.5} ls={1.4} color={c.cian}>
        HANGAR · UNIDAD EQUIPADA
      </Linea>
      <Linea x={366} y={152} familia="M" tam={7.5} ls={1.2} color={c.tenue} align="end">
        BAH-07
      </Linea>
      <Linea x={44} y={168} familia="M" tam={7} ls={1.2} color={c.apagado}>
        ENSAMBLAJE
      </Linea>
      <Linea x={148} y={169} familia="T800" tam={13} color={c.verde} align="end">
        100%
      </Linea>
      <Medidor x={44} y={174} n={16} ancho={104} alto={4} pct={100} cromo={c} />
      <Linea x={44} y={188} familia="M" tam={6.8} ls={1.2} color={c.verde}>
        FASE: EN LÍNEA
      </Linea>
      <Linea x={367} y={168} familia="M" tam={7} ls={1.2} color={c.cian} align="end">
        YJ-07 · HALCÓN
      </Linea>
      <Linea x={367} y={179} familia="M" tam={6.2} ls={0.8} color={c.tenue} align="end">
        PODER 1.240 · T-01
      </Linea>
      <Linea x={44} y={210} familia="M" tam={7.2} ls={0.6} color={c.cian}>
        CABEZA // LOCK
      </Linea>
      <Linea x={44} y={222} familia="M" tam={5.6} color={c.tenue}>
        K-10 · OK
      </Linea>
      <Linea x={44} y={270} familia="M" tam={7.2} ls={0.6} color={c.cian}>
        BRAZO DER // LOCK
      </Linea>
      <Linea x={44} y={282} familia="M" tam={5.6} color={c.tenue}>
        B-08 · OK
      </Linea>
      <Linea x={44} y={330} familia="M" tam={7.2} ls={0.6} color={c.cian}>
        PIERNAS // LOCK
      </Linea>
      <Linea x={44} y={342} familia="M" tam={5.6} color={c.tenue}>
        P-02 · OK
      </Linea>
      <Linea x={366} y={210} familia="M" tam={7.2} ls={0.6} color={c.cian} align="end">
        HOMBRO IZQ // LOCK
      </Linea>
      <Linea x={366} y={222} familia="M" tam={5.6} color={c.tenue} align="end">
        H-05 · OK
      </Linea>
      <Linea x={44} y={388} familia="M" tam={6.8} ls={0.6} color={c.verde}>
        {'> BAHÍA 07 · PRESIÓN OK · GRÚAS LIBRES'}
      </Linea>
      <Chip
        x={307}
        y={340}
        w={59}
        h={17}
        texto="EQUIPADA"
        cromo={c}
        relleno
        color={c.verde}
        tam={8.5}
      />
      <Linea x={367} y={380} familia="M" tam={6.8} ls={0.8} color={c.cian} align="end">
        TOCA PARA VER LA UNIDAD ›
      </Linea>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Toca para ver la unidad"
        onPress={() => {
          tocar('toque');
          router.push('/unidad/halcon');
        }}
        style={{ position: 'absolute', left: 34, top: 134, width: 342, height: 262 }}
      />
    </>
  );
}

function Filtros({
  filtro,
  onCambio,
}: {
  filtro: string;
  onCambio: (valor: 'TODAS' | 'ALTA' | 'HOY' | 'ESTA SEMANA') => void;
}) {
  const c = useTema().cromo;
  const items: { id: 'TODAS' | 'ALTA' | 'HOY' | 'ESTA SEMANA'; x: number; w: number }[] = [
    { id: 'TODAS', x: 34, w: 46 },
    { id: 'ALTA', x: 87, w: 39 },
    { id: 'HOY', x: 133, w: 35 },
    { id: 'ESTA SEMANA', x: 175, w: 81 },
  ];
  return (
    <>
      {items.map((item) => (
        <Chip
          key={item.id}
          x={item.x}
          y={427}
          w={item.w}
          h={19}
          texto={item.id}
          cromo={c}
          relleno={filtro === item.id}
          tam={9.5}
          onPress={() => onCambio(item.id)}
        />
      ))}
    </>
  );
}

function TarjetaInicio({ mision, onAbrir }: { mision: Mision; onAbrir: () => void }) {
  const c = useTema().cromo;
  const pct = energia(mision);
  const [linea1, linea2] = partir(mision.nombre);
  const color = colorPrioridad(mision.prioridad, c);
  return (
    <>
      <Panel x={74} y={460} w={262} h={238} cromo={c} borde={c.cian2} corte={12} pestana hi />
      <MarcoFijado x={68} y={468} w={274} h={222} cromo={c} />
      <View
        style={{
          position: 'absolute',
          left: 74,
          top: 502,
          width: 3,
          height: 50,
          backgroundColor: color,
        }}
      />
      <Linea x={90} y={482} familia="M" tam={9.5} ls={1.5} color={c.cian}>
        {mision.codigo.replace('-', 'IÓN ').replace('M', 'MIS')}
      </Linea>
      <Chip
        x={230}
        y={470}
        w={mision.prioridad === 'alta' ? 90 : 70}
        h={18}
        texto={mision.prioridad.toUpperCase()}
        cromo={c}
        relleno={mision.prioridad === 'alta'}
        color={color}
        tam={9}
      />
      <Linea x={90} y={520} familia="B700" tam={21} color={c.texto} ancho={220}>
        {linea1}
      </Linea>
      {linea2 ? (
        <Linea x={90} y={544} familia="B700" tam={21} color={c.texto} ancho={220}>
          {linea2}
        </Linea>
      ) : null}
      <Linea x={90} y={568} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        FECHA LÍMITE
      </Linea>
      <Linea x={90} y={585} familia="B700" tam={14} color={c.texto}>
        {formatoLimite(mision.limite)}
      </Linea>
      <Linea x={90} y={598} familia="M" tam={8.5} color={color}>
        {cuentaAtras(mision)}
      </Linea>
      <Linea x={211} y={568} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        SUB-OBJETIVOS
      </Linea>
      <Linea x={211} y={585} familia="B700" tam={14} color={c.texto}>
        {`${hechos(mision)}/${mision.objetivos.length}`}
      </Linea>
      <Linea x={90} y={618} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        ENERGÍA DE MISIÓN
      </Linea>
      <Linea x={320} y={619} familia="T700" tam={12.5} color={c.ambar} align="end">
        {`${pct}%`}
      </Linea>
      <Medidor x={90} y={625} n={20} ancho={220} alto={7} pct={pct} cromo={c} />
      <Boton
        x={82}
        y={648}
        w={238}
        h={32}
        texto="ABRIR MISIÓN  ›"
        cromo={c}
        variante="secundario"
        tam={12}
        onPress={onAbrir}
      />
      <Linea x={90} y={693} familia="M" tam={6.5} ls={1} color={c.tenue}>
        {`YJ-07/${mision.codigo.replace('-', '')}`}
      </Linea>
    </>
  );
}

function Puntos({ indice, total }: { indice: number; total: number }) {
  const c = useTema().cromo;
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', left: 0, top: 708, width: 390, height: 8 }}
    >
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: 150 + i * 16,
            width: i === indice ? 22 : 6,
            height: 3,
            backgroundColor: i === indice ? c.cian : c.tenue,
          }}
        />
      ))}
    </View>
  );
}

function EstadoPiloto() {
  const c = useTema().cromo;
  const piloto = useCabina((estado) => estado.piloto);
  return (
    <>
      <Linea x={34} y={726} familia="M" tam={7.5} ls={1} color={c.apagado}>
        COMPLETADAS
      </Linea>
      <Linea x={110} y={726} familia="T800" tam={12.5} color={c.texto}>
        {String(piloto.completadas)}
      </Linea>
      <Linea x={150} y={726} familia="M" tam={7.5} ls={1} color={c.apagado}>
        RACHA
      </Linea>
      <Linea x={190} y={726} familia="T800" tam={12.5} color={c.ambar}>
        {`${piloto.racha} DÍAS`}
      </Linea>
      <Linea x={266} y={726} familia="M" tam={7.5} ls={1} color={c.apagado}>
        XP PILOTO
      </Linea>
      <Linea x={330} y={726} familia="T800" tam={12.5} color={c.cian}>
        {piloto.xp.toLocaleString('es-ES')}
      </Linea>
    </>
  );
}

function InicioTema({ mision, fondo }: { mision: Mision | undefined; fondo: IdFondo }) {
  const tema = useTema();
  const c = tema.cromo;
  const pct = mision ? energia(mision) : 67;
  return (
    <>
      {fondo === 'v8' || fondo === 'v9' || fondo === 'v11' || fondo === 'v12' ? (
        <Tunel
          cx={fondo === 'v9' ? 290 : fondo === 'v11' ? 260 : 205}
          cy={fondo === 'v9' ? 380 : fondo === 'v11' ? 220 : 300}
          r0={fondo === 'v11' ? 29.6 : fondo === 'v12' ? 28.2 : 34.9}
          opacidad={1}
          cromo={c}
          reducir={tema.reducirEfectos}
          clip={{ x: 0, y: 40, w: 390, h: 520 }}
        />
      ) : null}
      <Foto
        x={fondo === 'v9' ? 150 : 20}
        y={fondo === 'v11' ? 40 : 90}
        w={fondo === 'v9' ? 240 : 340}
        h={360}
      />
      <Linea x={78} y={64} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        PILOTO // UNIDAD 07
      </Linea>
      <Linea x={78} y={85} familia="T800" tam={15} ls={1} color={c.texto}>
        YJ-07 HALCÓN
      </Linea>
      <Linea x={34} y={506} familia="T700" tam={14} ls={1.5} color={c.texto}>
        MISIONES ACTIVAS
      </Linea>
      <Panel x={28} y={530} w={334} h={70} cromo={c} borde={c.cian} corte={11} forma={c.forma} hi />
      <Linea x={40} y={556} familia="B700" tam={15} color={c.texto} ancho={220}>
        {mision?.nombre ?? 'Entregar etiquetas Edén Botánico'}
      </Linea>
      <Linea x={360} y={556} familia="T800" tam={14} color={c.cian} align="end">
        {`${pct}%`}
      </Linea>
      <Linea x={40} y={578} familia="M" tam={7.5} color={c.apagado}>
        {mision ? `${formatoLimite(mision.limite)}  ·  ${cuentaAtras(mision)}` : '25 NOV · 18:00'}
      </Linea>
      <EstadoPiloto />
    </>
  );
}

function partir(nombre: string): [string, string] {
  if (nombre.length < 18) return [nombre, ''];
  const palabras = nombre.split(' ');
  const medio = Math.ceil(palabras.length / 2);
  return [palabras.slice(0, medio).join(' '), palabras.slice(medio).join(' ')];
}
