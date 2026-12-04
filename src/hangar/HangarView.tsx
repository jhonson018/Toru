import { Image } from 'expo-image';
import { Component, type ReactNode } from 'react';
import { View } from 'react-native';

import { LienzoHangar } from '@/hangar/LienzoHangar';
import type { HangarViewProps } from '@/hangar/tipos';
import { FOTOS } from '@/ui/mecha';

/**
 * Única puerta al 3D.
 *
 * Si el lienzo falla (un navegador sin WebGL, por ejemplo), esta clase
 * enseña una reserva y el resto de la app sigue. Los componentes de
 * función no pueden atrapar un error de sus hijos: por eso el límite
 * es una clase. Es de las pocas veces que una clase sigue haciendo falta.
 */

type LimiteProps = { children: ReactNode; reserva: ReactNode };
type LimiteEstado = { fallo: boolean };

class LimiteWebGL extends Component<LimiteProps, LimiteEstado> {
  state: LimiteEstado = { fallo: false };

  static getDerivedStateFromError(): LimiteEstado {
    return { fallo: true };
  }

  render() {
    if (this.state.fallo) return this.props.reserva;
    return this.props.children;
  }
}

function Reserva({ color }: { color: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
      <View style={{ width: 28, height: 18, borderRadius: 3, backgroundColor: color }} />
      <View style={{ width: 56, height: 36, borderRadius: 4, backgroundColor: '#d5dde6' }} />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <View style={{ width: 14, height: 28, backgroundColor: '#9aa8bd' }} />
        <View style={{ width: 14, height: 28, backgroundColor: '#9aa8bd' }} />
      </View>
    </View>
  );
}

/**
 * Puerta única al mecha.
 *
 * Por defecto enseña la foto WebP (con alfa) de la unidad. El color del
 * tema no se aplica: `themeColor` solo lo usa el visor 3D de reserva.
 * Ese visor sigue aquí para poder cambiarlo por Unity sin tocar las pantallas.
 */
export function HangarView(props: HangarViewProps) {
  const alto = props.altura ?? 220;
  const foto = FOTOS[props.unitId]?.heroe ?? FOTOS.halcon.heroe;
  const usarFoto = props.motor !== 'webgl';

  return (
    <View
      style={{ height: alto, width: '100%' }}
      accessibilityLabel={`Visor de la unidad ${props.unitId}`}
    >
      {usarFoto ? (
        <Image source={foto} style={{ width: '100%', height: '100%' }} contentFit="contain" />
      ) : (
        <LimiteWebGL reserva={<Reserva color={props.themeColor} />}>
          <LienzoHangar {...props} />
        </LimiteWebGL>
      )}
    </View>
  );
}

export type { HangarViewProps, PiezaHangar } from '@/hangar/tipos';
