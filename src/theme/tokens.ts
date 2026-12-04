/**
 * Tokens: los números y nombres que no cambian con el tema.
 *
 * El color sí cambia (eso está en `temas.ts`). El espacio, el radio
 * y la fuente no: si cada pantalla inventa un margen, la cabina se desarma.
 */

export const espacio = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radio = {
  sm: 8,
  md: 12,
  lg: 18,
  pill: 999,
} as const;

/** Nombres que registra `fuentes.ts` al cargar los archivos. */
export const familias = {
  displayMedia: 'Orbitron_500Medium',
  display: 'Orbitron_700Bold',
  displayFuerte: 'Orbitron_800ExtraBold',
  cuerpoRegular: 'Rajdhani_400Regular',
  cuerpo: 'Rajdhani_500Medium',
  cuerpoFuerte: 'Rajdhani_600SemiBold',
  cuerpoNegrita: 'Rajdhani_700Bold',
  mono: 'ShareTechMono_400Regular',
} as const;

/**
 * La prioridad significa lo mismo en todos los temas.
 * Por eso no sale de c1/c2: un tema verde no puede pintar «alta» de verde.
 */
export const colorPrioridad = {
  alta: '#FF5A3C',
  media: '#FFB03A',
  baja: '#7FD8FF',
} as const;

/** El botón principal se queda en este degradado. El tema pinta bordes y fondos, no la acción. */
export const colorAccion = {
  inicio: '#FF4D88',
  fin: '#FFB03A',
  texto: '#1A0C08',
} as const;
