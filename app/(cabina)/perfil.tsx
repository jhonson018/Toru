import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { BarraXp } from '@/components/Barras';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { SiluetaUnidad } from '@/components/SiluetaUnidad';
import { Texto } from '@/components/Texto';
import { numero } from '@/data/fechas';
import { CalendarioRacha } from '@/features/perfil/CalendarioRacha';
import { desbloqueada } from '@/features/unidades/logica';
import { useCabina } from '@/store/useCabina';
import { useTema } from '@/theme/TemaProvider';

/** 10 · Perfil. Racha, insignias y los dos saltos a Ajustes y Tema. */
export default function Perfil() {
  const tema = useTema();
  const piloto = useCabina((estado) => estado.piloto);
  const unidades = useCabina((estado) => estado.unidades);
  const equipada = unidades.find((unidad) => unidad.id === piloto.unidadId);
  const abiertas = unidades.filter((unidad) => desbloqueada(piloto.xpHangar, unidad)).length;

  return (
    <MarcoPantalla>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Texto variante="titulo">Perfil</Texto>
          <Texto variante="etiqueta" color={tema.colores.textoSuave}>
            Piloto · línea YJ
          </Texto>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ajustes"
          onPress={() => router.push('/ajustes')}
        >
          <Texto variante="etiqueta" color={tema.colores.c1}>
            Ajustes
          </Texto>
        </Pressable>
      </View>

      <Panel>
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              borderWidth: 3,
              borderColor: tema.colores.c1,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Texto variante="titulo">{String(piloto.nivel).padStart(2, '0')}</Texto>
            <Texto variante="etiqueta" color={tema.colores.textoTenue}>
              Nivel
            </Texto>
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <Texto variante="etiqueta" color={tema.colores.c1}>
              Piloto 07
            </Texto>
            <Texto variante="titulo" style={{ fontSize: tema.px(20) }}>
              {piloto.nombre}
            </Texto>
            <Texto variante="etiqueta" color={tema.colores.aviso}>
              Rango · {piloto.rango}
            </Texto>
          </View>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Texto variante="etiqueta" color={tema.colores.textoTenue}>
            XP piloto
          </Texto>
          <Texto variante="etiqueta">
            {numero(piloto.xp)} / {numero(piloto.xpNivel)}
          </Texto>
        </View>
        <BarraXp valor={piloto.xp} maximo={piloto.xpNivel} />
      </Panel>

      <Panel>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Texto variante="etiqueta" color={tema.colores.c1}>
            Racha diaria · noviembre 2026
          </Texto>
          <Texto variante="numero" color={tema.colores.aviso}>
            {piloto.racha} días
          </Texto>
        </View>
        <Texto variante="etiqueta" color={tema.colores.textoTenue}>
          Mejor racha: {piloto.mejorRacha} días
        </Texto>
        <CalendarioRacha dias={piloto.diasRacha} />
      </Panel>

      <Panel>
        <Texto variante="etiqueta" color={tema.colores.aviso}>
          Piloto del mes · nov
        </Texto>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1, gap: 4 }}>
            <Texto variante="subtitulo">{piloto.nombre}</Texto>
            <Texto color={tema.colores.textoSuave}>
              {piloto.completadas} misiones · {Math.round(piloto.aTiempo * 100)}% a tiempo
            </Texto>
            <Texto variante="etiqueta" color={tema.colores.textoTenue}>
              Unidad {equipada?.codigo} {equipada?.nombre}
            </Texto>
          </View>
          {equipada ? (
            <SiluetaUnidad
              principal={equipada.principal}
              secundario={equipada.secundario}
              acento={equipada.acento}
              tamano={70}
            />
          ) : null}
        </View>
      </Panel>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Texto variante="etiqueta">Insignias por unidad</Texto>
        <Texto variante="etiqueta" color={tema.colores.textoSuave}>
          {abiertas} / {unidades.length}
        </Texto>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {unidades.map((unidad) => {
          const abierta = desbloqueada(piloto.xpHangar, unidad);
          return (
            <View key={unidad.id} style={{ width: '18%', alignItems: 'center', gap: 4 }}>
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: abierta ? unidad.acento : tema.colores.linea,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: abierta ? 'rgba(255,255,255,0.06)' : 'transparent',
                }}
              >
                <Texto
                  variante="etiqueta"
                  color={abierta ? tema.colores.texto : tema.colores.textoTenue}
                >
                  {String(unidad.nivel).padStart(2, '0')}
                </Texto>
              </View>
              <Texto
                variante="etiqueta"
                centrado
                color={abierta ? tema.colores.textoSuave : tema.colores.textoTenue}
                style={{ fontSize: tema.px(8) }}
              >
                {unidad.nombre}
              </Texto>
            </View>
          );
        })}
      </View>

      <Pressable accessibilityRole="button" onPress={() => router.push('/tema')}>
        <Panel>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Texto>Tema de las pantallas</Texto>
            <Texto color={tema.colores.c1}>Visor ›</Texto>
          </View>
        </Panel>
      </Pressable>
    </MarcoPantalla>
  );
}
