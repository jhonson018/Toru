import Svg, { Path } from 'react-native-svg';

type Nombre = 'inicio' | 'misiones' | 'mas' | 'hangar' | 'perfil';

/** Iconos propios, de trazo. No vienen de un pack con licencias raras. */
export function Icono({
  nombre,
  color,
  tamano = 22,
}: {
  nombre: Nombre;
  color: string;
  tamano?: number;
}) {
  const comun = { width: tamano, height: tamano, viewBox: '0 0 24 24', fill: 'none' as const };
  if (nombre === 'inicio') {
    return (
      <Svg {...comun}>
        <Path d="M4 11.5 L12 4 L20 11.5 V20 H15 V14 H9 V20 H4 Z" stroke={color} strokeWidth={1.6} />
      </Svg>
    );
  }
  if (nombre === 'misiones') {
    return (
      <Svg {...comun}>
        <Path
          d="M12 3 L12 8 M12 16 L12 21 M3 12 L8 12 M16 12 L21 12"
          stroke={color}
          strokeWidth={1.6}
        />
        <Path d="M12 8 A4 4 0 1 1 11.9 8" stroke={color} strokeWidth={1.6} />
      </Svg>
    );
  }
  if (nombre === 'mas') {
    return (
      <Svg {...comun}>
        <Path d="M12 5 V19 M5 12 H19" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      </Svg>
    );
  }
  if (nombre === 'hangar') {
    return (
      <Svg {...comun}>
        <Path
          d="M3 20 V10 L12 4 L21 10 V20 H3 Z M9 20 V14 H15 V20"
          stroke={color}
          strokeWidth={1.6}
        />
      </Svg>
    );
  }
  return (
    <Svg {...comun}>
      <Path d="M8 10 a4 4 0 1 1 8 0 v1 h2 v9 H6 v-9 h2 z" stroke={color} strokeWidth={1.6} />
    </Svg>
  );
}
