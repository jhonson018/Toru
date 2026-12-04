import { useFonts } from 'expo-font';

/**
 * Carga las tres familias antes de pintar.
 *
 * Un hook es una función que usa otras funciones de React (aquí, `useFonts`).
 * Solo se llama en la cima del componente, nunca dentro de un if.
 * Devuelve `true` cuando las fuentes están listas o cuando fallaron:
 * si fallan, seguimos con la fuente del sistema en vez de dejar la app en negro.
 */
export function useToruFonts(): boolean {
  const [cargadas, error] = useFonts({
    Orbitron_500Medium: require('@expo-google-fonts/orbitron/500Medium/Orbitron_500Medium.ttf'),
    Orbitron_700Bold: require('@expo-google-fonts/orbitron/700Bold/Orbitron_700Bold.ttf'),
    Orbitron_800ExtraBold: require('@expo-google-fonts/orbitron/800ExtraBold/Orbitron_800ExtraBold.ttf'),
    Rajdhani_400Regular: require('@expo-google-fonts/rajdhani/400Regular/Rajdhani_400Regular.ttf'),
    Rajdhani_500Medium: require('@expo-google-fonts/rajdhani/500Medium/Rajdhani_500Medium.ttf'),
    Rajdhani_600SemiBold: require('@expo-google-fonts/rajdhani/600SemiBold/Rajdhani_600SemiBold.ttf'),
    Rajdhani_700Bold: require('@expo-google-fonts/rajdhani/700Bold/Rajdhani_700Bold.ttf'),
    ShareTechMono_400Regular: require('@expo-google-fonts/share-tech-mono/400Regular/ShareTechMono_400Regular.ttf'),
  });

  return cargadas || Boolean(error);
}
