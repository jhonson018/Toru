import { View } from 'react-native';

import { Texto } from '@/components/Texto';
import { useTema } from '@/theme/TemaProvider';

const CABECERA = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

/**
 * Noviembre de 2026. El día 1 cae en domingo, y la semana empieza en lunes,
 * así que la primera fila lleva seis huecos antes del 1.
 * Los días pintados vienen de `dias` (el mock). No se calculan al vuelo.
 */
export function CalendarioRacha({ dias, hoy = 23 }: { dias: number[]; hoy?: number }) {
  const tema = useTema();
  const celdas: ({ dia: number } | null)[] = [
    ...Array(6).fill(null),
    ...Array.from({ length: 30 }, (_, i) => ({ dia: i + 1 })),
  ];

  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row' }}>
        {CABECERA.map((letra) => (
          <Texto
            key={letra}
            variante="etiqueta"
            centrado
            color={tema.colores.textoTenue}
            style={{ flex: 1 }}
          >
            {letra}
          </Texto>
        ))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {celdas.map((celda, indice) => {
          const activo = celda ? dias.includes(celda.dia) : false;
          const esHoy = celda?.dia === hoy;
          return (
            <View key={indice} style={{ width: `${100 / 7}%`, padding: 2 }}>
              <View
                style={{
                  aspectRatio: 1,
                  borderRadius: 4,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: !celda
                    ? 'transparent'
                    : esHoy
                      ? tema.colores.c1
                      : activo
                        ? tema.colores.c2
                        : 'rgba(255,255,255,0.06)',
                }}
              >
                {celda ? (
                  <Texto
                    variante="etiqueta"
                    color={esHoy ? '#071018' : tema.colores.texto}
                    style={{ textTransform: 'none' }}
                  >
                    {celda.dia}
                  </Texto>
                ) : null}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
