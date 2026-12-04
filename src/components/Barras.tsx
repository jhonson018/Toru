import { View } from 'react-native';

import { useTema } from '@/theme/TemaProvider';

/** Barra continua. `valor` y `maximo` son números; el ancho se calcula aquí. */
export function BarraXp({
  valor,
  maximo,
  color,
}: {
  valor: number;
  maximo: number;
  color?: string;
}) {
  const tema = useTema();
  const porcentaje = maximo <= 0 ? 0 : Math.max(0, Math.min(1, valor / maximo));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: maximo, now: valor }}
      style={{
        height: 8,
        borderRadius: 99,
        backgroundColor: 'rgba(255,255,255,0.08)',
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: `${porcentaje * 100}%`,
          height: '100%',
          backgroundColor: color ?? tema.colores.aviso,
        }}
      />
    </View>
  );
}

/** Diez bloques, como la energía de la misión en las láminas. */
export function BarraSegmentos({
  valor,
  total = 10,
  color,
}: {
  valor: number;
  total?: number;
  color?: string;
}) {
  const tema = useTema();
  const llenos = Math.round(Math.max(0, Math.min(1, valor)) * total);
  return (
    <View style={{ flexDirection: 'row', gap: 3 }}>
      {Array.from({ length: total }, (_, indice) => (
        <View
          key={indice}
          style={{
            flex: 1,
            height: 8,
            borderRadius: 2,
            backgroundColor:
              indice < llenos ? (color ?? tema.colores.aviso) : 'rgba(255,255,255,0.1)',
          }}
        />
      ))}
    </View>
  );
}
