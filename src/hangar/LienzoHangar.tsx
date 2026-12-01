import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';

import { Escena } from '@/hangar/Escena';
import type { HangarViewProps } from '@/hangar/tipos';

/**
 * Lienzo web. drei aporta tres cosas que no queremos reescribir:
 * OrbitControls (arrastrar para girar), ContactShadows (sombra suave)
 * y RoundedBox (la plataforma, con el borde redondeado).
 *
 * En el teléfono Metro usa `LienzoHangar.native.tsx` en su lugar.
 * Este archivo sin sufijo es el de web, y es el que TypeScript resuelve.
 */
export function LienzoHangar(props: HangarViewProps & { giroManual?: number }) {
  const interactivo = props.interactivo !== false;
  return (
    <Canvas
      style={{ width: '100%', height: '100%' }}
      camera={{ position: [0, 0.85, 3.7], fov: 32 }}
      dpr={1}
      frameloop={props.reducirEfectos ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: false }}
    >
      <Escena {...props} girar={false} giroManual={0} />
      <RoundedBox args={[1.5, 0.08, 1.5]} position={[0, -1.18, 0]} radius={0.03} smoothness={2}>
        <meshStandardMaterial color="#162033" />
      </RoundedBox>
      <ContactShadows position={[0, -1.14, 0]} opacity={0.45} scale={3} blur={2.4} far={2} />
      {interactivo ? (
        <OrbitControls
          enablePan={false}
          autoRotate={!props.reducirEfectos}
          autoRotateSpeed={0.7}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 3.2}
        />
      ) : null}
    </Canvas>
  );
}
