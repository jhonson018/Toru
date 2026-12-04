import { Tabs } from 'expo-router';

/**
 * Las cinco pestañas. La barra se dibuja dentro de cada pantalla
 * (componente Navegacion) para que coincida con la lámina de 390×844.
 * Esta barra de Expo queda vacía: si no, habría dos barras.
 */
export default function CabinaLayout() {
  return (
    <Tabs tabBar={() => null} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Inicio' }} />
      <Tabs.Screen name="misiones" options={{ title: 'Misiones' }} />
      <Tabs.Screen name="nueva" options={{ title: 'Nueva misión' }} />
      <Tabs.Screen name="hangar" options={{ title: 'Hangar' }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}
