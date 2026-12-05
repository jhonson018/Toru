import {
  Orbitron_500Medium,
  Orbitron_700Bold,
  Orbitron_800ExtraBold,
} from '@expo-google-fonts/orbitron';
import {
  Rajdhani_400Regular,
  Rajdhani_500Medium,
  Rajdhani_600SemiBold,
  Rajdhani_700Bold,
} from '@expo-google-fonts/rajdhani';
import { ShareTechMono_400Regular } from '@expo-google-fonts/share-tech-mono';

/** Nombres con los que pedimos cada peso. En nativo un peso es una familia. */
export const FUENTE = {
  orbitron500: 'Orbitron_500',
  orbitron700: 'Orbitron_700',
  orbitron800: 'Orbitron_800',
  rajdhani400: 'Rajdhani_400',
  rajdhani500: 'Rajdhani_500',
  rajdhani600: 'Rajdhani_600',
  rajdhani700: 'Rajdhani_700',
  mono: 'ShareTechMono_400',
} as const;

export const MAPA_FUENTES = {
  [FUENTE.orbitron500]: Orbitron_500Medium,
  [FUENTE.orbitron700]: Orbitron_700Bold,
  [FUENTE.orbitron800]: Orbitron_800ExtraBold,
  [FUENTE.rajdhani400]: Rajdhani_400Regular,
  [FUENTE.rajdhani500]: Rajdhani_500Medium,
  [FUENTE.rajdhani600]: Rajdhani_600SemiBold,
  [FUENTE.rajdhani700]: Rajdhani_700Bold,
  [FUENTE.mono]: ShareTechMono_400Regular,
};

export const FUENTE_MONO_TTF = require('@expo-google-fonts/share-tech-mono/400Regular/ShareTechMono_400Regular.ttf');
