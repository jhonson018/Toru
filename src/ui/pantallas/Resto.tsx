import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import type { IdTema } from '@/data/tipos';
import { tocar } from '@/feedback/retro';
import { desbloqueada } from '@/features/unidades/logica';
import { useCabina } from '@/store/useCabina';
import { ORDEN_TEMAS, PALETA } from '@/theme/paleta';
import { useTema } from '@/theme/TemaProvider';
import { Boton, Chip, Dial, Medidor, Panel, Volver } from '@/ui/cromo';
import { Foto, FotoArma } from '@/ui/Foto';
import { Lienzo } from '@/ui/Lienzo';
import { Linea } from '@/ui/Linea';
import { Ensamble } from '@/ui/pantallas/Ensamble';
import { Tunel } from '@/ui/Tunel';

/**
 * Pantallas apiladas y de hangar.
 * Cada una conserva el botón Volver y los textos literales de la lámina.
 */

const PODER: Record<string, number> = {
  halcon: 1240,
  vencejo: 1380,
  coral: 1520,
  cefiro: 1650,
  baluarte: 1810,
  umbra: 1960,
  carmesi: 2120,
  prisma: 2280,
  solaris: 2450,
  enjambre: 2630,
};

const NOMBRE_CORTO: Record<string, string> = {
  halcon: 'HALCÓN',
  vencejo: 'LANZA',
  coral: 'PLACAS',
  cefiro: 'SABLE',
  baluarte: 'ESCUDOS',
  umbra: 'FRANCOT.',
  carmesi: 'PESADO',
  prisma: 'ALAS PRISMA',
  solaris: 'HALO',
  enjambre: 'DRONES',
};

export function PantallaHangar() {
  const tema = useTema();
  const c = tema.cromo;
  const unidades = useCabina((estado) => estado.unidades);
  const piloto = useCabina((estado) => estado.piloto);
  const [filtro, setFiltro] = useState<'NIVEL' | 'PODER' | 'LIBRES'>('NIVEL');
  const lista = [...unidades].sort((a, b) =>
    filtro === 'PODER' ? b.poder - a.poder : a.nivel - b.nivel,
  );
  const equipada = lista.find((item) => item.id === piloto.unidadId) ?? lista[0];
  const resto = lista.filter((item) => item.id !== equipada?.id);

  return (
    <Lienzo id="05" mfd={5} nav="hangar" destello>
      <Linea x={34} y={74} familia="T800" tam={15} ls={1.5} color={c.texto}>
        HANGAR
      </Linea>
      <Linea x={34} y={90} familia="M" tam={7} ls={1} color={c.tenue}>
        LÍNEA YJ · DIEZ NIVELES · UNA ACTIVA
      </Linea>
      <Linea x={377} y={68} familia="M" tam={8.5} ls={1.4} color={c.apagado} align="end">
        PODER ACTUAL
      </Linea>
      <Linea x={376} y={88} familia="T800" tam={15} color={c.ambar} align="end">
        1.240
      </Linea>
      <Chip
        x={34}
        y={100}
        w={60}
        h={18}
        texto="POR NIVEL"
        cromo={c}
        relleno={filtro === 'NIVEL'}
        tam={8.5}
        onPress={() => setFiltro('NIVEL')}
      />
      <Chip
        x={100}
        y={100}
        w={64}
        h={18}
        texto="POR PODER"
        cromo={c}
        relleno={filtro === 'PODER'}
        color={c.tenue}
        tam={8.5}
        onPress={() => setFiltro('PODER')}
      />
      <Chip
        x={170}
        y={100}
        w={88}
        h={18}
        texto="DESBLOQUEADAS"
        cromo={c}
        relleno={filtro === 'LIBRES'}
        color={c.tenue}
        tam={8.5}
        onPress={() => setFiltro('LIBRES')}
      />
      {equipada ? (
        <View
          pointerEvents="box-none"
          style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 844 }}
        >
          <Pressable
            onPress={() => router.push(`/unidad/${equipada.id}`)}
            style={{ position: 'absolute', left: 34, top: 128, width: 342, height: 168 }}
          />
          <Panel x={34} y={128} w={342} h={168} cromo={c} borde={c.cian} corte={12} pestana hi />
          <Foto unidad={equipada.id} x={184} y={130} w={186} h={150} />
          <Linea x={48} y={150} familia="M" tam={8} ls={1.2} color={c.cian}>
            {`BAHÍA 01 · NIVEL ${equipada.nivel} · T-01`}
          </Linea>
          <Chip
            x={48}
            y={160}
            w={58}
            h={17}
            texto="EQUIPADA"
            cromo={c}
            relleno
            color={c.verde}
            tam={8.5}
          />
          <Linea x={48} y={206} familia="T800" tam={13} color={c.apagado}>
            {equipada.codigo}
          </Linea>
          <Linea x={48} y={228} familia="T800" tam={20} color={c.texto}>
            {equipada.nombre}
          </Linea>
          <Linea x={48} y={252} familia="M" tam={8.5} color={c.apagado}>
            PODER
          </Linea>
          <Linea x={184} y={252} familia="T800" tam={12} color={c.ambar} align="end">
            {PODER[equipada.id]?.toLocaleString('es-ES') ?? String(equipada.poder)}
          </Linea>
          <Medidor x={48} y={259} n={16} ancho={136} alto={6} pct={(1240 / 2630) * 100} cromo={c} />
          <Linea x={48} y={286} familia="M" tam={6.4} ls={0.5} color={c.ambar}>
            XP HANGAR 2.830 / 3.000 → NIVEL 2
          </Linea>
        </View>
      ) : null}
      {resto.slice(0, 9).map((unidad, i) => {
        const col = i % 3;
        const fila = Math.floor(i / 3);
        const x = 34 + col * 116.6;
        const y = 306 + fila * 142;
        const abierta = desbloqueada(piloto.xpHangar, unidad);
        const poder = PODER[unidad.id] ?? unidad.poder;
        const esSiguiente = unidad.id === 'vencejo';
        return (
          <View
            key={unidad.id}
            pointerEvents="box-none"
            style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 844 }}
          >
            <Pressable
              onPress={() => {
                if (!abierta) {
                  tocar('error');
                  return;
                }
                router.push(`/unidad/${unidad.id}`);
              }}
              style={{ position: 'absolute', left: x, top: y, width: 108, height: 134 }}
            />
            <Panel
              x={x}
              y={y}
              w={108}
              h={134}
              cromo={c}
              borde={esSiguiente ? c.ambar : c.linea}
              corte={9}
              pestana
            />
            <Linea x={x + 8} y={y + 18} familia="M" tam={7.5} ls={1} color={c.cian}>
              {`NIVEL ${unidad.nivel}`}
            </Linea>
            <Linea x={x + 8} y={y + 30} familia="M" tam={6.2} color={c.tenue}>
              {unidad.modelo}
            </Linea>
            <Foto unidad={unidad.id} x={x + 3} y={y + 32} w={102} h={58} opacidad={0.9} />
            <Linea
              x={x + 100}
              y={y + 16}
              familia="M"
              tam={8}
              color={esSiguiente ? c.ambar : c.tenue}
              align="end"
            >
              ⌁
            </Linea>
            <Linea x={x + 8} y={y + 108} familia="M" tam={6.4} color={c.apagado}>
              {unidad.codigo}
            </Linea>
            <Linea x={x + 8} y={y + 122} familia="T700" tam={11} color={c.texto} ancho={90}>
              {NOMBRE_CORTO[unidad.id] ?? unidad.nombre}
            </Linea>
            <Medidor
              x={x + 8}
              y={y + 126}
              n={10}
              ancho={54}
              alto={4}
              pct={(poder / 2630) * 100}
              cromo={c}
            />
            {esSiguiente ? (
              <Linea
                x={x + 54}
                y={y + 48}
                familia="M"
                tam={5.6}
                ls={0.3}
                color={c.ambar}
                align="middle"
                ancho={96}
              >
                DESBLOQUEO 94% · FALTAN 170 XP
              </Linea>
            ) : null}
          </View>
        );
      })}
    </Lienzo>
  );
}

