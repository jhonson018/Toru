import { useEffect, useMemo } from 'react';
import {
  Canvas,
  Circle,
  Group,
  Line,
  LinearGradient,
  Oval,
  Path,
  RadialGradient,
  Rect,
  Skia,
  Text,
  useClock,
  useFont,
  vec,
} from '@shopify/react-native-skia';
import { useDerivedValue, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { FUENTE_MONO_TTF } from '../tema/fuentes';
import { LIENZO, type Tema } from '../tema/temas';
import { useTema, useFondoQuieto, useTienda } from '../tema/tienda';
import { ColumnaCodigo } from './Codigo';
import {
  CUBOS,
  ESTRELLAS,
  FLUJO,
  MATRIZ,
  PLANETA,
  POLVO,
  FASES_LED,
  cuboEstrella,
  type Estrella,
  type Polvo,
} from './datosFondo';
import { BUCLE_MS, FPS } from './fase';
import { configFondo, type IdFondo } from './pantallas';
import { Tunel } from './Tunel';

const ROMBOS = [70, 50, 32, 13.44];

function rombo(cx: number, cy: number, semi: number): string {
  return `M ${cx} ${cy - semi} L ${cx + semi} ${cy} L ${cx} ${cy + semi} L ${cx - semi} ${cy} Z`;
}

function conAlfa(hex: string, alfa: number): string {
  return `${hex}${Math.round(alfa * 255)
    .toString(16)
    .padStart(2, '0')}`;
}

const ESCALA_Y = LIENZO.alto / LIENZO.ancho;

export default function FondoVivo({ pantalla }: { pantalla: IdFondo }) {
  const tema = useTema();
  const quieto = useFondoQuieto();
  const altoContraste = useTienda((s) => s.altoContraste);
  const cfg = configFondo(pantalla, tema.id);
  const clock = useClock();
  const reducir = useSharedValue(quieto ? 1 : 0);
  useEffect(() => {
    reducir.value = quieto ? 1 : 0;
  }, [quieto, reducir]);
  const phi = useDerivedValue(() => {
    if (reducir.value > 0.5) return 0;
    const paso = 1000 / FPS;
    const t = Math.floor(clock.value / paso) * paso;
    return (t % BUCLE_MS) / BUCLE_MS;
  });

  return (
    <Canvas
      style={{ position: 'absolute', left: 0, top: 0, width: LIENZO.ancho, height: LIENZO.alto }}
    >
      {altoContraste ? (
        <Rect x={0} y={0} width={LIENZO.ancho} height={LIENZO.alto} color="#000000" />
      ) : (
        <LienzoFondo
          pantalla={pantalla}
          phi={phi}
          reducir={reducir}
          quieto={quieto}
          estrellasId={cfg.estrellas}
          codigoId={FLUJO[cfg.codigo] ? cfg.codigo : '01_inicio'}
        />
      )}
    </Canvas>
  );
}

function LienzoFondo({
  pantalla,
  phi,
  reducir,
  quieto,
  estrellasId,
  codigoId,
}: {
  pantalla: IdFondo;
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  quieto: boolean;
  estrellasId: string;
  codigoId: string;
}) {
  const tema = useTema();
  const cfg = configFondo(pantalla, tema.id);

  const pulso = useDerivedValue(() => {
    if (reducir.value > 0.5) return 1;
    return 0.72 + 0.28 * Math.sin(2 * Math.PI * phi.value);
  });
  const opMatriz = useDerivedValue(() => cfg.matriz * pulso.value);

  const matriz = useMemo(() => {
    const b = Skia.PathBuilder.Make();
    for (const [x, y] of MATRIZ.puntos) b.addRect(Skia.XYWHRect(x, y, MATRIZ.lado, MATRIZ.lado));
    return b.build();
  }, []);

  const cubos = useMemo(() => {
    const grupos: Estrella[][] = Array.from({ length: CUBOS }, () => []);
    for (const estrella of ESTRELLAS[estrellasId] ?? []) {
      grupos[cuboEstrella(estrella.x, estrella.y)].push(estrella);
    }
    return grupos;
  }, [estrellasId]);

  const deriva = useDerivedValue(() => {
    if (reducir.value > 0.5) return [{ translateX: 0 }, { translateY: 0 }];
    return [
      { translateX: 1.6 * Math.sin(2 * Math.PI * phi.value) },
      { translateY: 1.1 * Math.cos(2 * Math.PI * phi.value) },
    ];
  });

  const fuentePie = useFont(FUENTE_MONO_TTF, 6.5);
  const colorLed = tema.id === 'oro' ? tema.c1 : tema.c2;

  return (
    <Group>
      <CapaEspacio tema={tema} />
      <Rejilla phi={phi} reducir={reducir} color={tema.c1} />

      <Group transform={deriva}>
        {cubos.map((grupo, bin) => (
          <Cubo key={bin} bin={bin} estrellas={grupo} phi={phi} reducir={reducir} />
        ))}
      </Group>

      {cfg.planeta ? (
        <Planeta
          phi={phi}
          reducir={reducir}
          cx={cfg.planeta.cx}
          cy={cfg.planeta.cy}
          r={cfg.planeta.r}
        />
      ) : null}
      {cfg.luna ? (
        <Luna phi={phi} reducir={reducir} cx={cfg.luna.cx} cy={cfg.luna.cy} r={cfg.luna.r} />
      ) : null}
      {cfg.colonia ? (
        <Colonia
          phi={phi}
          reducir={reducir}
          x={cfg.colonia.x}
          y={cfg.colonia.y}
          rot={cfg.colonia.rot}
          escala={cfg.colonia.escala}
          opacidad={cfg.colonia.opacidad}
        />
      ) : null}

      <Group opacity={pulso}>
        {tema.rombos.map((color, i) => (
          <Path key={color} path={rombo(10, 830, ROMBOS[i])} color={color} />
        ))}
        <Path path={rombo(10, 830, ROMBOS[3])}>
          <LinearGradient
            start={vec(0, 844)}
            end={vec(20, 816)}
            colors={tema.acento}
            positions={[0, 0.6, 1]}
          />
        </Path>
        {ROMBOS.slice(0, 3).map((semi) => (
          <Path
            key={`t-${semi}`}
            path={rombo(10, 830, semi)}
            style="stroke"
            strokeWidth={0.8}
            color={tema.romboTrazo}
          />
        ))}
      </Group>
      <Group opacity={opMatriz}>
        <Path path={matriz} color="#FFFFFF" />
      </Group>

      <Vineta />
      <SombraSuperior color={tema.espacio[1]} />

      {quieto ? null : <PolvoCapa phi={phi} c1={tema.c1} c2={tema.c2} />}
      {quieto ? null : <Barrido phi={phi} color={tema.c1} />}

      <ColumnaCodigo id={codigoId} tema={tema} phi={phi} reducir={reducir} />
      <Line p1={vec(29, 98)} p2={vec(29, 736)} color={tema.linea} strokeWidth={0.6} />
      <Cinta color={tema.cinta} />
      {tema.pie.map((color, i) => (
        <Line
          key={color + i}
          p1={vec(330 + i * 4, 821)}
          p2={vec(333.5 + i * 4, 816)}
          color={color}
          strokeWidth={1.5}
        />
      ))}
      {fuentePie ? (
        <Text
          text={`YJ-07 · OS 4.2 · MFD-${cfg.mfd}`}
          x={34}
          y={822}
          font={fuentePie}
          color={tema.tenue}
        />
      ) : null}

      <Leds phi={phi} reducir={reducir} color={colorLed} />
      {cfg.tunel ? <Tunel cfg={cfg.tunel} phi={phi} reducir={reducir} color={tema.rojo} /> : null}
    </Group>
  );
}

function CapaEspacio({ tema }: { tema: Tema }) {
  return (
    <Group>
      <Group transform={[{ scaleY: ESCALA_Y }]}>
        <Rect x={0} y={0} width={LIENZO.ancho} height={LIENZO.ancho}>
          <RadialGradient
            c={vec(LIENZO.ancho * 0.5, LIENZO.ancho * 0.4)}
            r={LIENZO.ancho * 0.85}
            colors={[tema.espacio[0], tema.espacio[1]]}
          />
        </Rect>
        <Rect x={-LIENZO.ancho} y={0} width={LIENZO.ancho * 2} height={LIENZO.ancho}>
          <RadialGradient
            c={vec(0, LIENZO.ancho)}
            r={LIENZO.ancho}
            colors={[conAlfa(tema.hazeM, tema.hazeMOpacidad), conAlfa(tema.hazeM, 0)]}
          />
        </Rect>
        <Rect x={0} y={-LIENZO.ancho} width={LIENZO.ancho * 2} height={LIENZO.ancho * 2}>
          <RadialGradient
            c={vec(LIENZO.ancho, 0)}
            r={LIENZO.ancho}
            colors={[conAlfa(tema.hazeC, tema.hazeCOpacidad), conAlfa(tema.hazeC, 0)]}
          />
        </Rect>
      </Group>
    </Group>
  );
}

function Vineta() {
  return (
    <Group transform={[{ scaleY: ESCALA_Y }]}>
      <Rect x={0} y={0} width={LIENZO.ancho} height={LIENZO.ancho}>
        <RadialGradient
          c={vec(LIENZO.ancho * 0.5, LIENZO.ancho * 0.45)}
          r={LIENZO.ancho * 0.75}
          colors={['#00000000', '#00000000', '#00000099']}
          positions={[0, 0.6, 1]}
        />
      </Rect>
    </Group>
  );
}

function SombraSuperior({ color }: { color: string }) {
  return (
    <Rect x={0} y={0} width={LIENZO.ancho} height={96}>
      <LinearGradient
        start={vec(0, 0)}
        end={vec(0, 96)}
        colors={[conAlfa(color, 0.95), conAlfa(color, 0)]}
      />
    </Rect>
  );
}

const YS = Array.from({ length: Math.ceil(LIENZO.alto / 19.5) + 1 }, (_, i) => i * 19.5);
const XS = Array.from({ length: Math.ceil(LIENZO.ancho / 19.5) + 1 }, (_, i) => i * 19.5);

function Rejilla({
  phi,
  reducir,
  color,
}: {
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  color: string;
}) {
  return (
    <Group>
      {XS.map((x) => (
        <Line
          key={x}
          p1={vec(x, 0)}
          p2={vec(x, LIENZO.alto)}
          color={color}
          strokeWidth={0.65}
          opacity={0.035}
        />
      ))}
      {YS.map((y) => (
        <LineaRejilla key={y} y={y} phi={phi} reducir={reducir} color={color} />
      ))}
    </Group>
  );
}

function LineaRejilla({
  y,
  phi,
  reducir,
  color,
}: {
  y: number;
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  color: string;
}) {
  const opacity = useDerivedValue(() => {
    if (reducir.value > 0.5) return 0.035;
    const yOnda = (phi.value * 1.3 - 0.15) * LIENZO.alto;
    const d = (y - yOnda) / 81;
    return 0.035 + 0.075 * Math.exp(-d * d);
  });
  return (
    <Line
      p1={vec(0, y)}
      p2={vec(LIENZO.ancho, y)}
      color={color}
      strokeWidth={0.65}
      opacity={opacity}
    />
  );
}

function Barrido({ phi, color }: { phi: SharedValue<number>; color: string }) {
  const y = useDerivedValue(() => (phi.value * 1.25 - 0.12) * LIENZO.alto);
  const top = useDerivedValue(() => y.value - 38);
  const p1 = useDerivedValue(() => vec(0, y.value));
  const p2 = useDerivedValue(() => vec(LIENZO.ancho, y.value));
  return (
    <Group>
      <Rect x={0} y={top} width={LIENZO.ancho} height={76} color={color} opacity={0.07} />
      <Line p1={p1} p2={p2} color={color} strokeWidth={0.8} opacity={0.16} />
    </Group>
  );
}

function Cubo({
  bin,
  estrellas,
  phi,
  reducir,
}: {
  bin: number;
  estrellas: Estrella[];
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
}) {
  const opacity = useDerivedValue(() => {
    if (reducir.value > 0.5) return 1;
    const fase = (bin / CUBOS) * Math.PI * 2;
    return 0.6 + 0.4 * Math.sin(4 * Math.PI * phi.value + fase);
  });
  return (
    <Group opacity={opacity}>
      {estrellas.map((e, i) => (
        <Group key={i}>
          <Circle cx={e.x} cy={e.y} r={e.r} color={e.fill} opacity={e.o} />
          {e.cruz ? (
            <>
              <Line
                p1={vec(e.x - 4, e.y)}
                p2={vec(e.x + 4, e.y)}
                color="#FFFFFF"
                strokeWidth={0.4}
                opacity={e.cruz}
              />
              <Line
                p1={vec(e.x, e.y - 4)}
                p2={vec(e.x, e.y + 4)}
                color="#FFFFFF"
                strokeWidth={0.4}
                opacity={e.cruz}
              />
            </>
          ) : null}
        </Group>
      ))}
    </Group>
  );
}

function Planeta({
  phi,
  reducir,
  cx,
  cy,
  r,
}: {
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  cx: number;
  cy: number;
  r: number;
}) {
  const tema = useTema();
  const clip = useMemo(() => {
    const b = Skia.PathBuilder.Make();
    b.addCircle(404, 250, 150);
    return b.build();
  }, []);
  const nubes = useMemo(
    () =>
      PLANETA.nubes
        .map((n) => ({ path: Skia.Path.MakeFromSVGString(n.d), o: n.o }))
        .filter((n): n is { path: NonNullable<typeof n.path>; o: number } => n.path != null),
    [],
  );
  const arcos = useMemo(
    () =>
      PLANETA.arcos
        .map((a) => ({ path: Skia.Path.MakeFromSVGString(a.d), sw: a.sw, o: a.o }))
        .filter(
          (a): a is { path: NonNullable<typeof a.path>; sw: number; o: number } => a.path != null,
        ),
    [],
  );
  const matriz = useDerivedValue(() => {
    const m = Skia.Matrix();
    const dx = reducir.value > 0.5 ? 0 : 3.25 * Math.sin(2 * Math.PI * phi.value);
    const dy = reducir.value > 0.5 ? 0 : 1.6 * Math.sin(2 * Math.PI * phi.value + 1);
    const s = r / 150;
    m.translate(cx + dx, cy + dy);
    m.scale(s, s);
    m.translate(-404, -250);
    return m;
  });
  const alfa = (a: number) => {
    const h = Math.round(a * 255)
      .toString(16)
      .padStart(2, '0');
    return `${tema.terminador}${h}`;
  };

  return (
    <Group matrix={matriz}>
      <Circle
        cx={404}
        cy={250}
        r={172}
        style="stroke"
        strokeWidth={30}
        color={tema.aro}
        opacity={0.05}
      />
      <Circle
        cx={404}
        cy={250}
        r={156}
        style="stroke"
        strokeWidth={8}
        color={tema.aro}
        opacity={0.1}
      />
      <Circle cx={404} cy={250} r={150}>
        <RadialGradient
          c={vec(269, 205)}
          r={190}
          colors={tema.planeta}
          positions={[0, 0.35, 0.75, 1]}
        />
      </Circle>
      <Group clip={clip}>
        {nubes.map((n, i) => (
          <Path key={i} path={n.path} color={tema.nube} opacity={0.13 * n.o} />
        ))}
        {([25, 50, 75, 100, 125] as const).map((rx) => (
          <Oval
            key={rx}
            x={404 - rx}
            y={100}
            width={rx * 2}
            height={300}
            style="stroke"
            strokeWidth={0.5}
            color={tema.meridiano}
            opacity={0.18}
          />
        ))}
        <Circle cx={404} cy={250} r={150}>
          <LinearGradient
            start={vec(269, 205)}
            end={vec(539, 295)}
            colors={[alfa(0), alfa(0), alfa(0.9), alfa(0.9)]}
            positions={[0, 0.35, 0.72, 1]}
          />
        </Circle>
      </Group>
      {arcos.map((a, i) => (
        <Path
          key={i}
          path={a.path}
          style="stroke"
          strokeWidth={a.sw}
          color={a.sw > 1.5 ? tema.limbo : tema.meridiano}
          opacity={a.o}
        />
      ))}
    </Group>
  );
}

function Luna({
  phi,
  reducir,
  cx,
  cy,
  r,
}: {
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  cx: number;
  cy: number;
  r: number;
}) {
  const tema = useTema();
  const matriz = useDerivedValue(() => {
    const m = Skia.Matrix();
    const dx = reducir.value > 0.5 ? 0 : 3.25 * Math.sin(2 * Math.PI * phi.value);
    const dy = reducir.value > 0.5 ? 0 : 1.6 * Math.sin(2 * Math.PI * phi.value + 1);
    m.translate(cx + dx, cy + dy);
    m.scale(r / 10, r / 10);
    return m;
  });
  return (
    <Group matrix={matriz}>
      <Circle cx={0} cy={0} r={10}>
        <RadialGradient c={vec(-2, -2)} r={14} colors={tema.luna} positions={[0, 0.6, 1]} />
      </Circle>
      <Circle cx={-3} cy={2} r={1.8} color="#000000" opacity={0.18} />
      <Circle cx={2.5} cy={-3.5} r={1.2} color="#000000" opacity={0.15} />
      <Circle cx={4.5} cy={1} r={10} color={tema.terminador} opacity={0.55} />
    </Group>
  );
}

function Colonia({
  phi,
  reducir,
  x,
  y,
  rot,
  escala,
  opacidad,
}: {
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  x: number;
  y: number;
  rot: number;
  escala: number;
  opacidad: number;
}) {
  const matriz = useDerivedValue(() => {
    const m = Skia.Matrix();
    const dx = reducir.value > 0.5 ? 0 : 3.25 * Math.sin(2 * Math.PI * phi.value);
    const dy = reducir.value > 0.5 ? 0 : 1.6 * Math.sin(2 * Math.PI * phi.value + 1);
    m.translate(x + dx, y + dy);
    m.rotate((rot * Math.PI) / 180);
    m.scale(escala, escala);
    return m;
  });
  return (
    <Group matrix={matriz} opacity={opacidad}>
      <Rect
        x={-40}
        y={-6}
        width={80}
        height={12}
        color="#0B1428"
        style="stroke"
        strokeWidth={0.6}
      />
      <Rect x={-40} y={-6} width={80} height={12} color="#0B1428" />
      <Oval x={-42.5} y={-6} width={5} height={12} color="#0B1428" />
      <Oval x={37.5} y={-6} width={5} height={12} color="#1A2A48" />
      <Path
        path="M-36 -2H36M-36 2H36"
        style="stroke"
        strokeWidth={0.5}
        color="#36D6FF"
        opacity={0.6}
      />
      <Path
        path="M-30 -6L-34 -18H-10L-14 -6M-30 6L-34 18H-10L-14 6"
        style="stroke"
        strokeWidth={0.5}
        color="#6F86A8"
      />
      <Path path="M40 0H54" style="stroke" strokeWidth={0.5} color="#6F86A8" />
      <Circle cx={54} cy={0} r={1.4} color="#FF7A2B" />
    </Group>
  );
}

function PolvoCapa({ phi, c1, c2 }: { phi: SharedValue<number>; c1: string; c2: string }) {
  return (
    <Group>
      {POLVO.map((p, i) => (
        <Mota key={i} p={p} phi={phi} color={p.c2 ? c2 : c1} />
      ))}
    </Group>
  );
}

function Mota({ p, phi, color }: { p: Polvo; phi: SharedValue<number>; color: string }) {
  const cx = useDerivedValue(() => {
    const vida = (p.vida0 + phi.value) % 1;
    return p.x + 5.4 * Math.sin(2 * Math.PI * vida + p.fase);
  });
  const cy = useDerivedValue(() => {
    const vida = (p.vida0 + phi.value) % 1;
    let y = p.y - p.sube * vida;
    if (y < -4) y += 848;
    return y;
  });
  const opacity = useDerivedValue(() => 0.55 * Math.sin(Math.PI * ((p.vida0 + phi.value) % 1)));
  return <Circle cx={cx} cy={cy} r={p.r} color={color} opacity={opacity} />;
}

function Cinta({ color }: { color: string }) {
  const d = useMemo(() => {
    let s = '';
    for (let i = 0; i < 74; i++) {
      const y = 134.4 + i * 8;
      s += `M388 ${y}h-${i % 5 === 0 ? 7 : 3}`;
    }
    return s;
  }, []);
  return <Path path={d} style="stroke" strokeWidth={0.8} color={color} opacity={0.7} />;
}

const LEDS = [
  ...Array.from({ length: 9 }, (_, i) => ({
    x: 382.4,
    y: 162.5 + 24.9 * i,
    k: [1, 2, 3, 5][i % 4],
    fase: FASES_LED[i],
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    x: 5.4,
    y: 704 + 16.3 * i,
    k: [2, 3][i % 2],
    fase: FASES_LED[9 + i],
  })),
];

function Leds({
  phi,
  reducir,
  color,
}: {
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  color: string;
}) {
  const visibles = useDerivedValue(() => (reducir.value > 0.5 ? 0 : 1));
  return (
    <Group opacity={visibles}>
      {LEDS.map((led, i) => (
        <Led key={i} x={led.x} y={led.y} k={led.k} fase={led.fase} phi={phi} color={color} />
      ))}
    </Group>
  );
}

function Led({
  x,
  y,
  k,
  fase,
  phi,
  color,
}: {
  x: number;
  y: number;
  k: number;
  fase: number;
  phi: SharedValue<number>;
  color: string;
}) {
  const opacity = useDerivedValue(() =>
    Math.sin(2 * Math.PI * (k * phi.value + fase)) > 0.35 ? 0.8 : 0,
  );
  return (
    <Group opacity={opacity}>
      <Circle cx={x + 1.1} cy={y + 1.1} r={2} color={color} opacity={0.45} />
      <Rect x={x} y={y} width={2.2} height={2.2} color={color} />
    </Group>
  );
}
