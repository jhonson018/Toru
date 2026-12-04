import { Path, Rect, Svg } from 'react-native-svg';

import { useTema } from '@/theme/TemaProvider';
import gruas from '@/ui/extraido/gruas.json';
import rayos from '@/ui/extraido/rayos.json';
import type { IdFondo } from '@/ui/estrellas';
import { Foto } from '@/ui/Foto';
import { Linea } from '@/ui/Linea';
import { Panel } from '@/ui/cromo';
import { Tunel } from '@/ui/Tunel';

/**
 * Inicios de tema v8–v12.
 *
 * Los rayos (v8) y las grúas (v10) salen de los SVG.
 * El mosaico de v11 y la tabla de v10 usan los textos de esas láminas.
 * La barra de pestañas la pone la pantalla, con INICIO activo (v16.1).
 */

const FILAS_V8 = [
  {
    codigo: 'M-02 · ALTA',
    titulo: 'Entregar etiquetas Edén Botánico',
    meta: '25 NOV · 18:00  ·  T-02D 03H',
    pct: '67%',
    y: 546,
  },
  {
    codigo: 'M-01 · MEDIA',
    titulo: 'Portafolio web',
    meta: '28 NOV · 12:00  ·  T-05D 21H',
    pct: '38%',
    y: 610,
  },
  {
    codigo: 'M-03 · MEDIA',
    titulo: 'Rediseño de logo',
    meta: '30 NOV · 10:00  ·  T-06D 19H',
    pct: '33%',
    y: 674,
  },
];

const TABLA_V10 = [
  { cod: '01', nombre: 'Portafolio web', fecha: '28 NOV', pct: '38', activa: false },
  { cod: '02', nombre: 'Entregar etiquetas…', fecha: '25 NOV', pct: '67', activa: true },
  { cod: '03', nombre: 'Rediseño de logo', fecha: '30 NOV', pct: '33', activa: false },
  { cod: '04', nombre: 'Fondo app hangar', fecha: '02 DIC', pct: '80', activa: false },
  { cod: '05', nombre: 'Brief cafetería', fecha: '04 DIC', pct: '0', activa: false },
];

const MOSAICO = [
  {
    x: 34,
    y: 458,
    cod: 'MISIÓN 02',
    a: 'Entregar etiquetas',
    b: 'Edén Botánico',
    fecha: '25 NOV · 18:00',
    pct: '67%',
    resto: 'T-02D 03H',
    activa: true,
  },
  {
    x: 210,
    y: 458,
    cod: 'MISIÓN 01',
    a: 'Portafolio web',
    b: '',
    fecha: '28 NOV · 12:00',
    pct: '38%',
    resto: 'T-05D 21H',
    activa: false,
  },
  {
    x: 34,
    y: 594,
    cod: 'MISIÓN 03',
    a: 'Rediseño de logo',
    b: '',
    fecha: '30 NOV · 10:00',
    pct: '33%',
    resto: 'T-06D 19H',
    activa: false,
  },
  {
    x: 210,
    y: 594,
    cod: 'MISIÓN 04',
    a: 'Fondo app hangar',
    b: '',
    fecha: '02 DIC · 17:00',
    pct: '80%',
    resto: 'T-09D 02H',
    activa: false,
  },
];

type Grua = {
  tag: string;
  x?: string;
  y?: string;
  width?: string;
  height?: string;
  fill?: string;
  stroke?: string;
  d?: string;
  'stroke-width'?: string;
  opacity?: string;
};