export function PantallaUnidad() {
  const tema = useTema();
  const c = tema.cromo;
  const [girar, setGirar] = useState(false);
  const [ensamble, setEnsamble] = useState(false);
  return (
    <Lienzo id="06" mfd={6} ocultarNav>
      <Tunel
        cx={205}
        cy={400}
        r0={34.9}
        opacidad={0.22}
        cromo={c}
        reducir={tema.reducirEfectos}
        clip={{ x: 0, y: 139.8, w: 390, h: 520 }}
        agujero={25.1}
      />
      <Volver texto="HANGAR" cromo={c} onPress={() => router.push('/hangar')} />
      <Linea x={377} y={66} familia="T800" tam={15} ls={1} color={c.texto} align="end">
        YJ-07 HALCÓN
      </Linea>
      <Chip
        x={317}
        y={74}
        w={59}
        h={17}
        texto="EQUIPADA"
        cromo={c}
        relleno
        color={c.verde}
        tam={8.5}
      />
      <Linea x={34} y={104} familia="M" tam={7} ls={1} color={c.cian}>
        ESQUEMA · ARMAZÓN YJ-F07 + BLINDAJE
      </Linea>
      <Linea x={34} y={116} familia="M" tam={7} ls={1} color={c.verde}>
        21/21 PIEZAS FIJADAS · ENSAMBLE 4/4
      </Linea>
      {ensamble ? (
        <Ensamble onFin={() => setEnsamble(false)} />
      ) : (
        <>
          <Foto vista={girar ? 'espalda' : 'heroe'} x={0} y={124} w={390} h={420} />
          <Foto vista={girar ? 'espalda' : 'heroe'} x={0} y={124} w={390} h={420} opacidad={0.85} />
        </>
      )}
      <Senales />
      <Pressable
        onPress={() => setEnsamble(true)}
        style={{ position: 'absolute', left: 34, top: 556, width: 342, height: 90 }}
      >
        <Panel x={34} y={556} w={342} h={90} cromo={c} borde={c.linea2} corte={8} />
        <Linea x={44} y={572} familia="M" tam={6.8} ls={1} color={c.cian}>
          SECUENCIA DE ENSAMBLE
        </Linea>
        <Linea x={366} y={572} familia="M" tam={6.4} color={c.tenue} align="end">
          ARMAZÓN → BLINDAJE
        </Linea>
        {['1 · ARMAZÓN', '2 · PIERNAS', '3 · TORSO', '4 · COMPLETO'].map((texto, i) => (
          <Linea
            key={texto}
            x={82 + i * 82}
            y={630}
            familia="M"
            tam={5.6}
            color={i === 3 ? c.verde : c.apagado}
            align="middle"
            ancho={70}
          >
            {texto}
          </Linea>
        ))}
      </Pressable>
      <Panel x={34} y={652} w={342} h={44} cromo={c} borde={c.linea} corte={8} />
      <Linea x={44} y={678} familia="T800" tam={13} color={c.ambar}>
        1.240
      </Linea>
      <Linea x={128} y={678} familia="T800" tam={13} color={c.texto}>
        100%
      </Linea>
      <Linea x={212} y={678} familia="T800" tam={13} color={c.texto}>
        72
      </Linea>
      <Linea x={296} y={678} familia="T800" tam={13} color={c.texto}>
        98%
      </Linea>
      <Linea x={44} y={664} familia="M" tam={8.5} color={c.apagado}>
        PODER
      </Linea>
      <Linea x={128} y={664} familia="M" tam={8.5} color={c.apagado}>
        BLINDAJE
      </Linea>
      <Linea x={212} y={664} familia="M" tam={8.5} color={c.apagado}>
        MOVILIDAD
      </Linea>
      <Linea x={296} y={664} familia="M" tam={8.5} color={c.apagado}>
        SINCRONÍA
      </Linea>
      {(
        [
          ['EDITOR', 34, '/editor'],
          ['ARSENAL', 121, '/arsenal'],
          ['GIRAR', 208, ''],
          ['TEMA', 295, '/tema'],
        ] as const
      ).map(([texto, x, ruta]) => (
        <Pressable
          key={texto}
          onPress={() => {
            if (texto === 'GIRAR') {
              tocar('toque');
              setGirar((valor) => !valor);
              return;
            }
            tocar('toque');
            router.push(ruta);
          }}
          style={{
            position: 'absolute',
            left: x,
            top: 706,
            width: 81,
            height: 64,
            borderWidth: 1,
            borderColor: c.cian,
            backgroundColor: texto === 'EDITOR' ? 'rgba(127,216,255,0.16)' : c.chipFondo,
          }}
        >
          <Linea
            x={40}
            y={52}
            familia="T700"
            tam={10}
            ls={1}
            color={c.cian}
            align="middle"
            ancho={70}
          >
            {texto}
          </Linea>
        </Pressable>
      ))}
    </Lienzo>
  );
}

