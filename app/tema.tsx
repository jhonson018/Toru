import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Boton } from '@/components/Boton';
import { EncabezadoPagina } from '@/components/Encabezado';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import type { IdTema } from '@/data/tipos';
import { useCabina } from '@/store/useCabina';
import { useReduceDelSistema } from '@/theme/sistema';
import { ORDEN_TEMAS, TEMAS } from '@/theme/temas';
import { TemaProvider, useTema } from '@/theme/TemaProvider';

/**
 * 09 · Tema.
 * Tocar un tema lo previsualiza al momento, porque esta pantalla
 * tiene su propio TemaProvider. APLICAR lo guarda. CANCELAR no.
 */
export default function Tema() {
  const ajustes = useCabina((estado) => estado.ajustes);
  const guardado = useCabina((estado) => estado.temaId);
  const aplicarTema = useCabina((estado) => estado.aplicarTema);
  const sistema = useReduceDelSistema();
  const [vista, setVista] = useState<IdTema>(guardado);

  return (
    <TemaProvider temaId={vista} ajustes={ajustes} sistemaReduce={sistema}>
      <Contenido
        vista={vista}
        alProbar={(id) => {
          setVista(id);
          tocar('tema');
        }}
        alAplicar={() => {
          aplicarTema(vista);
          tocar('desplegar');
        }}
      />
    </TemaProvider>
  );
}

function Contenido({
  vista,
  alProbar,
  alAplicar,
}: {
  vista: IdTema;
  alProbar: (id: IdTema) => void;
  alAplicar: () => void;
}) {
  const tema = useTema();
  return (
    <MarcoPantalla>
      <EncabezadoPagina titulo="TEMA" />
      <Panel>
        <Texto variante="etiqueta" color={tema.colores.c1}>
          Vista previa · {tema.nombre}
        </Texto>
        <Texto variante="titulo">Entregar etiquetas</Texto>
        <Texto color={tema.colores.textoSuave}>El fondo y los bordes cambian. El mecha, no.</Texto>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View
            style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: tema.colores.c1 }}
          />
          <View
            style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: tema.colores.c2 }}
          />
        </View>
      </Panel>
      {ORDEN_TEMAS.map((id) => {
        const ficha = TEMAS[id];
        const activo = id === vista;
        return (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityState={{ selected: activo }}
            accessibilityLabel={`Probar tema ${ficha.nombre}`}
            onPress={() => alProbar(id)}
          >
            <Panel>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View
                  style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: ficha.c1 }}
                />
                <View
                  style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: ficha.c2 }}
                />
                <Texto style={{ flex: 1 }}>{ficha.nombre}</Texto>
                <Texto
                  variante="etiqueta"
                  color={activo ? tema.colores.exito : tema.colores.textoTenue}
                >
                  {activo ? 'Viendo' : 'Probar'}
                </Texto>
              </View>
            </Panel>
          </Pressable>
        );
      })}
      <Boton titulo="APLICAR" sonido="ninguno" alPulsar={alAplicar} />
      <Boton titulo="CANCELAR" variante="secundario" alPulsar={() => router.back()} />
    </MarcoPantalla>
  );
}
