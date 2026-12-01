import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';

import type { FormaPieza, Ranura } from '@/data/tipos';
import type { PiezaHangar } from '@/hangar/tipos';

/**
 * Mecha de práctica, hecho con cajas.
 *
 * No es un modelo de una serie: la cabeza es un bloque con una visera
 * horizontal, los hombros son placas y la espalda lleva dos botes.
 * Así se lee en el código y no hay un archivo 3D que cuidar.
 *
 * `useFrame` corre en cada fotograma, fuera del render de React.
 * Por eso el giro vive en un ref y no en useState: si guardáramos el
 * ángulo en el estado, React redibujaría la pantalla 60 veces por segundo.
 */

type Props = {
  parts: PiezaHangar[];
  themeColor: string;
  complexion: 'ligero' | 'medio' | 'pesado';
  reducirEfectos: boolean;
  /** El lienzo web gira con OrbitControls. El nativo gira aquí. */
  girar: boolean;
  giroManual: number;
  onPartPress?: (partId: string) => void;
  onReady?: () => void;
};

function pieza(parts: PiezaHangar[], ranura: Ranura): PiezaHangar | undefined {
  return parts.find((item) => item.ranura === ranura);
}

function Caja({
  posicion,
  tamano,
  color,
  alPulsar,
  metal = 0.45,
}: {
  posicion: [number, number, number];
  tamano: [number, number, number];
  color: string;
  alPulsar?: () => void;
  metal?: number;
}) {
  return (
    <mesh
      position={posicion}
      onClick={(evento) => {
        evento.stopPropagation();
        alPulsar?.();
      }}
    >
      <boxGeometry args={tamano} />
      <meshStandardMaterial color={color} metalness={metal} roughness={0.42} />
    </mesh>
  );
}

function Arma({ forma, color }: { forma: FormaPieza; color: string }) {
  if (forma === 'bullpup') {
    return <Caja posicion={[0.15, 0.05, 0.15]} tamano={[0.42, 0.12, 0.1]} color={color} />;
  }
  if (forma === 'carabina') {
    return (
      <group>
        <Caja posicion={[0.2, 0.02, 0.05]} tamano={[0.55, 0.1, 0.1]} color={color} />
        <Caja posicion={[0.05, -0.12, 0.12]} tamano={[0.28, 0.32, 0.06]} color={color} />
      </group>
    );
  }
  if (forma === 'precision') {
    return <Caja posicion={[0.28, 0.08, 0]} tamano={[0.7, 0.08, 0.08]} color={color} />;
  }
  if (forma === 'doble') {
    return (
      <group>
        <Caja posicion={[0.18, 0.08, 0.06]} tamano={[0.48, 0.08, 0.08]} color={color} />
        <Caja posicion={[0.18, 0.08, -0.06]} tamano={[0.48, 0.08, 0.08]} color={color} />
      </group>
    );
  }
  if (forma === 'lente') {
    return <Caja posicion={[0.2, 0.06, 0]} tamano={[0.36, 0.14, 0.14]} color={color} />;
  }
  if (forma === 'haz') {
    return <Caja posicion={[0.22, 0.04, 0]} tamano={[0.5, 0.16, 0.16]} color={color} />;
  }
  return <Caja posicion={[0.22, 0.04, 0]} tamano={[0.46, 0.1, 0.1]} color={color} />;
}