function Senales() {
  const c = useTema().cromo;
  const izq = [
    ['CABEZA // LOCK', 'K-10 · OK', 180],
    ['HOMBRO DER // LOCK', 'H-06 · OK', 246],
    ['PECHO // LOCK', 'T-04 · OK', 312],
    ['ARMA DER // LOCK', 'W-11 · OK', 378],
    ['CINTURA // LOCK', 'C-03 · OK', 444],
    ['PIERNAS // LOCK', 'P-02 · OK', 510],
  ] as const;
  const der = [
    ['HOMBRO IZQ // LOCK', 'H-05 · OK', 186],
    ['MOCHILA / ALAS // LOCK', 'A-09 · OK', 266],
    ['ESCUDO // LOCK', 'E-13 · OK', 346],
    ['BRAZO // LOCK', 'B-07 · OK', 426],
    ['ARMA IZQ // LOCK', 'W-12 · OK', 506],
  ] as const;
  return (
    <>
      {izq.map(([nombre, codigo, y]) => (
        <View key={nombre} pointerEvents="none">
          <Linea x={14} y={y} familia="M" tam={7.2} ls={0.6} color={c.cian}>
            {nombre}
          </Linea>
          <Linea x={14} y={y + 12} familia="M" tam={5.6} color={c.tenue}>
            {codigo}
          </Linea>
        </View>
      ))}
      {der.map(([nombre, codigo, y]) => (
        <View key={nombre} pointerEvents="none">
          <Linea x={376} y={y} familia="M" tam={7.2} ls={0.6} color={c.cian} align="end">
            {nombre}
          </Linea>
          <Linea x={376} y={y + 12} familia="M" tam={5.6} color={c.tenue} align="end">
            {codigo}
          </Linea>
        </View>
      ))}
    </>
  );
}

const RANURAS = [
  'CABEZA',
  'PECHO',
  'HOMBRO IZQ',
  'HOMBRO DER',
  'BRAZOS',
  'MOCHILA',
  'CINTURA',
  'PIERNAS',
  'ARMAS',
  'ESCUDO',
  'ALAS',
];

export function PantallaEditor() {
  const tema = useTema();
  const c = tema.cromo;
  const [ranura, setRanura] = useState(3);
  const [variante, setVariante] = useState(1);
  const variantes = [
    {
      codigo: 'H-06',
      nombre: 'HALCÓN',
      stats: 'BL +0 · MOV +0',
      estado: 'EQUIPADA',
      borde: c.cian,
    },
    {
      codigo: 'H-06B',
      nombre: 'PLUMA PESADA',
      stats: 'BL +12 · MOV -6',
      estado: 'VISTA PREVIA',
      borde: c.ambar,
    },
    { codigo: 'H-06C', nombre: 'ALERÓN', stats: 'BL -4 · MOV +9', estado: 'NIV 9', borde: c.tenue },
  ];
  return (
    <Lienzo id="07" mfd={7} ocultarNav>
      <Tunel
        cx={205}
        cy={260}
        r0={26.9}
        opacidad={0.18}
        cromo={c}
        reducir={tema.reducirEfectos}
        clip={{ x: 4.9, y: 59.6, w: 385, h: 400 }}
        agujero={19.3}
      />
      <Volver texto="UNIDAD" cromo={c} onPress={() => router.push('/unidad/halcon')} />
      <Linea x={377} y={66} familia="T800" tam={13} ls={1} color={c.texto} align="end">
        EDITOR DE PIEZAS
      </Linea>
      <Linea x={377} y={80} familia="M" tam={7} ls={1} color={c.tenue} align="end">
        YJ-07 HALCÓN · 11 RANURAS
      </Linea>
      <Panel x={34} y={96} w={342} h={330} cromo={c} borde={c.linea2} corte={10} />
      <Tunel
        cx={205}
        cy={270}
        r0={26.9}
        opacidad={0.16}
        cromo={c}
        reducir={tema.reducirEfectos}
        clip={{ x: 34.7, y: 113.8, w: 340.7, h: 311 }}
      />
      <Foto vista="esquema" x={35} y={114} w={340} h={280} />
      <Linea x={46} y={112} familia="M" tam={7.5} ls={1.4} color={c.cian}>
        VISTA DE MONTAJE · DESPIECE
      </Linea>
      <Linea x={44} y={413} familia="M" tam={6.6} ls={0.6} color={c.tenue}>
        ARRASTRA PARA GIRAR · PELLIZCA PARA ACERCAR
      </Linea>
      <Linea x={366} y={413} familia="M" tam={6.6} color={c.tenue} align="end">
        RESTO ATENUADO
      </Linea>
      <Panel x={258} y={124} w={110} h={74} cromo={c} borde={c.ambar} corte={7} />
      <Linea x={266} y={138} familia="M" tam={6.6} ls={0.8} color={c.ambar}>
        H-06 · RANURA 04
      </Linea>
      <Linea x={266} y={154} familia="T800" tam={12} color={c.texto}>
        HOMBRO DER
      </Linea>
      <Linea x={266} y={168} familia="M" tam={7} ls={0.6} color={c.rojo}>
        MASA 4,2 → 4,6 t
      </Linea>
      <Linea x={266} y={180} familia="M" tam={7} ls={0.6} color={c.verde}>
        BLINDAJE +12 ▲
      </Linea>
      <Linea x={34} y={446} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        RANURAS
      </Linea>
      <Linea x={377} y={446} familia="M" tam={7.5} ls={1} color={c.cian} align="end">
        {`${String(ranura + 1).padStart(2, '0')} / 11`}
      </Linea>
      {RANURAS.map((nombre, i) => {
        const col = i % 5;
        const fila = Math.floor(i / 5);
        const x = 34 + col * 69.2;
        const y = 454 + fila * 40;
        const activa = i === ranura;
        return (
          <Pressable
            key={nombre}
            onPress={() => {
              tocar('lock');
              setRanura(i);
            }}
            style={{ position: 'absolute', left: x, top: y, width: 65, height: 34 }}
          >
            <View
              style={{
                flex: 1,
                borderWidth: 1,
                borderColor: activa ? c.ambar : c.linea2,
                backgroundColor: activa ? 'rgba(255,154,60,0.18)' : c.chipFondo,
              }}
            />
            <Linea
              x={32}
              y={22}
              familia="B700"
              tam={nombre.length > 8 ? 7.6 : 8.4}
              color={activa ? c.texto : c.apagado}
              align="middle"
              ancho={62}
            >
              {nombre}
            </Linea>
          </Pressable>
        );
      })}
      <Linea x={34} y={592} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        VARIANTES · HOMBRO DER
      </Linea>
      <Linea x={377} y={592} familia="M" tam={7} ls={1} color={c.cian} align="end">
        CAMBIAR PIEZA
      </Linea>
      {variantes.map((item, i) => (
        <Pressable
          key={item.codigo}
          disabled={i === 2}
          onPress={() => {
            tocar(i > variante ? 'sube' : 'baja');
            setVariante(i);
          }}
          style={{
            position: 'absolute',
            left: 34 + i * 116,
            top: 600,
            width: 110,
            height: 98,
            opacity: i === 2 ? 0.7 : 1,
          }}
        >
          <Panel x={34 + i * 116} y={600} w={110} h={98} cromo={c} borde={item.borde} corte={8} />
          <Linea x={44 + i * 116} y={652} familia="M" tam={6.8} color={i === 2 ? c.tenue : c.cian}>
            {item.codigo}
          </Linea>
          <Linea
            x={44 + i * 116}
            y={666}
            familia="B700"
            tam={10.5}
            color={i === 2 ? c.apagado : c.texto}
            ancho={96}
          >
            {item.nombre}
          </Linea>
          <Linea x={44 + i * 116} y={680} familia="M" tam={6.6} color={c.apagado}>
            {item.stats}
          </Linea>
          <Linea
            x={44 + i * 116}
            y={692}
            familia="M"
            tam={6.6}
            color={i === 1 ? c.verde : i === 2 ? c.tenue : c.cian}
          >
            {item.estado}
          </Linea>
        </Pressable>
      ))}
      <Panel x={34} y={706} w={342} h={40} cromo={c} borde={c.linea} corte={6} />
      <Linea x={42} y={730} familia="M" tam={6.4} color={c.apagado}>
        BLINDAJE 100 → 112 +12 ▲
      </Linea>
      <Linea x={156} y={730} familia="M" tam={6.4} color={c.rojo}>
        MOV 72 → 66 −6 ▼
      </Linea>
      <Linea x={270} y={730} familia="M" tam={6.4} color={c.verde}>
        PODER 1.240 → 1.280
      </Linea>
      <Boton
        x={34}
        y={752}
        w={150}
        h={46}
        texto="APLICAR"
        cromo={c}
        onPress={() => {
          tocar('lock');
          useCabina
            .getState()
            .aplicarVariante(
              'halcon',
              'hombroDer',
              variantes[variante].codigo === 'H-06'
                ? 'halcon-hombroDer-h06'
                : variantes[variante].codigo === 'H-06B'
                  ? 'halcon-hombroDer-pluma'
                  : 'halcon-hombroDer-aleron',
            );
        }}
      />
      <Boton
        x={190}
        y={752}
        w={88}
        h={46}
        texto="COMPARAR"
        cromo={c}
        variante="ambar"
        tam={7.2}
        onPress={() => tocar('comparar')}
      />
      <Boton
        x={270}
        y={752}
        w={106}
        h={46}
        texto="RESTABLECER"
        cromo={c}
        variante="secundario"
        tam={8.5}
        onPress={() => {
          tocar('toque');
          setVariante(0);
          setRanura(3);
        }}
      />
    </Lienzo>
  );
}

