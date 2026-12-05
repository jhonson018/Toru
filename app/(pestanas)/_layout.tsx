import { Tabs } from 'expo-router';

export default function Pestanas() {
  return (
    <Tabs tabBar={() => null} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'INICIO' }} />
      <Tabs.Screen name="misiones" options={{ title: 'MISIONES' }} />
      <Tabs.Screen name="hangar" options={{ title: 'HANGAR' }} />
      <Tabs.Screen name="perfil" options={{ title: 'PERFIL' }} />
    </Tabs>
  );
}
