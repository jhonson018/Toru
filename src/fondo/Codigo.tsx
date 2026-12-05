import { Group, Skia, Text, useFont, type SkFont } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';

import { FUENTE_MONO_TTF } from '../tema/fuentes';
import type { RolCodigo, Tema } from '../tema/temas';
import { FLUJO, type LineaCodigo } from './datosFondo';
import { CLIP_CODIGO, fadeCodigo, yCodigo } from './fase';

function Linea({
  indice,
  linea,
  color,
  phi,
  reducir,
  fuente,
  avance,
}: {
  indice: number;
  linea: LineaCodigo;
  color: string;
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  fuente: SkFont;
  avance: number;
}) {
  const y = useDerivedValue(() => yCodigo(indice, reducir.value > 0.5 ? 0 : phi.value));
  const opacity = useDerivedValue(() => fadeCodigo(y.value));
  return (
    <Group opacity={opacity}>
      {linea.t.split('').map((ch, i) => (
        <Text key={i} text={ch} x={7 + i * avance} y={y} font={fuente} color={color} />
      ))}
    </Group>
  );
}

export function ColumnaCodigo({
  id,
  tema,
  phi,
  reducir,
}: {
  id: string;
  tema: Tema;
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
}) {
  const fuente = useFont(FUENTE_MONO_TTF, 5.8);
  if (!fuente) return null;
  const avance = fuente.getTextWidth('0') + 0.4;
  const lineas = FLUJO[id] ?? [];
  const colores: Record<RolCodigo, string> = tema.codigo;
  const clip = Skia.XYWHRect(CLIP_CODIGO.x, CLIP_CODIGO.y, CLIP_CODIGO.w, CLIP_CODIGO.h);
  return (
    <Group clip={clip}>
      {lineas.map((linea, indice) => (
        <Linea
          key={`${id}-${indice}`}
          indice={indice}
          linea={linea}
          color={colores[linea.rol]}
          phi={phi}
          reducir={reducir}
          fuente={fuente}
          avance={avance}
        />
      ))}
    </Group>
  );
}