const ARMAS_PLACA = [
  {
    id: '01_rifle',
    codigo: 'W-11',
    unidad: 'HALCÓN',
    nombre: 'RIFLE DE ASALTO',
    atq: 7,
    mov: 8,
    estado: 'EQUIPADA',
  },
  {
    id: '02_lanza',
    codigo: 'W-21',
    unidad: 'VENCEJO',
    nombre: 'LANZA DE HOJA ANCHA',
    atq: 9,
    mov: 10,
    estado: 'NIV 2',
  },
  {
    id: '03_rifle',
    codigo: 'W-31',
    unidad: 'CORAL',
    nombre: 'RIFLE BULLPUP',
    atq: 8,
    mov: 9,
    estado: 'NIV 3',
  },
  {
    id: '04_sable',
    codigo: 'W-41',
    unidad: 'CÉFIRO',
    nombre: 'SABLE CURVO',
    atq: 9,
    mov: 11,
    estado: 'NIV 4',
  },
  {
    id: '05_rifle',
    codigo: 'W-51',
    unidad: 'BALUARTE',
    nombre: 'CARABINA ESCUDADA',
    atq: 7,
    mov: 6,
    estado: 'NIV 5',
  },
  {
    id: '07_rifle',
    codigo: 'W-71',
    unidad: 'CARMESÍ',
    nombre: 'RIFLE DE DOBLE CAÑÓN',
    atq: 11,
    mov: 4,
    estado: 'NIV 7',
  },
  {
    id: '09_rifle',
    codigo: 'W-91',
    unidad: 'SOLARIS',
    nombre: 'RIFLE DE LENTE SOLAR',
    atq: 10,
    mov: 7,
    estado: 'NIV 9',
  },
  {
    id: '10_canon',
    codigo: 'W-X1',
    unidad: 'ENJAMBRE',
    nombre: 'CAÑÓN DE HAZ',
    atq: 11,
    mov: 5,
    estado: 'NIV 10',
  },
];

const ARMAS_CARMESI = [
  {
    id: '07_rifle',
    codigo: 'W-71',
    unidad: 'CARMESÍ',
    nombre: 'RIFLE DE DOBLE CAÑÓN',
    atq: 11,
    mov: 4,
    estado: 'NIV 7',
  },
  {
    id: '07_canon',
    codigo: 'W-72',
    unidad: 'CARMESÍ',
    nombre: 'CAÑÓN DE HOMBRO',
    atq: 12,
    mov: 3,
    estado: 'NIV 7',
  },
  {
    id: '07_escudo',
    codigo: 'E-73',
    unidad: 'CARMESÍ',
    nombre: 'ESCUDO PESADO',
    atq: 4,
    mov: 3,
    estado: 'NIV 7',
  },
];

const UNIDADES_FILTRO = [
  'TODAS',
  'HALCÓN',
  'VENCEJO',
  'CORAL',
  'CÉFIRO',
  'BALUARTE',
  'UMBRA',
  'CARMESÍ',
  'PRISMA',
  'SOLARIS',
  'ENJAMBRE',
];

