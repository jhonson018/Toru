import { useEffect, useState } from 'react';
import { View } from 'react-native';

/**
 * Transición de 8 fotogramas a 30 fps (≈ 267 ms).
 *
 * Con «Reducir efectos» no se monta: el corte es directo,
 * que es el sustituto que la spec deja sin definir.
 */

type Props = { activo: boolean; ruta: string };

export function Glitch({ activo, ruta }: Props) {
  const [frame, setFrame] = useState(-1);

  useEffect(() => {
    if (!activo) return;
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      if (n >= 8) {
        clearInterval(id);
        setFrame(-1);
        return;
      }
      setFrame(n);
    }, 1000 / 30);
    return () => clearInterval(id);
  }, [ruta, activo]);

  if (!activo || frame < 0) return null;

  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 20 }}
    >
      {Array.from({ length: 8 }, (_, i) => {
        const desplaza = ((frame * 17 + i * 13) % 40) - 20;
        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              left: desplaza,
              right: -desplaza,
              top: i * 80,
              height: 8,
              backgroundColor: i % 2 === 0 ? 'rgba(255,51,71,0.25)' : 'rgba(127,216,255,0.2)',
            }}
          />
        );
      })}
      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: (frame / 8) * 844,
          height: 2,
          backgroundColor: '#7FD8FF',
        }}
      />
    </View>
  );
}
