import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput } from 'react-native';

import type { Prioridad } from '@/data/tipos';
import { tocar } from '@/feedback/retro';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';
import { Boton, Panel } from '@/ui/cromo';
import { Foto } from '@/ui/Foto';
import { Lienzo } from '@/ui/Lienzo';
import { Linea } from '@/ui/Linea';

/**
 * 03 · Nueva misión. No hay pestaña activa: el «+» ya está encendido.
 * DESPLEGAR crea la misión en el store y vuelve al carrusel.
 */

export function PantallaNueva() {
  const tema = useTema();
  const c = tema.cromo;
  const [nombre, setNombre] = useState('Rediseño de logo');
  const [objetivo, setObjetivo] = useState(
    'Presentar 3 propuestas de isotipo y paleta de color al cliente.',
  );
  const [prioridad, setPrioridad] = useState<Prioridad>('media');
  const [fecha, setFecha] = useState('2026-11-30');
  const [hora, setHora] = useState('10:00');
  const [subs, setSubs] = useState([
    'Investigar referencias del cliente',
    'Bocetos de isotipo (3 rutas)',
    'Preparar presentación en PDF',
  ]);

  function desplegar() {
    const resultado = useCabina.getState().desplegarMision({
      nombre,
      objetivo,
      prioridad,
      fecha,
      hora,
      notas: '',
      subobjetivos: subs.map((titulo, i) => ({ id: `nuevo-${i}`, titulo, hecho: false })),
    });
    if (!resultado.ok) {
      tocar('error');
      return;
    }
    tocar('desplegar');
    router.replace('/misiones');
  }

  return (
    <Lienzo id="03" mfd={3} nav={null}>
      <Foto x={0} y={0} w={390} h={844} opacidad={0.35} />
      <Pressable
        accessibilityLabel="Cerrar"
        onPress={() => router.back()}
        style={{ position: 'absolute', left: 28, top: 52, width: 28, height: 28 }}
      />
      <Linea x={36} y={74} familia="T800" tam={18} color={c.apagado}>
        ✕
      </Linea>
      <Linea x={62} y={74} familia="T800" tam={15} ls={1.5} color={c.texto}>
        NUEVA MISIÓN
      </Linea>
      <Linea x={335} y={64} familia="M" tam={8.5} ls={1.4} color={c.naranja} align="end">
        BORRADOR
      </Linea>
      <Linea x={335} y={78} familia="M" tam={7} ls={1} color={c.tenue} align="end">
        YJ-07/M06
      </Linea>
      <Linea x={46} y={104} familia="M" tam={9} color={c.cian} ancho={320}>
        {'> CÓDIGO ASIGNADO: MISIÓN 06 · CANAL ABIERTO'}
      </Linea>
      <Panel x={34} y={118} w={342} h={306} cromo={c} borde={c.linea2} corte={10} />
      <Linea x={46} y={136} familia="M" tam={7.5} ls={1.4} color={c.cian}>
        PARÁMETROS DE MISIÓN
      </Linea>
      <Linea x={360} y={136} familia="M" tam={7.5} color={c.tenue} align="end">
        M-06
      </Linea>
      <Linea x={46} y={158} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        01 · NOMBRE DE LA MISIÓN
      </Linea>
      <Campo x={46} y={166} w={318} h={36} valor={nombre} onChange={setNombre} />
      <Linea x={46} y={214} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        02 · OBJETIVO
      </Linea>
      <Campo x={46} y={222} w={318} h={48} valor={objetivo} onChange={setObjetivo} />
      <Linea x={46} y={286} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        03 · NIVEL DE PRIORIDAD
      </Linea>
      {(['alta', 'media', 'baja'] as const).map((nivel, i) => (
        <Pressable
          key={nivel}
          onPress={() => {
            tocar('toque');
            setPrioridad(nivel);
          }}
          style={{
            position: 'absolute',
            left: 46 + i * 106,
            top: 298,
            width: 100,
            height: 30,
            backgroundColor: prioridad === nivel ? c.prioMedia : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Linea
            x={96 + i * 106}
            y={318}
            familia="T800"
            tam={12}
            ls={1.5}
            color={
              prioridad === nivel
                ? c.marino
                : nivel === 'alta'
                  ? c.magenta
                  : nivel === 'baja'
                    ? c.cian
                    : c.texto
            }
            align="middle"
            ancho={90}
          >
            {nivel.toUpperCase()}
          </Linea>
        </Pressable>
      ))}
      <Linea x={46} y={352} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        04 · FECHA LÍMITE
      </Linea>
      <Campo x={46} y={360} w={150} h={36} valor={fecha} onChange={setFecha} />
      <Linea x={211} y={352} familia="M" tam={8.5} color={c.apagado}>
        HORA
      </Linea>
      <Campo x={211} y={360} w={150} h={36} valor={hora} onChange={setHora} />
      <Panel x={34} y={434} w={342} h={168} cromo={c} borde={c.linea2} corte={10} />
      <Linea x={46} y={452} familia="M" tam={7.5} ls={1.4} color={c.cian}>
        RUTA DE SUB-OBJETIVOS
      </Linea>
      {subs.map((texto, i) => (
        <Linea
          key={texto}
          x={72}
          y={482 + i * 28}
          familia="B600"
          tam={14.5}
          color={c.texto}
          ancho={240}
        >
          {texto}
        </Linea>
      ))}
      <Pressable
        onPress={() => setSubs((lista) => [...lista, 'Nuevo sub-objetivo'])}
        style={{ position: 'absolute', left: 72, top: 560, width: 220, height: 24 }}
      >
        <Linea x={72} y={578} familia="B700" tam={12.5} ls={1} color={c.cian}>
          + AÑADIR SUB-OBJETIVO
        </Linea>
      </Pressable>
      <Panel x={34} y={612} w={342} h={58} cromo={c} borde={c.linea} corte={8} />
      <Linea x={46} y={632} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        RECOMPENSA ESTIMADA
      </Linea>
      <Linea x={46} y={654} familia="T800" tam={20} color={c.ambar}>
        +250 XP
      </Linea>
      <Boton
        x={34}
        y={680}
        w={342}
        h={46}
        texto="DESPLEGAR MISIÓN"
        cromo={c}
        tam={15}
        onPress={desplegar}
      />
    </Lienzo>
  );
}

function Campo({
  x,
  y,
  w,
  h,
  valor,
  onChange,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  valor: string;
  onChange: (valor: string) => void;
}) {
  const c = useTema().cromo;
  return (
    <TextInput
      value={valor}
      onChangeText={onChange}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        color: c.texto,
        fontFamily: 'Rajdhani_600SemiBold',
        fontSize: 16,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: c.linea2,
      }}
    />
  );
}
