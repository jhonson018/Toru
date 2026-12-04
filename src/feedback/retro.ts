import { AccessibilityInfo, Platform } from 'react-native';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';

import type { Ajustes } from '@/data/tipos';
import { useCabina } from '@/store/useCabina';

/**
 * Háptica y sonido de la cabina.
 *
 * Un solo sitio para que un botón no invente su propio bip.
 * En web el sonido se sintetiza con AudioContext (no hay archivos con derechos).
 * En el teléfono, Expo Go vibra con expo-haptics; el tono sintetizado
 * del nativo queda para un development build, anotado en el README.
 *
 * «Reducir efectos» quita whoosh y el bip de cada toque.
 * Siguen el LOCK, la fanfarria, el despliegue y el error.
 */

export type EventoSonido =
  | 'toque'
  | 'carrusel'
  | 'pantalla'
  | 'desplegar'
  | 'completada'
  | 'lock'
  | 'ensamble'
  | 'comparar'
  | 'sube'
  | 'baja'
  | 'tema'
  | 'racha'
  | 'error';

const SE_APAGA_CON_REDUCIR: EventoSonido[] = [
  'toque',
  'carrusel',
  'pantalla',
  'ensamble',
  'comparar',
];

const FRASES: Record<EventoSonido, string> = {
  toque: 'Botón',
  carrusel: 'Otra misión',
  pantalla: 'Pantalla nueva',
  desplegar: 'Misión desplegada',
  completada: 'Misión completada',
  lock: 'Pieza fijada',
  ensamble: 'Paso de ensamble',
  comparar: 'Comparando',
  sube: 'El valor sube',
  baja: 'El valor baja',
  tema: 'Tema en vista previa',
  racha: 'Racha al día',
  error: 'No se puede hacer',
};

const ARCHIVO: Partial<Record<EventoSonido, number>> = {
  toque: require('../../assets/sounds/tap.m4a'),
  carrusel: require('../../assets/sounds/swipe.m4a'),
  pantalla: require('../../assets/sounds/whoosh.m4a'),
  desplegar: require('../../assets/sounds/blip.m4a'),
  completada: require('../../assets/sounds/fanfare.m4a'),
  lock: require('../../assets/sounds/lock.m4a'),
  ensamble: require('../../assets/sounds/servo.m4a'),
  comparar: require('../../assets/sounds/compare.m4a'),
  sube: require('../../assets/sounds/ticks.m4a'),
  baja: require('../../assets/sounds/swish.m4a'),
  tema: require('../../assets/sounds/chime.m4a'),
  racha: require('../../assets/sounds/chime.m4a'),
  error: require('../../assets/sounds/error.m4a'),
};

const jugadores = new Map<EventoSonido, AudioPlayer>();

function reproducirArchivo(evento: EventoSonido, volumen: number): boolean {
  const fuente = ARCHIVO[evento];
  if (fuente == null) return false;
  try {
    let jugador = jugadores.get(evento);
    if (!jugador) {
      jugador = createAudioPlayer(fuente);
      jugadores.set(evento, jugador);
    }
    jugador.volume = Math.min(1, volumen);
    void jugador.seekTo(0);
    jugador.play();
    return true;
  } catch {
    return false;
  }
}

let audio: AudioContext | null = null;

function contexto(): AudioContext | null {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  const ventana = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  const Ctor = ventana.AudioContext ?? ventana.webkitAudioContext;
  if (!Ctor) return null;
  let ctx = audio;
  if (!ctx) {
    ctx = new Ctor();
    audio = ctx;
  }
  void ctx.resume();
  return ctx;
}

function tono(
  ctx: AudioContext,
  frecuencia: number,
  inicio: number,
  duracion: number,
  volumen: number,
  tipo: OscillatorType = 'sine',
) {
  const osc = ctx.createOscillator();
  const ganancia = ctx.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(Math.max(40, frecuencia), inicio);
  ganancia.gain.setValueAtTime(0.0001, inicio);
  ganancia.gain.exponentialRampToValueAtTime(Math.max(0.0001, volumen), inicio + 0.012);
  ganancia.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);
  osc.connect(ganancia);
  ganancia.connect(ctx.destination);
  osc.start(inicio);
  osc.stop(inicio + duracion + 0.02);
}