export function TemasInicio({ fondo }: { fondo: IdFondo }) {
  const tema = useTema();
  const c = tema.cromo;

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
          clip={{ x: 0, y: fondo === 'v11' ? 0 : 40, w: 390, h: 560 }}
        />
      ) : null}

      {fondo === 'v8' ? <Rayos color={c.c1} /> : null}
      {fondo === 'v10' ? <Gruas /> : null}

      <Foto
        x={fondo === 'v9' ? 150 : fondo === 'v11' || fondo === 'v8' ? 0 : 20}
        y={fondo === 'v10' ? 74 : fondo === 'v11' ? 40 : fondo === 'v8' ? 40 : 90}
        w={fondo === 'v9' ? 240 : fondo === 'v8' || fondo === 'v11' ? 390 : 340}
        h={fondo === 'v9' ? 520 : fondo === 'v8' ? 480 : fondo === 'v10' ? 292 : 360}
      />

      {fondo === 'v9' ? (
        <>
          <Linea x={72} y={64} familia="M" tam={8} color={c.apagado}>
            UNIDAD 07
          </Linea>
          <Linea x={72} y={86} familia="T800" tam={16} color={c.texto}>
            YJ-07
          </Linea>
          <Linea x={72} y={104} familia="T800" tam={16} color={c.c1}>
            HALCÓN
          </Linea>
          <Linea x={34} y={132} familia="M" tam={7} color={c.apagado}>
            ENSAMBLAJE
          </Linea>
          <Linea x={184} y={132} familia="T800" tam={13} color={c.verde} align="end">
            100%
          </Linea>
          <Linea x={34} y={152} familia="M" tam={6.8} color={c.verde}>
            FASE: EN LÍNEA
          </Linea>
          <Linea x={34} y={192} familia="T800" tam={15} color={c.texto}>
            MISIONES
          </Linea>
          <Linea x={34} y={210} familia="B700" tam={10} ls={1.5} color={c.c1}>
            ACTIVAS · 05
          </Linea>
          <TarjetaAmbar y={222} alta titulo="Entregar etiquetas" sub="Edén Botánico" />
          <TarjetaAmbar y={384} titulo="Portafolio web" sub="" />
          <TarjetaAmbar y={512} titulo="Rediseño de logo" sub="" />
        </>
      ) : null}

      {fondo === 'v8' ? (
        <>
          <Linea x={78} y={64} familia="M" tam={8.5} ls={1.4} color={c.apagado}>
            PILOTO // UNIDAD 07
          </Linea>
          <Linea x={78} y={85} familia="T800" tam={15} color={c.texto}>
            YJ-07 HALCÓN
          </Linea>
          <Linea x={28} y={506} familia="T700" tam={14} color={c.texto}>
            MISIONES ACTIVAS
          </Linea>
          <Linea x={382} y={506} familia="T700" tam={13} color={c.c1} align="end">
            05
          </Linea>
          {FILAS_V8.map((fila) => (
            <Panel
              key={fila.codigo}
              x={28}
              y={fila.y}
              w={354}
              h={58}
              cromo={c}
              borde={c.linea2}
              corte={11}
              forma="round"
            />
          ))}
          {FILAS_V8.map((fila) => (
            <Linea
              key={fila.codigo}
              x={42}
              y={fila.y + 36}
              familia="B700"
              tam={15}
              color={c.texto}
              ancho={250}
            >
              {fila.titulo}
            </Linea>
          ))}
          {FILAS_V8.map((fila) => (
            <Linea
              key={`${fila.codigo}-p`}
              x={368}
              y={fila.y + 30}
              familia="T800"
              tam={14}
              color={c.c1}
              align="end"
            >
              {fila.pct}
            </Linea>
          ))}
        </>
      ) : null}

      {fondo === 'v10' ? (
        <>
          <Linea x={78} y={58} familia="M" tam={8.5} color={c.apagado}>
            PILOTO // UNIDAD 07
          </Linea>
          <Linea x={78} y={79} familia="T800" tam={15} color={c.texto}>
            YJ-07 HALCÓN
          </Linea>
          <Linea x={52} y={394} familia="M" tam={7.5} color={c.c1}>
            TABLA DE MISIONES
          </Linea>
          <Linea x={369} y={394} familia="M" tam={7.5} color={c.tenue} align="end">
            05 ACTIVAS
          </Linea>
          <Linea x={46} y={414} familia="M" tam={8.5} color={c.apagado}>
            COD
          </Linea>
          <Linea x={84} y={414} familia="M" tam={8.5} color={c.apagado}>
            MISIÓN
          </Linea>
          <Linea x={270} y={414} familia="M" tam={8.5} color={c.apagado}>
            LÍMITE
          </Linea>
          {TABLA_V10.map((fila, i) => {
            const y = 446 + i * 38;
            return (
              <Linea
                key={fila.cod}
                x={46}
                y={y}
                familia="M"
                tam={8}
                color={fila.activa ? c.texto : c.apagado}
              >
                {`${fila.cod}   ${fila.nombre}          ${fila.fecha}   ${fila.pct}`}
              </Linea>
            );
          })}
          <Linea
            x={205}
            y={660}
            familia="T800"
            tam={14}
            ls={2}
            color={c.marino}
            align="middle"
            ancho={300}
          >
            ABRIR MISIÓN 02
          </Linea>
        </>
      ) : null}

      {fondo === 'v11' ? (
        <>
          <Linea x={34} y={172} familia="M" tam={7.5} color={c.verde}>
            {'> PILOTO EN CABINA'}
          </Linea>
          <Linea x={34} y={184} familia="M" tam={7.5} color={c.c1}>
            {'> ENLACE NEURAL 4ms'}
          </Linea>
          <Linea x={34} y={446} familia="T700" tam={14} color={c.texto}>
            MISIONES ACTIVAS
          </Linea>
          <Linea x={376} y={446} familia="T700" tam={13} color={c.c1} align="end">
            04 / 05
          </Linea>
          {MOSAICO.map((carta) => (
            <Panel
              key={carta.cod + carta.x}
              x={carta.x}
              y={carta.y}
              w={166}
              h={126}
              cromo={c}
              borde={carta.activa ? c.c1 : c.linea}
              corte={16}
              forma="round2"
            />
          ))}
          {MOSAICO.map((carta) => (
            <Linea
              key={`${carta.cod}-t`}
              x={carta.x + 12}
              y={carta.y + 28}
              familia="B700"
              tam={15.5}
              color={c.texto}
              ancho={140}
            >
              {carta.a}
            </Linea>
          ))}
          {MOSAICO.map((carta) => (
            <Linea
              key={`${carta.cod}-p`}
              x={carta.x + 150}
              y={carta.y + 100}
              familia="T800"
              tam={12}
              color={c.c1}
              align="end"
            >
              {carta.pct}
            </Linea>
          ))}
        </>
      ) : null}

      {fondo === 'v12' ? (
        <>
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
          <Svg
            width={390}
            height={844}
            style={{ position: 'absolute', left: 0, top: 0 }}
            pointerEvents="none"
          >
            <Rect x={85} y={438} width={240} height={44} rx={22} fill={c.c1} opacity={0.07} />
          </Svg>
        </>
      ) : null}
    </>
  );
}

