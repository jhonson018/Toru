import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import { useTienda } from '../tema/tienda';

/**
 * Mapa de sounds/MAPA.md.
 * Con «reducir efectos» no suenan whoosh, glitch ni chasquidos.
 * Siguen LOCK, fanfarria y errores.
 * El tono que baja (−3 semitonos) no tiene archivo propio en el pack.
 */
export type Evento =
  | 'toque'
  | 'deslizar'
  | 'cambio'
  | 'crear'
  | 'completada'
  | 'fijar'
  | 'ensamble'
  | 'comparar'
  | 'sube'
  | 'tema'
  | 'racha'
  | 'desbloqueo'
  | 'error'
  | 'glitch';

const ARCHIVOS = {
  tap: require('../../assets/sounds/tap.m4a'),
  whoosh: require('../../assets/sounds/whoosh.m4a'),
  swish: require('../../assets/sounds/swish.m4a'),
  swipe: require('../../assets/sounds/swipe.m4a'),
  blip: require('../../assets/sounds/blip.m4a'),
  fanfare: require('../../assets/sounds/fanfare.m4a'),
  lock: require('../../assets/sounds/lock.m4a'),
  locktick: require('../../assets/sounds/locktick.m4a'),
  servo: require('../../assets/sounds/servo.m4a'),
  compare: require('../../assets/sounds/compare.m4a'),
  chime: require('../../assets/sounds/chime.m4a'),
  error: require('../../assets/sounds/error.m4a'),
  glitch: require('../../assets/sounds/glitch.m4a'),
  ticks: require('../../assets/sounds/ticks.m4a'),
} as const;

type Clip = keyof typeof ARCHIVOS;

const SILENCIADOS: Partial<Record<Evento, true>> = {
  deslizar: true,
  cambio: true,
  glitch: true,
};

const SONIDO: Record<Evento, Clip | null> = {
  toque: 'tap',
  deslizar: 'whoosh',
  cambio: 'whoosh',
  crear: 'blip',
  completada: 'fanfare',
  fijar: 'lock',
  ensamble: 'servo',
  comparar: 'compare',
  sube: 'blip',
  tema: 'chime',
  racha: 'chime',
  desbloqueo: 'lock',
  error: 'error',
  glitch: 'glitch',
};

const reproductores = new Map<Clip, AudioPlayer>();
let audioListo = false;

export async function prepararAudio(): Promise<void> {
  if (audioListo) return;
  audioListo = true;
  try {
    await setAudioModeAsync({
      playsInSilentMode: false,
      interruptionMode: 'mixWithOthers',
    });
  } catch {
    audioListo = false;
  }
}

function player(clip: Clip): AudioPlayer {
  let actual = reproductores.get(clip);
  if (!actual) {
    actual = createAudioPlayer(ARCHIVOS[clip]);
    reproductores.set(clip, actual);
  }
  return actual;
}

async function sonar(clip: Clip): Promise<void> {
  try {
    const p = player(clip);
    await p.seekTo(0);
    p.play();
  } catch {
    // En web el audio puede rechazarse hasta el primer gesto. El siguiente toque sí suena.
  }
}

async function vibrar(evento: Evento): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    if (evento === 'toque') await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    else if (evento === 'deslizar' || evento === 'comparar' || evento === 'tema') {
      await Haptics.selectionAsync();
    } else if (evento === 'crear' || evento === 'racha' || evento === 'desbloqueo') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (evento === 'fijar') await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    else if (evento === 'error')
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    else if (evento === 'completada') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setTimeout(() => void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light), 60);
      setTimeout(() => void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium), 120);
    }
  } catch {
    // El dispositivo puede no tener motor háptico.
  }
}

export async function retroalimentar(evento: Evento): Promise<void> {
  const { reducirEfectos } = useTienda.getState();
  const callar = reducirEfectos && SILENCIADOS[evento];
  await vibrar(evento);
  if (callar) return;
  const clip = SONIDO[evento];
  if (clip) await sonar(clip);
}