export function PantallaArsenal() {
  const tema = useTema();
  const c = tema.cromo;
  const [unidad, setUnidad] = useState('TODAS');
  const [categoria, setCategoria] = useState('TODO');
  const carmesi = unidad === 'CARMESÍ';
  const armas = carmesi ? ARMAS_CARMESI : ARMAS_PLACA;
  return (
    <Lienzo id={carmesi ? '08b' : '08'} mfd={8} ocultarNav>
      <Volver texto="UNIDAD" cromo={c} onPress={() => router.push('/unidad/halcon')} />
      <Linea x={377} y={66} familia="T800" tam={15} ls={1.5} color={c.texto} align="end">
        ARSENAL
      </Linea>
      <Linea x={377} y={80} familia="M" tam={7} ls={1} color={c.tenue} align="end">
        {`FILTRO POR UNIDAD · ${unidad}`}
      </Linea>
      <View style={{ position: 'absolute', left: 0, top: 94, width: 390, height: 22 }}>
        {UNIDADES_FILTRO.map((nombre, i) => (
          <Chip
            key={nombre}
            x={34 + i * 78}
            y={94}
            w={72}
            h={18}
            texto={nombre}
            cromo={c}
            relleno={unidad === nombre}
            color={c.ambar}
            tam={8}
            onPress={() => setUnidad(nombre)}
          />
        ))}
      </View>
      {['TODO', 'ARMAS', 'DEFENSA', 'MOCHILA'].map((nombre, i) => (
        <Chip
          key={nombre}
          x={34 + i * 78}
          y={118}
          w={70}
          h={16}
          texto={nombre}
          cromo={c}
          relleno={categoria === nombre}
          color={c.cian}
          tam={7.5}
          onPress={() => setCategoria(nombre)}
        />
      ))}
      {carmesi ? (
        <Panel
          x={34}
          y={142}
          w={342}
          h={96}
          cromo={c}
          borde={c.ambar}
          corte={10}
          pestana
          hi
        ></Panel>
      ) : null}
      {carmesi ? (
        <>
          <Linea x={46} y={160} familia="M" tam={7.5} ls={1} color={c.ambar}>
            YJ-16 · PESADO · NIVEL 7
          </Linea>
          <Linea x={46} y={184} familia="T800" tam={18} color={c.texto}>
            CARMESÍ
          </Linea>
          <Linea x={46} y={202} familia="M" tam={7} color={c.apagado}>
            3 PIEZAS PROPIAS · BLOQUEADAS
          </Linea>
          <Linea x={46} y={216} familia="M" tam={7} color={c.tenue}>
            SE DESBLOQUEAN AL ALCANZAR NIVEL 7
          </Linea>
          <Foto unidad="carmesi" x={226} y={146} w={144} h={88} />
        </>
      ) : null}
      {armas.slice(0, 8).map((arma, i) => {
        const col = i % 2;
        const fila = Math.floor(i / 2);
        const x = col === 0 ? 34 : 210;
        const y = (carmesi ? 248 : 142) + fila * 148;
        const equipada = arma.estado === 'EQUIPADA';
        return (
          <View key={arma.codigo} pointerEvents="none">
            <Panel
              x={x}
              y={y}
              w={166}
              h={140}
              cromo={c}
              borde={equipada ? c.verde : c.linea}
              corte={10}
              pestana
              hi={equipada}
            />
            <Linea x={x + 10} y={y + 16} familia="M" tam={7} ls={1} color={c.cian}>
              {arma.codigo}
            </Linea>
            <Linea
              x={x + 156}
              y={y + 16}
              familia="M"
              tam={6.4}
              color={carmesi ? c.ambar : c.tenue}
              align="end"
            >
              {arma.unidad}
            </Linea>
            <FotoArma id={arma.id} x={x + 8} y={y + 22} w={150} h={48} />
            <Linea
              x={x + 10}
              y={y + 88}
              familia="T700"
              tam={10}
              color={equipada ? c.texto : c.apagado}
              ancho={146}
            >
              {arma.nombre}
            </Linea>
            <Linea x={x + 10} y={y + 104} familia="M" tam={6.6} color={c.apagado}>
              ATQ
            </Linea>
            <Medidor
              x={x + 32}
              y={y + 98}
              n={12}
              ancho={120}
              alto={5}
              pct={(arma.atq / 12) * 100}
              cromo={c}
            />
            <Linea x={x + 10} y={y + 117} familia="M" tam={6.6} color={c.apagado}>
              MOV
            </Linea>
            <Medidor
              x={x + 32}
              y={y + 111}
              n={12}
              ancho={120}
              alto={5}
              pct={(arma.mov / 12) * 100}
              cromo={c}
            />
            <Linea
              x={x + 10}
              y={y + 131}
              familia="M"
              tam={7}
              ls={1}
              color={equipada ? c.verde : c.tenue}
            >
              {equipada ? 'EQUIPADA' : arma.estado}
            </Linea>
          </View>
        );
      })}
      <Boton
        x={34}
        y={734}
        w={342}
        h={44}
        texto={carmesi ? 'SE DESBLOQUEA EN NIVEL 7' : 'EQUIPAR EN RANURA'}
        cromo={c}
        deshabilitado={carmesi}
        onPress={() => tocar('lock')}
      />
    </Lienzo>
  );
}

export function PantallaTema() {
  const tema = useTema();
  const c = tema.cromo;
  const [elegido, setElegido] = useState<IdTema>(tema.id);
  const ficha = PALETA[elegido];
  return (
    <Lienzo id="09" mfd={9} ocultarNav>
      <Volver texto="PERFIL" cromo={c} onPress={() => router.push('/perfil')} />
      <Linea x={377} y={66} familia="T800" tam={13} ls={1} color={c.texto} align="end">
        TEMA DE PANTALLAS
      </Linea>
      <Linea x={377} y={80} familia="M" tam={7} ls={1} color={c.tenue} align="end">
        CAMBIA EL DISEÑO, NO LA UNIDAD
      </Linea>
      {ORDEN_TEMAS.map((id, i) => {
        const item = PALETA[id];
        const col = i % 2;
        const fila = Math.floor(i / 2);
        const x = col === 0 ? 34 : 210;
        const y = 98 + fila * 188;
        const activo = elegido === id;
        return (
          <Pressable
            key={id}
            onPress={() => {
              tocar('toque');
              setElegido(id);
            }}
            onLongPress={() => {
              tocar('tema');
              router.push('/vista-previa');
            }}
            style={{ position: 'absolute', left: x, top: y, width: 166, height: 178 }}
          >
            <Panel
              x={x}
              y={y}
              w={166}
              h={178}
              cromo={c}
              borde={activo ? c.cian : c.linea}
              corte={10}
              pestana
              hi={activo}
            />
            <View
              style={{
                position: 'absolute',
                left: x + 4,
                top: y + 4,
                width: 158,
                height: 90,
                backgroundColor: item.fondo,
              }}
            />
            <Linea x={x + 10} y={y + 148} familia="M" tam={6.4} ls={0.6} color={c.cian}>
              {`${item.lamina} · UNIDAD SIN CAMBIOS`}
            </Linea>
            <Linea x={x + 10} y={y + 165} familia="T800" tam={13} color={c.texto}>
              {item.nombre}
            </Linea>
            <Linea x={x + 156} y={y + 165} familia="M" tam={6.6} color={c.apagado} align="end">
              {item.descripcion}
            </Linea>
          </Pressable>
        );
      })}
      <Panel x={34} y={668} w={342} h={30} cromo={c} borde={c.linea} corte={6} />
      <Linea x={46} y={681} familia="M" tam={6.4} color={c.apagado}>
        CAMBIA: FONDO · CIRCUITOS · MARCOS · COLORES DE INTERFAZ
      </Linea>
      <Linea x={46} y={692} familia="M" tam={6.4} color={c.verde}>
        NO CAMBIA: HALCÓN CONSERVA SU BLINDAJE BLANCO/AZUL/NARANJA
      </Linea>
      <Boton
        x={34}
        y={708}
        w={342}
        h={44}
        texto={`APLICAR TEMA · ${ficha.nombre}`}
        cromo={c}
        onPress={() => {
          tocar('toque');
          useCabina.getState().aplicarTema(elegido);
        }}
      />
      <Linea x={205} y={772} familia="B500" tam={11.5} color={c.apagado} align="middle" ancho={320}>
        El tema cambia el diseño de las pantallas, no el mecha.
      </Linea>
    </Lienzo>
  );
}

