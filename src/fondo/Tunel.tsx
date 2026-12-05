import { Group, Path, RadialGradient, Skia, usePathValue, vec } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';

import { mezclar } from '../tema/color';
import { useTema } from '../tema/tienda';
import { smoothstep } from './fase';
import type { ConfigFondo } from './pantallas';

type TunelCfg = NonNullable<ConfigFondo['tunel']>;

const INDICES = [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function alfaDe(s: number): number {
  'worklet';
  return smoothstep((s + 1) / 1.3) * (1 - smoothstep((s - 8.3) / 1.7));
}

function Anillo({
  indice,
  phi,
  reducir,
  cfg,
  color,
  luz,
}: {
  indice: number;
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  cfg: TunelCfg;
  color: string;
  luz: string;
}) {
  const tema = useTema();
  const corona = usePathValue((b) => {
    'worklet';
    const s = indice + (reducir.value > 0.5 ? 0 : phi.value);
    const R = cfg.r0 * Math.pow(1.25, s);
    const rot = 0.11 * s;
    const n = 72;
    const medio = Math.PI / 36;
    for (let k = 0; k < n; k++) {
      const a = rot + (k * 2 * Math.PI) / n;
      const radio = R * (k % 2 === 0 ? 1 : 0.9);
      const x = Math.cos(a) * radio;
      const y = Math.sin(a) * radio;
      if (k === 0) b.moveTo(x, y);
      else b.lineTo(x, y);
    }
    b.close();
    for (let k = 0; k < n; k++) {
      const a = rot + medio + (k * 2 * Math.PI) / n;
      const radio = R * (k % 2 === 0 ? 0.8 : 0.735);
      const x = Math.cos(a) * radio;
      const y = Math.sin(a) * radio;
      if (k === 0) b.moveTo(x, y);
      else b.lineTo(x, y);
    }
    b.close();
  });

  const luces = usePathValue((b) => {
    'worklet';
    if (reducir.value > 0.5) return;
    const fase = phi.value;
    const s = indice + fase;
    const R = cfg.r0 * Math.pow(1.25, s) * 0.767;
    const rot = 0.11 * s;
    for (let h = 0; h < 3; h++) {
      const centro = 2 * Math.PI * (fase + h / 3) + 2 * Math.PI * 0.37 * s + rot;
      const a0 = centro - 0.28;
      for (let i = 0; i <= 6; i++) {
        const a = a0 + (0.56 * i) / 6;
        const x = Math.cos(a) * R;
        const y = Math.sin(a) * R;
        if (i === 0) b.moveTo(x, y);
        else b.lineTo(x, y);
      }
    }
  });

  const opacidad = useDerivedValue(() => {
    const s = indice + (reducir.value > 0.5 ? 0 : phi.value);
    return alfaDe(s) * cfg.opacidad;
  });
  const trazo = useDerivedValue(() => {
    const fase = phi.value;
    const quieto = reducir.value > 0.5;
    const s = indice + (quieto ? 0 : fase);
    const distancia = (s - (-2.5 + 14 * fase)) / 0.75;
    const pulso = quieto ? 0 : Math.exp(-(distancia * distancia));
    return 0.5 * cfg.opacidad * (0.55 + 0.45 * pulso) * alfaDe(s);
  });
  const opLuces = useDerivedValue(() => {
    if (reducir.value > 0.5) return 0;
    return Math.min(1, 3.2 * cfg.opacidad) * 0.8 * alfaDe(indice + phi.value);
  });

  return (
    <Group>
      <Path path={corona} style="fill" fillType="evenOdd" opacity={opacidad}>
        <RadialGradient c={vec(0, 0)} r={cfg.r0 * 6} colors={tema.tunel} positions={[0, 0.5, 1]} />
      </Path>
      <Path path={corona} style="stroke" strokeWidth={1} color={color} opacity={trazo} />
      <Path path={luces} style="stroke" strokeWidth={2.5} color={luz} opacity={opLuces} />
    </Group>
  );
}

export function Tunel({
  cfg,
  phi,
  reducir,
  color,
}: {
  cfg: TunelCfg;
  phi: SharedValue<number>;
  reducir: SharedValue<number>;
  color: string;
}) {
  const luz = mezclar(color, '#FFFFFF', 0.55);
  const clip = Skia.XYWHRect(cfg.clip.x, cfg.clip.y, cfg.clip.w, cfg.clip.h);
  const matriz = useDerivedValue(() => {
    const m = Skia.Matrix();
    m.translate(cfg.cx, cfg.cy);
    return m;
  });
  return (
    <Group clip={clip}>
      <Group matrix={matriz}>
        {INDICES.map((indice) => (
          <Anillo
            key={indice}
            indice={indice}
            phi={phi}
            reducir={reducir}
            cfg={cfg}
            color={color}
            luz={luz}
          />
        ))}
      </Group>
    </Group>
  );
}
