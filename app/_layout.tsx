// Este import arranca los gestos antes que la navegación. Tiene que ser el primero.
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { tocar } from '@/feedback/retro';
import { Glitch } from '@/ui/Glitch';
import { useCabina } from '@/store/useCabina';
import { useToruFonts } from '@/theme/fuentes';
import { useReduceDelSistema } from '@/theme/sistema';
import { TemaProvider, useTema } from '@/theme/TemaProvider';

/**
 * Raíz de las rutas.
 *
 * Expo Router convierte cada archivo de `app/` en una pantalla.
 * Este archivo no es una pantalla: envuelve a las demás.
 *
 * Los paréntesis de `(cabina)` agrupan las pestañas y no salen en la URL.
 * `(cabina)/misiones.tsx` se abre en `/misiones`.
 */

void SplashScreen.preventAutoHideAsync();

export default function Raiz() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Puente />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function Puente() {
  const fuentesListas = useToruFonts();
  const temaId = useCabina((estado) => estado.temaId);
  const ajustes = useCabina((estado) => estado.ajustes);
  const sistemaReduce = useReduceDelSistema();

  useEffect(() => {
    // El array vacío es «solo cuando este componente aparece».
    // Sin él, pediríamos los datos en cada render y entraríamos en bucle.
    void useCabina.getState().cargar();
  }, []);

  useEffect(() => {
    if (fuentesListas) void SplashScreen.hideAsync();
  }, [fuentesListas]);

  if (!fuentesListas) return null;

  return (
    <TemaProvider temaId={temaId} ajustes={ajustes} sistemaReduce={sistemaReduce}>
      <Marco />
    </TemaProvider>
  );
}

function Marco() {
  const tema = useTema();
  const ruta = usePathname();
  const primera = useRef(true);

  useEffect(() => {
    if (primera.current) {
      primera.current = false;
      return;
    }
    tocar('pantalla');
  }, [ruta]);

  return (
    <View style={{ flex: 1, backgroundColor: '#000', alignItems: 'center' }}>
      <View style={{ flex: 1, width: '100%', maxWidth: 480, backgroundColor: tema.colores.fondo }}>
        <StatusBar style="light" />
        <Glitch activo={!tema.reducirEfectos} ruta={ruta} />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'none',
            contentStyle: { backgroundColor: tema.colores.fondo },
          }}
        >
          <Stack.Screen name="(cabina)" />
          <Stack.Screen name="mision/[id]/completada" />
          <Stack.Screen name="mision/[id]/editar" />
          <Stack.Screen name="unidad/[id]" />
          <Stack.Screen name="editor" />
          <Stack.Screen name="arsenal" />
          <Stack.Screen name="tema" />
          <Stack.Screen name="ajustes" />
          <Stack.Screen name="vista-previa" />
        </Stack>
      </View>
    </View>
  );
}
