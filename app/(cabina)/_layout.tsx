import { Tabs } from 'expo-router';

import { BarraPestanas } from '@/components/BarraPestanas';

/** Las cinco pestañas de la cabina. El dibujo de la barra está en BarraPestanas. */
export default function CabinaLayout() {
  return (
    <Tabs
      tabBar={(props) => <BarraPestanas state={props.state} navigateToTab={props.navigateToTab} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: 'Inicio' }} />
      <Tabs.Screen name="misiones" options={{ title: 'Misiones' }} />
      <Tabs.Screen name="nueva" options={{ title: 'Nueva misión' }} />
      <Tabs.Screen name="hangar" options={{ title: 'Hangar' }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}
