import { Mecha } from '@/hangar/Mecha';
import type { HangarViewProps } from '@/hangar/tipos';

type Props = HangarViewProps & {
  girar: boolean;
  giroManual: number;
};

/**
 * Luces y mecha, sin el lienzo.
 * El lienzo es lo único que cambia entre web y el teléfono:
 * esta escena se monta igual en los dos.
 */
export function Escena({
  parts,
  themeColor,
  complexion = 'medio',
  reducirEfectos = false,
  girar,
  giroManual,
  onPartPress,
  onReady,
}: Props) {
  return (
    <>
      <color attach="background" args={['#0c1624']} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 5, 4]} intensity={1.15} />
      <pointLight position={[-2.2, 1.4, 2]} color={themeColor} intensity={8} distance={9} />
      <Mecha
        parts={parts}
        themeColor={themeColor}
        complexion={complexion}
        reducirEfectos={reducirEfectos}
        girar={girar}
        giroManual={giroManual}
        onPartPress={onPartPress}
        onReady={onReady}
      />
      <mesh position={[0, -1.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.15, 24]} />
        <meshStandardMaterial color="#101826" />
      </mesh>
    </>
  );
}
