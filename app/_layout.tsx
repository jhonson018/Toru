import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { prepararAudio } from '../src/feedback/retroalimentacion';
import { MAPA_FUENTES } from '../src/tema/fuentes';
import { TEMAS, type IdTema } from '../src/tema/temas';
import { useTema, useTienda } from '../src/tema/tienda';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function Raiz() {
  const tema = useTema();
  const elegirTema = useTienda((s) => s.elegirTema);
  const ponerReducir = useTienda((s) => s.ponerReducirEfectos);
  const [fuentes] = useFonts(MAPA_FUENTES);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const params = new URLSearchParams(window.location.search);
    const pedido = params.get('tema');
    if (pedido && pedido in TEMAS) elegirTema(pedido as IdTema);
    if (params.get('reducir') === '1') ponerReducir(true);
  }, [elegirTema, ponerReducir]);

  useEffect(() => {
    if (fuentes) {
      SplashScreen.hideAsync().catch(() => {});
      void prepararAudio();
    }
  }, [fuentes]);

  if (!fuentes) {
    return <View style={{ flex: 1, backgroundColor: tema.fondo }} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: tema.fondo }}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'none',
          contentStyle: { backgroundColor: tema.fondo },
        }}
      >
        <Stack.Screen name="(pestanas)" />
        <Stack.Screen name="dev/catalogo" />
      </Stack>
    </GestureHandlerRootView>
  );
}
