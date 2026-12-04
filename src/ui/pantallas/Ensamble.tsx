import { useEffect, useState } from 'react';
import { Image } from 'expo-image';
import { View } from 'react-native';

import { tocar } from '@/feedback/retro';
import { useTema } from '@/theme/TemaProvider';
import { Linea } from '@/ui/Linea';
import { ENSAMBLE_C, ENSAMBLE_P } from '@/ui/mecha';
import pasos from '../../../assets/mecha/ensamble/pasos.json';

/**
 * Ensamble de 21 piezas, 30 fps, 237 fotogramas (7,9 s).
 *
 * 18 fotogramas revelan el armazón. Cada pieza vuela 8 fotogramas
 * y encaja en el noveno, con un overshoot de 1,06 hasta t = 0,72.
 * Los últimos 30 fotogramas cierran con el rótulo LOCK 21/21.
 *
 * Las fotos son los stills C (acumulado) y P (pieza suelta).
 * No se inventan fotogramas intermedios: se mueven estas imágenes.
 */

const PASOS = pasos as string[];

function easeBack(t: number): number {
  if (t < 0.72) return 1.06 * (1 - (1 - t / 0.72) ** 2);
  const u = (t - 0.72) / 0.28;
  const s = u * u * (3 - 2 * u);
  return 1.06 + (1 - 1.06) * s;
}

export function Ensamble({ onFin }: { onFin: () => void }) {
  const c = useTema().cromo;
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    tocar('ensamble');
    const id = setInterval(() => {
      setFrame((valor) => {
        if (valor >= 236) {
          clearInterval(id);
          return 236;
        }
        if (valor > 17 && (valor - 18) % 9 === 8) tocar('lock');
        return valor + 1;
      });
    }, 1000 / 30);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (frame === 236) {
      const cierre = setTimeout(onFin, 700);
      return () => clearTimeout(cierre);
    }
    return undefined;
  }, [frame, onFin]);

  const pieza = frame < 18 ? -1 : Math.min(20, Math.floor((frame - 18) / 9));
  const local = frame < 18 ? frame / 18 : pieza < 0 ? 0 : ((frame - 18) % 9) / 8;
  const vuelo = pieza >= 0 && local < 1;
  const escala = vuelo ? easeBack(Math.min(1, local)) : 1;
  const giro = vuelo ? (pieza % 2 === 0 ? -26 : 26) * (1 - Math.min(1, local)) : 0;
  const lejos = vuelo ? 162 * (1 - escala / 1.06) : 0;
  const acumulado = Math.max(0, pieza);
  const angulo = (pieza + 1) * 0.7;

  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', left: 40, top: 150, width: 310, height: 380 }}
    >
      <Image
        source={ENSAMBLE_C[Math.min(21, acumulado)]}
        style={{ width: 310, height: 380 }}
        contentFit="contain"
      />
      {vuelo && pieza >= 0 ? (
        <Image
          source={ENSAMBLE_P[pieza]}
          style={{
            position: 'absolute',
            left: 80 + Math.cos(angulo) * lejos,
            top: 40 + Math.sin(angulo) * lejos,
            width: 140,
            height: 180,
            transform: [{ scale: escala }, { rotate: `${giro}deg` }],
          }}
          contentFit="contain"
        />
      ) : null}
      <Linea x={80} y={40} familia="M" tam={8} ls={1} color={c.cian}>
        {`ENSAMBLE // YJ-07 HALCÓN`}
      </Linea>
      <Linea x={80} y={54} familia="M" tam={7} color={frame > 210 ? c.verde : c.texto}>
        {frame > 210
          ? 'UNIDAD COMPLETA · LOCK'
          : pieza < 0
            ? 'ARMAZÓN INTERNO · LISTO'
            : `ACOPLANDO: ${PASOS[pieza] ?? ''}`}
      </Linea>
      <Linea x={80} y={68} familia="M" tam={7} color={c.apagado}>
        {`PIEZAS ${String(Math.max(0, pieza + (vuelo ? 0 : 1))).padStart(2, '0')}/21`}
      </Linea>
      {frame > 210 ? (
        <Linea x={155} y={300} familia="T700" tam={12} color={c.verde} align="middle" ancho={200}>
          LOCK 21/21 PIEZAS
        </Linea>
      ) : null}
    </View>
  );
}