export function PantallaVistaPrevia() {
  const c = PALETA.oro;
  const tema = useTema();
  return (
    <Lienzo id="09b" mfd={1} nav="inicio">
      <Tunel
        cx={205}
        cy={300}
        r0={28.2}
        opacidad={1}
        cromo={c}
        reducir={tema.reducirEfectos}
        clip={{ x: 0, y: 90, w: 390, h: 420 }}
      />
      <Foto x={40} y={116} w={310} h={360} />
      <Linea
        x={206}
        y={100}
        familia="T800"
        tam={15}
        ls={2}
        color={c.texto}
        align="middle"
        ancho={240}
      >
        YJ-07 HALCÓN
      </Linea>
      <Linea
        x={205}
        y={114}
        familia="M"
        tam={7}
        ls={1.5}
        color={c.apagado}
        align="middle"
        ancho={260}
      >
        MISIÓN//CONTROL · HANGAR 07
      </Linea>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 0,
          top: 44,
          width: 390,
          height: 22,
          backgroundColor: '#02040A',
        }}
      />
      <Linea x={195} y={59} familia="M" tam={7} ls={1} color="#FFD36B" align="middle" ancho={340}>
        VISTA PREVIA EN VIVO · TEMA ORO · VUELVE EN 3 s
      </Linea>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 0,
          top: 636,
          width: 390,
          height: 208,
          backgroundColor: c.navFondo,
          borderTopLeftRadius: 14,
          borderTopRightRadius: 14,
        }}
      />
      <Linea x={34} y={670} familia="T800" tam={15} color="#FFD36B">
        TEMA ORO
      </Linea>
      <Linea x={376} y={668} familia="M" tam={6.4} color={c.tenue} align="end">
        MANTÉN PULSADO PARA PROBAR
      </Linea>
      <Linea x={34} y={686} familia="M" tam={6.6} color={c.verde}>
        SOLO CAMBIA LA INTERFAZ · LA UNIDAD CONSERVA SUS COLORES
      </Linea>
      {ORDEN_TEMAS.map((id, i) => (
        <Linea
          key={id}
          x={34 + i * 58 + 24}
          y={735}
          familia="B700"
          tam={7.6}
          color={id === 'oro' ? c.texto : c.apagado}
          align="middle"
          ancho={46}
        >
          {PALETA[id].nombre}
        </Linea>
      ))}
      <Boton
        x={34}
        y={752}
        w={210}
        h={44}
        texto="APLICAR ORO"
        cromo={c}
        tam={12}
        onPress={() => {
          useCabina.getState().aplicarTema('oro');
          router.back();
        }}
      />
      <Boton
        x={252}
        y={752}
        w={124}
        h={44}
        texto="CANCELAR"
        cromo={c}
        variante="secundario"
        tam={10}
        onPress={() => router.back()}
      />
    </Lienzo>
  );
}

export function PantallaPerfil() {
  const tema = useTema();
  const c = tema.cromo;
  const piloto = useCabina((estado) => estado.piloto);
  const temaNombre = PALETA[useCabina((estado) => estado.temaId)].nombre;
  const vacios = new Set([1, 7, 8, 15, 21, 22, 25]);
  return (
    <Lienzo id="10" mfd={10} nav="perfil">
      <Linea x={34} y={74} familia="T800" tam={15} ls={1.5} color={c.texto}>
        PERFIL
      </Linea>
      <Linea x={34} y={90} familia="M" tam={7} ls={1} color={c.tenue}>
        PILOTO · LÍNEA YJ
      </Linea>
      <Pressable
        accessibilityLabel="Ajustes"
        onPress={() => router.push('/ajustes')}
        style={{
          position: 'absolute',
          left: 348,
          top: 56,
          width: 32,
          height: 32,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: c.linea2,
        }}
      />
      <Panel x={34} y={100} w={342} h={104} cromo={c} borde={c.cian2} corte={12} hi />
      <Dial cx={82} cy={152} r={34} sw={5} segs={30} pct={83} color={c.cian} cromo={c} />
      <Linea x={82} y={158} familia="T800" tam={16} color={c.cian} align="middle" ancho={40}>
        08
      </Linea>
      <Linea
        x={82}
        y={201}
        familia="M"
        tam={7}
        ls={1.4}
        color={c.apagado}
        align="middle"
        ancho={50}
      >
        NIVEL
      </Linea>
      <Linea x={130} y={122} familia="M" tam={7.5} ls={1.2} color={c.cian}>
        PILOTO 07
      </Linea>
      <Linea x={130} y={144} familia="B700" tam={19} color={c.texto}>
        {piloto.nombre}
      </Linea>
      <Chip
        x={135}
        y={152}
        w={84}
        h={16}
        texto="RANGO · TENIENTE"
        cromo={c}
        relleno
        color={c.ambar}
        tam={8}
      />
      <Linea x={130} y={184} familia="M" tam={7} color={c.apagado}>
        XP PILOTO
      </Linea>
      <Linea x={364} y={185} familia="T800" tam={10} color={c.cian} align="end">
        2.480 / 3.000
      </Linea>
      <Medidor x={130} y={190} n={20} ancho={234} alto={6} pct={83} cromo={c} />
      <Panel x={34} y={214} w={342} h={176} cromo={c} borde={c.linea2} corte={10} />
      <Linea x={46} y={232} familia="M" tam={7.2} ls={1} color={c.cian}>
        RACHA DIARIA · NOVIEMBRE 2026
      </Linea>
      <Linea x={364} y={232} familia="T800" tam={9} color={c.ambar} align="end">
        5 DÍAS
      </Linea>
      <Linea x={364} y={244} familia="M" tam={6.2} color={c.tenue} align="end">
        MEJOR RACHA: 6 DÍAS
      </Linea>
      {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((dia, i) => (
        <Linea
          key={dia}
          x={67 + i * 46}
          y={258}
          familia="M"
          tam={6.6}
          color={c.apagado}
          align="middle"
          ancho={20}
        >
          {dia}
        </Linea>
      ))}
      {Array.from({ length: 30 }, (_, n) => {
        const dia = n + 1;
        const col = (dia + 5) % 7;
        const fila = Math.floor((dia + 5) / 7);
        const x = 46 + col * 46;
        const y = 264 + fila * 20;
        const vacio = vacios.has(dia);
        return (
          <View
            key={dia}
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 42,
              height: 16,
              borderRadius: 2,
              backgroundColor: vacio ? '#0A1224' : c.naranja,
              borderWidth: dia === 30 ? 1.6 : 0.6,
              borderColor: dia === 30 ? c.ambar : c.linea,
            }}
          >
            <Linea
              x={21}
              y={12}
              familia="M"
              tam={6.4}
              color={vacio ? c.tenue : c.marino}
              align="middle"
              ancho={40}
            >
              {String(dia)}
            </Linea>
          </View>
        );
      })}
      <Panel x={34} y={400} w={342} h={96} cromo={c} borde={c.ambar} corte={10} hi />
      <Foto x={248} y={402} w={124} h={92} />
      <Linea x={80} y={422} familia="M" tam={7.2} ls={1} color={c.ambar}>
        PILOTO DEL MES · NOV
      </Linea>
      <Linea x={80} y={442} familia="B700" tam={15} color={c.texto}>
        {piloto.nombre}
      </Linea>
      <Linea x={48} y={464} familia="M" tam={7} color={c.texto}>
        31 MISIONES · 96% A TIEMPO
      </Linea>
      <Linea x={48} y={478} familia="M" tam={6.6} color={c.tenue}>
        UNIDAD: YJ-07 HALCÓN · +500 XP
      </Linea>
      <Linea x={34} y={514} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        INSIGNIAS POR UNIDAD
      </Linea>
      <Linea x={377} y={514} familia="M" tam={7} color={c.cian} align="end">
        1 / 10
      </Linea>
      {[
        'HALCÓN',
        'VENCEJO',
        'CORAL',
        'CÉFIRO',
        'BALUARTE',
        'UMBRA',
        'CARMESÍ',
        'PRISMA',
        'SOLARIS',
        'ENJAMBRE',
      ].map((nombre, i) => {
        const x = 34 + (i % 5) * 69;
        const y = i < 5 ? 522 : 590;
        const abierta = i === 0;
        return (
          <View
            key={nombre}
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 63,
              height: 62,
              borderWidth: 1,
              borderColor: abierta ? c.ambar : c.linea,
            }}
          >
            <Linea
              x={31}
              y={36}
              familia="B700"
              tam={7}
              color={abierta ? c.texto : c.tenue}
              align="middle"
              ancho={60}
            >
              {nombre}
            </Linea>
          </View>
        );
      })}
      <Pressable
        onPress={() => router.push('/ajustes')}
        style={{ position: 'absolute', left: 34, top: 656, width: 342, height: 28 }}
      >
        <Linea x={46} y={674} familia="M" tam={7.5} color={c.apagado}>
          ACCESIBILIDAD Y SONIDO
        </Linea>
        <Linea x={364} y={674} familia="B700" tam={10.5} color={c.cian} align="end">
          AJUSTES ›
        </Linea>
      </Pressable>
      <Pressable
        onPress={() => router.push('/tema')}
        style={{ position: 'absolute', left: 34, top: 690, width: 342, height: 28 }}
      >
        <Linea x={46} y={708} familia="M" tam={7.5} color={c.apagado}>
          TEMA DE LAS PANTALLAS
        </Linea>
        <Linea x={364} y={708} familia="B700" tam={10.5} color={c.cian} align="end">
          {`${temaNombre}  ›`}
        </Linea>
      </Pressable>
    </Lienzo>
  );
}

