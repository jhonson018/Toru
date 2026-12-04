import type { Complexion, FormaPieza, Ranura } from '@/data/tipos';

/**
 * Contrato público del visor 3D.
 *
 * Las pantallas solo conocen estas props. Si más adelante el visor
 * pasa a ser Unity, se sustituye el componente y las props se quedan.
 * Unity no tiene por qué entender Three.js, y las pantallas no tienen
 * por qué enterarse del cambio.
 */

export type PiezaHangar = {
  id: string;
  ranura: Ranura;
  nombre: string;
  /** Color de la pieza. Sale de la unidad, nunca del tema de la interfaz. */
  color: string;
  colorSecundario?: string;
  forma?: FormaPieza;
};

export type HangarViewProps = {
  /** Id estable, por ejemplo `halcon`. El visor no busca datos: solo lo informa. */
  unitId: string;
  parts: PiezaHangar[];
  /**
   * Color propio de la unidad (visera y luces).
   * No pases `tema.colores.c1`: el tema cambia la interfaz, no el mecha.
   */
  themeColor: string;
  /** Apaga el giro. Lo pide «Reducir efectos» y la opción del sistema. */
  reducirEfectos?: boolean;
  /** Alto del lienzo, en píxeles de la interfaz. */
  altura?: number;
  /**
   * Con `false` el visor no se queda los gestos.
   * En Inicio hace falta para que la página pueda desplazarse.
   */
  interactivo?: boolean;
  /** Cambia el ancho de hombros y torso. No cambia los colores. */
  complexion?: Complexion;
  /** Se llama al pulsar una pieza, con el id de esa pieza. */
  onPartPress?: (partId: string) => void;
  /** Se llama una vez, cuando el primer fotograma ya se dibujó. */
  onReady?: () => void;
  /**
   * `foto` usa el WebP de la unidad (lo que se ve en la lámina).
   * `webgl` abre el visor de cajas, el que se sustituirá por Unity.
   */
  motor?: 'foto' | 'webgl';
};
