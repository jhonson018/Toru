import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Anillo } from '@/components/Anillo';
import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import { formatoCabecera, AHORA_DEMO } from '@/data/fechas';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/** Cabecera de Inicio: indicativo, fecha y los tres anillos de sistema. */
export function EncabezadoPiloto() {
  const tema = useTema();
  const piloto = useCabina((estado) => estado.piloto);

  return (
    <View style={{ gap: 8 }}>
      <View
        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}
      >
        <View style={{ flex: 1, gap: 2 }}>
          <Texto variante="etiqueta" color={tema.colores.textoSuave}>
            Piloto // unidad
          </Texto>
          <Texto variante="titulo" style={{ fontSize: tema.px(20) }}>
            {piloto.indicativo} {piloto.apodo}
          </Texto>
        </View>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          <Anillo
            valor={piloto.reactor / 100}
            texto={String(piloto.reactor)}
            etiqueta="RCT"
            tamano={48}
          />
          <Anillo
            valor={piloto.sensoresOk ? 1 : 0.2}
            texto={piloto.sensoresOk ? 'OK' : 'NO'}
            etiqueta="SNS"
            tamano={48}
          />
          <Anillo valor={0.8} texto={`${piloto.enlaceMs}ms`} etiqueta="LNK" tamano={48} />
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Texto variante="etiqueta" color={tema.colores.textoSuave}>
          {formatoCabecera(AHORA_DEMO)}
        </Texto>
        <Texto variante="etiqueta" color={tema.colores.exito}>
          Sistemas en línea
        </Texto>
      </View>
    </View>
  );
}

type PaginaProps = {
  titulo: string;
  /** Si lo pasas, la X hace esto en vez de volver atrás. */
  alCerrar?: () => void;
  derecha?: ReactNode;
};

export function EncabezadoPagina({ titulo, alCerrar, derecha }: PaginaProps) {
  const tema = useTema();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={alCerrar ? 'Cerrar' : 'Volver'}
        onPress={() => {
          tocar('toque');
          if (alCerrar) alCerrar();
          else router.back();
        }}
        hitSlop={8}
      >
        <Texto variante="subtitulo" color={tema.colores.c1}>
          {alCerrar ? '×' : '‹'}
        </Texto>
      </Pressable>
      <Texto variante="subtitulo" style={{ flex: 1, textAlign: 'center' }}>
        {titulo}
      </Texto>
      <View style={{ minWidth: 64, alignItems: 'flex-end' }}>{derecha}</View>
    </View>
  );
}