export function PantallaAjustes() {
  const tema = useTema();
  const c = tema.cromo;
  const guardados = useCabina((estado) => estado.ajustes);
  const [ajustes, setAjustes] = useState(guardados);
  const filas: {
    titulo: string;
    sub: string;
    tipo: 'toggle' | 'slider';
    clave: keyof typeof ajustes;
    y: number;
  }[] = [
    {
      titulo: 'Texto grande',
      sub: 'Aumenta todos los textos de la interfaz',
      tipo: 'toggle',
      clave: 'textoGrande',
      y: 220,
    },
    {
      titulo: 'Tamaño del texto',
      sub: 'Escala de la interfaz',
      tipo: 'slider',
      clave: 'escalaTexto',
      y: 266,
    },
    {
      titulo: 'Alto contraste',
      sub: 'Fondos negros puros, bordes y texto blancos',
      tipo: 'toggle',
      clave: 'altoContraste',
      y: 312,
    },
    {
      titulo: 'Reducir efectos',
      sub: 'Sin glitch, escaneo, partículas ni parpadeo',
      tipo: 'toggle',
      clave: 'reducirEfectos',
      y: 358,
    },
    {
      titulo: 'Etiquetas para lector de pantalla',
      sub: 'Nombres hablados en botones y piezas',
      tipo: 'toggle',
      clave: 'lectorPantalla',
      y: 404,
    },
    {
      titulo: 'Vibración al tocar',
      sub: 'Toque corto 10 ms · fijar pieza 30 ms',
      tipo: 'toggle',
      clave: 'vibracion',
      y: 472,
    },
    {
      titulo: 'Intensidad de vibración',
      sub: 'BAJA · MEDIA · ALTA',
      tipo: 'slider',
      clave: 'intensidad',
      y: 518,
    },
    {
      titulo: 'Sonidos de interfaz',
      sub: 'Bip, LOCK y fanfarria de misión',
      tipo: 'toggle',
      clave: 'sonidos',
      y: 564,
    },
    { titulo: 'Volumen', sub: 'Volumen de la interfaz', tipo: 'slider', clave: 'volumen', y: 610 },
  ];

  return (
    <Lienzo id="11" mfd={11} ocultarNav>
      <Volver texto="PERFIL" cromo={c} onPress={() => router.push('/perfil')} />
      <Linea x={377} y={66} familia="T800" tam={15} ls={1.5} color={c.texto} align="end">
        AJUSTES
      </Linea>
      <Linea x={377} y={80} familia="M" tam={7} ls={1} color={c.tenue} align="end">
        ACCESIBILIDAD · HÁPTICA · SONIDO
      </Linea>
      <Panel x={34} y={96} w={342} h={92} cromo={c} borde={c.cian2} corte={12} />
      <Linea x={46} y={112} familia="M" tam={7} ls={1} color={c.cian}>
        {`VISTA PREVIA · TEXTO GRANDE ${Math.round(ajustes.escalaTexto * 100)}%`}
      </Linea>
      <Linea
        x={46}
        y={140}
        familia="B700"
        tam={20 * (ajustes.textoGrande ? ajustes.escalaTexto : 1)}
        color={ajustes.altoContraste ? '#FFFFFF' : c.texto}
      >
        Entregar etiquetas
      </Linea>
      <Linea x={46} y={160} familia="B600" tam={13.5} color={c.texto2}>
        Edén Botánico · 6/9 sub-objetivos
      </Linea>
      <Linea x={46} y={178} familia="M" tam={6.4} color={c.verde}>
        CONTRASTE ALTO: TEXTO #FFFFFF SOBRE #000000 · 21:1
      </Linea>
      <Linea x={34} y={210} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        ACCESIBILIDAD
      </Linea>
      <Linea x={34} y={462} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        HÁPTICA Y SONIDO
      </Linea>
      {filas.map((fila) => {
        const valor = ajustes[fila.clave];
        const on = typeof valor === 'boolean' ? valor : false;
        return (
          <Pressable
            key={fila.titulo}
            onPress={() => {
              if (fila.tipo !== 'toggle') return;
              tocar('toque');
              setAjustes({ ...ajustes, [fila.clave]: !on });
            }}
            style={{ position: 'absolute', left: 34, top: fila.y, width: 342, height: 40 }}
          >
            <Linea x={46} y={fila.y + 16} familia="B700" tam={11.5} color={c.texto}>
              {fila.titulo}
            </Linea>
            <Linea x={46} y={fila.y + 30} familia="M" tam={6.4} color={c.tenue}>
              {fila.sub}
            </Linea>
            {fila.tipo === 'toggle' ? (
              <View
                style={{
                  position: 'absolute',
                  left: 296,
                  top: 8,
                  width: 34,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: on ? c.verde : '#0A1224',
                  borderWidth: 1,
                  borderColor: on ? c.verde : c.linea2,
                }}
              >
                <View
                  style={{
                    position: 'absolute',
                    left: on ? 16 : 2,
                    top: 2,
                    width: 13,
                    height: 13,
                    borderRadius: 7,
                    backgroundColor: on ? c.marino : c.tenue,
                  }}
                />
              </View>
            ) : (
              <Linea x={364} y={fila.y + 18} familia="T800" tam={11} color={c.cian} align="end">
                {fila.clave === 'intensidad' ? 'MEDIA' : `${Math.round(Number(valor) * 100)}%`}
              </Linea>
            )}
          </Pressable>
        );
      })}
      <Boton
        x={34}
        y={734}
        w={342}
        h={44}
        texto="GUARDAR AJUSTES"
        cromo={c}
        onPress={() => {
          tocar('toque');
          useCabina.getState().guardarAjustes(ajustes);
          router.back();
        }}
      />
    </Lienzo>
  );
}