export function Mecha({
  parts,
  themeColor,
  complexion,
  reducirEfectos,
  girar,
  giroManual,
  onPartPress,
  onReady,
}: Props) {
  const grupo = useRef<Group>(null);
  const auto = useRef(0);
  const aviso = useRef(false);
  const ancho = complexion === 'pesado' ? 1.16 : complexion === 'ligero' ? 0.84 : 1;
  const pulsar = (ranura: Ranura) => {
    const id = pieza(parts, ranura)?.id;
    if (id) onPartPress?.(id);
  };
  const color = (ranura: Ranura, respaldo: string) => pieza(parts, ranura)?.color ?? respaldo;
  const formaArma = pieza(parts, 'armas')?.forma ?? 'rifle';

  useFrame((_, delta) => {
    if (!grupo.current) return;
    if (girar && !reducirEfectos) auto.current += delta * 0.35;
    grupo.current.rotation.y = auto.current + giroManual;
    if (!aviso.current) {
      aviso.current = true;
      onReady?.();
    }
  });

  return (
    <group ref={grupo} position={[0, -1.15, 0]}>
      <Caja
        posicion={[-0.22, 0.42, 0]}
        tamano={[0.22, 0.62, 0.24]}
        color={color('piernas', '#d5dde8')}
        alPulsar={() => pulsar('piernas')}
      />
      <Caja
        posicion={[0.22, 0.42, 0]}
        tamano={[0.22, 0.62, 0.24]}
        color={color('piernas', '#d5dde8')}
        alPulsar={() => pulsar('piernas')}
      />
      <Caja
        posicion={[-0.22, 0.78, 0.04]}
        tamano={[0.26, 0.16, 0.28]}
        color={color('piernas', '#9aa8bd')}
      />
      <Caja
        posicion={[0.22, 0.78, 0.04]}
        tamano={[0.26, 0.16, 0.28]}
        color={color('piernas', '#9aa8bd')}
      />
      <Caja
        posicion={[-0.22, 1.12, 0]}
        tamano={[0.24, 0.46, 0.26]}
        color={color('piernas', '#e8eef5')}
      />
      <Caja
        posicion={[0.22, 1.12, 0]}
        tamano={[0.24, 0.46, 0.26]}
        color={color('piernas', '#e8eef5')}
      />

      <Caja
        posicion={[0, 1.48, 0]}
        tamano={[0.46 * ancho, 0.22, 0.28]}
        color={color('cintura', '#c5d0de')}
        alPulsar={() => pulsar('cintura')}
      />
      <Caja
        posicion={[0, 1.9, 0]}
        tamano={[0.58 * ancho, 0.62, 0.34]}
        color={color('pecho', '#e8eef5')}
        alPulsar={() => pulsar('pecho')}
      />
      <Caja
        posicion={[0, 1.98, 0.18]}
        tamano={[0.28 * ancho, 0.22, 0.06]}
        color={themeColor}
        metal={0.7}
      />

      <Caja
        posicion={[0, 2.08, -0.24]}
        tamano={[0.34, 0.42, 0.16]}
        color={color('mochila', '#8ea0b8')}
        alPulsar={() => pulsar('mochila')}
      />
      <Caja
        posicion={[-0.14, 2.02, -0.36]}
        tamano={[0.12, 0.36, 0.12]}
        color={color('mochila', '#66788f')}
      />
      <Caja
        posicion={[0.14, 2.02, -0.36]}
        tamano={[0.12, 0.36, 0.12]}
        color={color('mochila', '#66788f')}
      />

      <Caja
        posicion={[-0.48 * ancho, 2.12, 0]}
        tamano={[0.34 * ancho, 0.22, 0.4]}
        color={color('hombroIzq', '#3c6fe0')}
        alPulsar={() => pulsar('hombroIzq')}
      />
      <Caja
        posicion={[0.48 * ancho, 2.12, 0]}
        tamano={[0.34 * ancho, 0.22, 0.4]}
        color={color('hombroDer', '#3c6fe0')}
        alPulsar={() => pulsar('hombroDer')}
      />

      <Caja
        posicion={[-0.72 * ancho, 1.72, 0]}
        tamano={[0.16, 0.5, 0.16]}
        color={color('brazos', '#d5dde8')}
        alPulsar={() => pulsar('brazos')}
      />
      <Caja
        posicion={[0.72 * ancho, 1.72, 0]}
        tamano={[0.16, 0.5, 0.16]}
        color={color('brazos', '#d5dde8')}
        alPulsar={() => pulsar('brazos')}
      />
      <Caja
        posicion={[-0.72 * ancho, 1.38, 0.04]}
        tamano={[0.18, 0.28, 0.18]}
        color={color('brazos', '#9aa8bd')}
      />

      <group position={[0.72 * ancho, 1.32, 0.08]}>
        <Arma forma={formaArma} color={color('armas', '#1d2430')} />
      </group>
      <Caja
        posicion={[-0.92 * ancho, 1.5, 0.08]}
        tamano={[0.08, 0.42, 0.32]}
        color={color('escudo', '#3c6fe0')}
        alPulsar={() => pulsar('escudo')}
      />

      <Caja
        posicion={[0, 2.46, 0]}
        tamano={[0.36, 0.32, 0.32]}
        color={color('cabeza', '#e8eef5')}
        alPulsar={() => pulsar('cabeza')}
      />
      <mesh position={[0, 2.46, 0.17]}>
        <boxGeometry args={[0.24, 0.06, 0.04]} />
        <meshStandardMaterial color={themeColor} emissive={themeColor} emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[-0.22, 2.52, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.08, 8]} />
        <meshStandardMaterial color={themeColor} />
      </mesh>
    </group>
  );
}