function Rayos({ color }: { color: string }) {
  return (
    <Svg
      width={390}
      height={844}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      {rayos.map((rayo) => (
        <Path key={rayo.d} d={rayo.d} stroke={color} strokeWidth={rayo.w} opacity={0.5} />
      ))}
    </Svg>
  );
}

function Gruas() {
  const piezas = gruas as Grua[];
  return (
    <Svg
      width={390}
      height={844}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      {piezas.map((pieza, i) =>
        pieza.tag === 'rect' ? (
          <Rect
            key={i}
            x={Number(pieza.x)}
            y={Number(pieza.y)}
            width={Number(pieza.width)}
            height={Number(pieza.height)}
            fill={pieza.fill === 'url(#hazP)' ? '#FF7B2B' : pieza.fill}
            stroke={pieza.stroke}
            opacity={0.9}
          />
        ) : (
          <Path
            key={i}
            d={pieza.d}
            stroke={pieza.stroke}
            strokeWidth={Number(pieza['stroke-width'] ?? 1)}
            fill={pieza.fill === 'none' ? 'none' : (pieza.fill ?? 'none')}
            opacity={Number(pieza.opacity ?? 1)}
          />
        ),
      )}
    </Svg>
  );
}

function TarjetaAmbar({
  y,
  titulo,
  sub,
  alta = false,
}: {
  y: number;
  titulo: string;
  sub: string;
  alta?: boolean;
}) {
  const c = useTema().cromo;
  return (
    <>
      <Panel
        x={20}
        y={y}
        w={212}
        h={alta ? 150 : 116}
        cromo={c}
        borde={alta ? c.c1 : c.linea}
        corte={12}
        forma="bevel4"
        hi={alta}
      />
      <Linea x={32} y={y + 22} familia="M" tam={8} color={c.c1}>
        {alta ? 'MISIÓN 02' : 'MISIÓN'}
      </Linea>
      <Linea x={32} y={y + 46} familia="B700" tam={17} color={c.texto} ancho={180}>
        {titulo}
      </Linea>
      {sub ? (
        <Linea x={32} y={y + 66} familia="B700" tam={17} color={c.texto}>
          {sub}
        </Linea>
      ) : null}
    </>
  );
}