export function PantallaCompletada() {
  const tema = useTema();
  const c = tema.cromo;
  const cierre = useCabina((estado) => estado.ultimoCierre);
  return (
    <Lienzo id="04" mfd={4} nav="misiones">
      <Tunel
        cx={205}
        cy={222}
        r0={20.2}
        opacidad={1}
        cromo={c}
        reducir={tema.reducirEfectos}
        clip={{ x: 54, y: 72, w: 302, h: 300 }}
      />
      <Foto x={0} y={60} w={390} h={330} opacidad={0.9} />
      <Linea x={34} y={66} familia="M" tam={8.5} ls={1.4} color={c.cian}>
        INFORME DE MISIÓN
      </Linea>
      <Linea x={377} y={66} familia="M" tam={8.5} color={c.tenue} align="end">
        LOG-0520
      </Linea>
      <Linea x={34} y={98} familia="M" tam={7} color={c.apagado}>
        ARMADURA
      </Linea>
      <Linea x={34} y={120} familia="T800" tam={20} color={c.verde}>
        100%
      </Linea>
      <Linea x={34} y={133} familia="M" tam={6.5} color={c.verde}>
        10/10 MÓDULOS · LOCK
      </Linea>
      <Linea
        x={206}
        y={382}
        familia="T800"
        tam={21}
        ls={2.5}
        color={c.texto}
        align="middle"
        ancho={340}
      >
        MISIÓN COMPLETADA
      </Linea>
      <Linea x={206} y={406} familia="B600" tam={17} color={c.cian} align="middle" ancho={340}>
        {cierre?.nombre ?? 'Entregar etiquetas Edén Botánico'}
      </Linea>
      <Linea x={206} y={427} familia="B500" tam={14} color={c.apagado} align="middle" ancho={340}>
        Objetivo cumplido. Buen trabajo, piloto.
      </Linea>
      <Panel x={34} y={444} w={110} h={92} cromo={c} borde={c.linea2} corte={7} />
      <Panel x={150} y={444} w={110} h={92} cromo={c} borde={c.linea2} corte={7} />
      <Panel x={266} y={444} w={110} h={92} cromo={c} borde={c.linea2} corte={7} />
      <Linea x={89} y={470} familia="M" tam={7.5} color={c.apagado} align="middle" ancho={90}>
        XP GANADA
      </Linea>
      <Linea x={89} y={500} familia="T800" tam={20} color={c.ambar} align="middle" ancho={90}>
        {`+${cierre?.xpGanada ?? 350}`}
      </Linea>
      <Linea x={205} y={470} familia="M" tam={7.5} color={c.apagado} align="middle" ancho={90}>
        TIEMPO
      </Linea>
      <Linea x={205} y={500} familia="T800" tam={17} color={c.texto} align="middle" ancho={90}>
        4D 06H
      </Linea>
      <Linea x={205} y={522} familia="M" tam={7.5} color={c.tenue} align="middle" ancho={90}>
        PLAN 7D
      </Linea>
      <Dial cx={321} cy={496} r={24} sw={4} segs={18} pct={100} color={c.cian} cromo={c} />
      <Linea x={321} y={500} familia="T800" tam={11} color={c.cian} align="middle" ancho={40}>
        9/9
      </Linea>
      <Linea x={34} y={556} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
        NIVEL DE PILOTO 08
      </Linea>
      <Linea x={377} y={556} familia="M" tam={8.5} color={c.ambar} align="end">
        2.830 / 3.000 XP
      </Linea>
      <Medidor x={34} y={564} n={30} ancho={332} alto={10} pct={94} cromo={c} />
      <Panel x={34} y={586} w={342} h={74} cromo={c} borde={c.linea2} corte={10} />
      <Linea x={46} y={616} familia="M" tam={8.5} color={c.verde}>
        0520 MISIÓN 02 .............. COMPLETADA
      </Linea>
      <Linea x={46} y={628} familia="M" tam={8.5} color={c.ambar}>
        0521 +350 XP TRANSFERIDOS AL PILOTO
      </Linea>
      <Linea x={46} y={640} familia="M" tam={8.5} color={c.cian}>
        0522 REGRESANDO A BASE
      </Linea>
      <Boton
        x={34}
        y={672}
        w={222}
        h={44}
        texto="VOLVER AL HANGAR"
        cromo={c}
        onPress={() => router.push('/hangar')}
      />
      <Boton
        x={264}
        y={672}
        w={112}
        h={44}
        texto="SIGUIENTE  ›"
        cromo={c}
        variante="secundario"
        tam={12}
        onPress={() => router.push('/misiones')}
      />
    </Lienzo>
  );
}