function barrido(
  ctx: AudioContext,
  desde: number,
  hasta: number,
  inicio: number,
  duracion: number,
  volumen: number,
) {
  const osc = ctx.createOscillator();
  const ganancia = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(desde, inicio);
  osc.frequency.exponentialRampToValueAtTime(hasta, inicio + duracion);
  ganancia.gain.setValueAtTime(0.0001, inicio);
  ganancia.gain.exponentialRampToValueAtTime(volumen, inicio + 0.02);
  ganancia.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);
  osc.connect(ganancia);
  ganancia.connect(ctx.destination);
  osc.start(inicio);
  osc.stop(inicio + duracion + 0.02);
}

function sintetizar(evento: EventoSonido, volumen: number) {
  const ctx = contexto();
  if (!ctx) return;
  const ahora = ctx.currentTime;
  const v = Math.min(0.2, volumen * 0.15);
  if (evento === 'toque') tono(ctx, 1200, ahora, 0.04, v);
  if (evento === 'carrusel') barrido(ctx, 300, 2000, ahora, 0.16, v * 0.5);
  if (evento === 'pantalla') barrido(ctx, 500, 1400, ahora, 0.16, v * 0.4);
  if (evento === 'desplegar') {
    tono(ctx, 880, ahora, 0.09, v);
    tono(ctx, 1320, ahora + 0.1, 0.12, v);
  }
  if (evento === 'completada') {
    [261.6, 329.6, 392, 523.3].forEach((nota, indice) =>
      tono(ctx, nota, ahora + indice * 0.12, 0.16, v),
    );
    tono(ctx, 523, ahora + 0.55, 0.2, v);
    tono(ctx, 659, ahora + 0.75, 0.2, v);
    tono(ctx, 784, ahora + 0.95, 0.35, v);
  }
  if (evento === 'lock') {
    tono(ctx, 70, ahora, 0.18, v, 'triangle');
    tono(ctx, 2400, ahora + 0.05, 0.1, v * 0.5, 'square');
  }
  if (evento === 'ensamble') barrido(ctx, 120, 480, ahora, 0.28, v * 0.6);
  if (evento === 'comparar') {
    tono(ctx, 660, ahora, 0.05, v * 0.7);
    tono(ctx, 660, ahora + 0.07, 0.05, v * 0.7);
  }
  if (evento === 'sube') tono(ctx, 880, ahora, 0.09, v);
  if (evento === 'baja') tono(ctx, 440, ahora, 0.09, v);
  if (evento === 'tema') tono(ctx, 1568, ahora, 0.22, v * 0.8);
  if (evento === 'racha') {
    tono(ctx, 988, ahora, 0.1, v);
    tono(ctx, 1318, ahora + 0.12, 0.16, v);
  }
  if (evento === 'error') {
    tono(ctx, 110, ahora, 0.12, v, 'square');
    tono(ctx, 110, ahora + 0.14, 0.12, v, 'square');
  }
}

async function vibrar(evento: EventoSonido, ajustes: Ajustes) {
  if (!ajustes.vibracion || Platform.OS === 'web') return;
  const fuerza =
    ajustes.intensidad < 0.34
      ? Haptics.ImpactFeedbackStyle.Light
      : ajustes.intensidad < 0.67
        ? Haptics.ImpactFeedbackStyle.Medium
        : Haptics.ImpactFeedbackStyle.Heavy;
  try {
    if (evento === 'error') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    if (evento === 'completada' || evento === 'desplegar' || evento === 'racha') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      return;
    }
    if (evento === 'carrusel' || evento === 'comparar' || evento === 'tema') {
      await Haptics.selectionAsync();
      return;
    }
    if (evento === 'lock') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      return;
    }
    await Haptics.impactAsync(fuerza);
  } catch {
    // El simulador a veces no tiene motor. La acción no depende de la vibración.
  }
}

export function tocar(evento: EventoSonido, detalle?: { xp?: number }) {
  const ajustes = useCabina.getState().ajustes;
  void vibrar(evento, ajustes);

  const callar = ajustes.reducirEfectos && SE_APAGA_CON_REDUCIR.includes(evento);
  if (ajustes.sonidos && ajustes.volumen > 0 && !callar) {
    const sono = reproducirArchivo(evento, ajustes.volumen);
    if (!sono) {
      try {
        sintetizar(evento, ajustes.volumen);
      } catch {
        // Si el navegador bloquea el audio, la misión se guarda igual.
      }
    }
  }

  // El lector ya dice el nombre del botón. Anunciar «toque» lo duplicaría.
  if (!ajustes.lectorPantalla || evento === 'toque' || evento === 'pantalla') return;
  const frase =
    evento === 'completada' && detalle?.xp
      ? `Misión completada, más ${detalle.xp} XP`
      : FRASES[evento];
  AccessibilityInfo.announceForAccessibility(frase);
}
