import { Canvas } from '@react-three/fiber/native';

import { Escena } from '@/hangar/Escena';
import type { HangarViewProps } from '@/hangar/tipos';

/**
 * Lienzo del teléfono, con expo-gl por debajo (lo arranca el Canvas nativo).
 *
 * drei en nativo es más limitado: OrbitControls y las sombras de contacto
 * se quedan en el lienzo web. Aquí el mecha gira solo, salvo si
 * `reducirEfectos` está activo. Expo Go basta para este visor.
 * Unity, en cambio, pide un development build.
 */
export function LienzoHangar({
  giroManual = 0,
  ...props
}: HangarViewProps & { giroManual?: number }) {
  return (
    <Canvas
      style={{ flex: 1 }}
      camera={{ position: [0, 0.85, 3.7], fov: 32 }}
      frameloop={props.reducirEfectos ? 'demand' : 'always'}
    >
      <Escena {...props} girar={!props.reducirEfectos} giroManual={giroManual} />
    </Canvas>
  );
}
