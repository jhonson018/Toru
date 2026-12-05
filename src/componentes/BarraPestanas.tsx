import { useId, useState } from 'react';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, {
  Circle,
  Defs,
  FeGaussianBlur,
  FeMerge,
  FeMergeNode,
  Filter,
  G,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

import { retroalimentar } from '../feedback/retroalimentacion';
import { FUENTE } from '../tema/fuentes';
import { LIENZO } from '../tema/temas';
import { useTema } from '../tema/tienda';
import { estaMuerto, type EstadoPieza } from './forma';
import { useHundir } from './usoHundir';

export type IdPestana = 'inicio' | 'misiones' | 'hangar' | 'perfil';

const FORMA_MUESCAS = 'M0 756 L20 744 H146 L162 756 H228 L244 744 H370 L390 756 V844 H0 Z';
const FILO_MUESCAS = 'M20 744 H146 L162 756 H228 L244 744 H370';
const FORMA_PILDORA =
  'M47 754H343Q372 754 372 783V783Q372 812 343 812H47Q18 812 18 783V783Q18 754 47 754Z';

const CASA = 'M33 777L44 767L55 777M36 775V788H52V775M41 788V781H47V788';
const MIRA = 'M114 765V771M114 785V791M101 778H107M121 778H127';
const HANGAR = 'M264 788V775L276 767L288 775V788M269 788V779H283V788M269 783H283';
const PERFIL_A = 'M337 768H355L357 776L352 781H340L335 776Z';
const PERFIL_B = 'M334 790Q346 781 358 790';
const PERFIL_C = 'M340 773H352';

type Item = {
  id: IdPestana;
  etiqueta: string;
  x: number;
  /** Centro del icono en la barra con muescas, para recentrar en la píldora. */
  origen: number;
};

const ITEMS: Item[] = [
  { id: 'inicio', etiqueta: 'INICIO', x: 44.5, origen: 44.5 },
  { id: 'misiones', etiqueta: 'MISIONES', x: 114.5, origen: 114.5 },
  { id: 'hangar', etiqueta: 'HANGAR', x: 276.5, origen: 276.5 },
  { id: 'perfil', etiqueta: 'PERFIL', x: 346.5, origen: 346.5 },
];

const PILDORA_X: Record<IdPestana, number> = {
  inicio: 58.5,
  misiones: 128.5,
  hangar: 262.5,
  perfil: 332.5,
};

type Props = {
  activa: IdPestana | null;
  variante?: 'muescas' | 'pildora';
  estado?: EstadoPieza;
  alElegir: (id: IdPestana) => void;
  alNuevaMision?: () => void;
};

export function BarraPestanas({
  activa,
  variante = 'muescas',
  estado = 'activo',
  alElegir,
  alNuevaMision,
}: Props) {
  const tema = useTema();
  const id = useId().replace(/:/g, '');
  const muerto = estaMuerto(estado);
  const [tocada, setTocada] = useState<IdPestana | 'nueva' | null>(null);
  const forzarHundido = estado === 'pulsado';
  const pildora = variante === 'pildora';
  const estilo = useHundir(forzarHundido);
  const y0 = 728;
  const alto = LIENZO.alto - y0;

  function colorDe(item: IdPestana) {
    if (muerto) return tema.tenue;
    return item === activa ? tema.cian : tema.tenue;
  }

  function pulsar(clave: IdPestana | 'nueva', accion: () => void) {
    if (muerto) return;
    void retroalimentar(clave === 'nueva' ? 'toque' : 'cambio');
    accion();
  }

  return (
    <Animated.View
      testID="BarraNavegacion"
      style={[
        {
          position: 'absolute',
          left: 0,
          bottom: 0,
          width: LIENZO.ancho,
          height: alto,
          opacity: muerto ? 0.7 : 1,
        },
        estilo,
      ]}
    >
      <Svg width={LIENZO.ancho} height={alto} viewBox={`0 ${y0} ${LIENZO.ancho} ${alto}`}>
        <Defs>
          <LinearGradient id={`${id}-vidrio`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={tema.glass[0]} stopOpacity={tema.glassOpacidad[0]} />
            <Stop offset="0.35" stopColor={tema.glass[1]} stopOpacity={tema.glassOpacidad[1]} />
            <Stop offset="1" stopColor={tema.glass[2]} stopOpacity={tema.glassOpacidad[2]} />
          </LinearGradient>
          <LinearGradient id={`${id}-acento`} x1="0" y1="1" x2="1" y2="0">
            <Stop offset="0" stopColor={tema.acento[0]} />
            <Stop offset="0.6" stopColor={tema.acento[1]} />
            <Stop offset="1" stopColor={tema.acento[2]} />
          </LinearGradient>
          <Filter id={`${id}-brillo`} x="-50%" y="-50%" width="200%" height="200%">
            <FeGaussianBlur stdDeviation="1.2" result="b" />
            <FeMerge>
              <FeMergeNode in="b" />
              <FeMergeNode in="SourceGraphic" />
            </FeMerge>
          </Filter>
        </Defs>
        {pildora ? (
          <Path
            d={FORMA_PILDORA}
            fill={`url(#${id}-vidrio)`}
            stroke={muerto ? tema.tenue : tema.linea2}
            strokeWidth={1}
          />
        ) : (
          <>
            <Path d={FORMA_MUESCAS} fill={tema.navFondo} fillOpacity={0.88} />
            <Path
              d={FORMA_MUESCAS}
              fill={`url(#${id}-vidrio)`}
              stroke={muerto ? tema.tenue : tema.linea}
            />
            <Path
              d={FILO_MUESCAS}
              fill="none"
              stroke={muerto ? tema.tenue : tema.cian}
              strokeWidth={0.8}
              opacity={0.55}
            />
          </>
        )}
        <Rect
          x={128}
          y={831}
          width={134}
          height={5}
          rx={2.5}
          fill={tema.texto}
          opacity={muerto ? 0.4 : 0.85}
        />
      </Svg>

      {ITEMS.map((item) => {
        const cx = pildora ? PILDORA_X[item.id] : item.x;
        const dx = cx - item.origen;
        const activo = item.id === activa && !muerto;
        const hundir = !muerto && (forzarHundido || tocada === item.id);
        return (
          <TeclaNav
            key={item.id}
            cx={cx}
            y0={y0}
            hundir={hundir}
            muerto={muerto}
            etiqueta={item.etiqueta}
            color={colorDe(item.id)}
            activo={activo}
            pildora={pildora && activo}
            tamano={pildora ? 8 : 9}
            baseline={pildora ? 801 : 808}
            onIn={() => setTocada(item.id)}
            onOut={() => setTocada(null)}
            onPress={() => pulsar(item.id, () => alElegir(item.id))}
          >
            <G
              transform={`translate(${dx} 0)`}
              stroke={colorDe(item.id)}
              strokeWidth={1.6}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {item.id === 'inicio' ? <Path d={CASA} /> : null}
              {item.id === 'misiones' ? (
                <>
                  <Circle cx={114} cy={778} r={9} />
                  <Circle cx={114} cy={778} r={3.5} />
                  <Path d={MIRA} />
                </>
              ) : null}
              {item.id === 'hangar' ? <Path d={HANGAR} /> : null}
              {item.id === 'perfil' ? (
                <>
                  <Path d={PERFIL_A} />
                  <Path d={PERFIL_B} />
                  <Path d={PERFIL_C} />
                </>
              ) : null}
            </G>
            {activo && !pildora ? (
              <Rect x={cx - 14} y={746} width={28} height={2} fill={tema.cian} />
            ) : null}
          </TeclaNav>
        );
      })}

      <TeclaNav
        cx={195}
        y0={y0}
        ancho={70}
        hundir={!muerto && (forzarHundido || tocada === 'nueva')}
        muerto={muerto}
        etiqueta="NUEVA MISIÓN"
        color={muerto ? tema.tenue : tema.naranja}
        activo={false}
        pildora={false}
        tamano={pildora ? 8 : 9}
        baseline={pildora ? 801 : 808}
        onIn={() => setTocada('nueva')}
        onOut={() => setTocada(null)}
        onPress={() => pulsar('nueva', () => alNuevaMision?.())}
      >
        {pildora ? (
          <>
            <Circle cx={195} cy={783} r={25} fill="url(#acento)" />
            <Path d="M195 774V792M186 783H204" stroke={tema.marino} strokeWidth={2.6} />
          </>
        ) : (
          <>
            <Polygon
              points="195,728 225,758 195,788 165,758"
              fill={tema.navFondo}
              stroke={muerto ? tema.tenue : tema.naranja}
              strokeWidth={1}
            />
            <Polygon
              points="195,735 218,758 195,781 172,758"
              fill="url(#acento)"
              filter={muerto || forzarHundido || tocada === 'nueva' ? undefined : 'url(#brillo)'}
            />
            <Path d="M195 750V766M187 758H203" stroke={tema.marino} strokeWidth={2.6} />
          </>
        )}
      </TeclaNav>
    </Animated.View>
  );
}

function TeclaNav({
  cx,
  y0,
  ancho = 78,
  hundir,
  muerto,
  etiqueta,
  color,
  tamano,
  baseline,
  pildora,
  onIn,
  onOut,
  onPress,
  children,
}: {
  cx: number;
  y0: number;
  ancho?: number;
  hundir: boolean;
  muerto: boolean;
  etiqueta: string;
  color: string;
  activo: boolean;
  pildora: boolean;
  tamano: number;
  baseline: number;
  onIn: () => void;
  onOut: () => void;
  onPress: () => void;
  children: React.ReactNode;
}) {
  const tema = useTema();
  const estilo = useHundir(hundir);
  const left = cx - ancho / 2;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      accessibilityState={{ disabled: muerto }}
      disabled={muerto}
      onPressIn={onIn}
      onPressOut={onOut}
      onPress={onPress}
      style={{ position: 'absolute', left, top: 0, width: ancho, height: LIENZO.alto - y0 }}
    >
      <Animated.View style={[{ flex: 1 }, estilo]}>
        <Svg
          width={ancho}
          height={LIENZO.alto - y0}
          viewBox={`${left} ${y0} ${ancho} ${LIENZO.alto - y0}`}
        >
          <Defs>
            <LinearGradient id="acento" x1="0" y1="1" x2="1" y2="0">
              <Stop offset="0" stopColor={tema.acento[0]} />
              <Stop offset="0.6" stopColor={tema.acento[1]} />
              <Stop offset="1" stopColor={tema.acento[2]} />
            </LinearGradient>
            <Filter id="brillo" x="-50%" y="-50%" width="200%" height="200%">
              <FeGaussianBlur stdDeviation="1.2" result="b" />
              <FeMerge>
                <FeMergeNode in="b" />
                <FeMergeNode in="SourceGraphic" />
              </FeMerge>
            </Filter>
          </Defs>
          {pildora ? (
            <Path
              d={`M${cx - 7.5} 760H${cx + 6.5}Q${cx + 30} 760 ${cx + 30} 783V783Q${cx + 30} 806 ${cx + 6.5} 806H${cx - 7.5}Q${cx - 30} 806 ${cx - 30} 783V783Q${cx - 30} 760 ${cx - 7.5} 760Z`}
              fill={color}
              fillOpacity={0.12}
            />
          ) : null}
          {children}
          <SvgText
            x={cx}
            y={baseline}
            fill={color}
            fontFamily={FUENTE.rajdhani700}
            fontSize={tamano}
            letterSpacing={1}
            textAnchor="middle"
          >
            {etiqueta}
          </SvgText>
        </Svg>
      </Animated.View>
    </Pressable>
  );
}
