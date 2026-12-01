/**
 * Formas de los datos de Toru.
 *
 * Una interfaz no se ejecuta: le dice a TypeScript qué campos tiene
 * una misión, un piloto o una unidad. Si te olvidas el título, el editor
 * lo subraya antes de abrir la app.
 *
 * La pantalla, el store y el repositorio comparten ESTAS formas.
 * Por eso un campo nuevo se añade aquí primero.
 */

export type Prioridad = 'alta' | 'media' | 'baja';

export type EstadoMision = 'activa' | 'completada';

export type Objetivo = {
  id: string;
  titulo: string;
  hecho: boolean;
};

export type Mision = {
  id: string;
  codigo: string;
  nombre: string;
  objetivo: string;
  prioridad: Prioridad;
  /** Fecha límite sin zona horaria, por ejemplo `2026-11-25T18:00:00`. */
  limite: string;
  /** Cuándo se desplegó. Sirve para calcular cuánto duró la misión. */
  creadaEn: string;
  cerradaEn: string | null;
  notas: string;
  xp: number;
  unidadId: string;
  objetivos: Objetivo[];
  estado: EstadoMision;
};

/** Lo que el formulario tiene en la mano, antes de convertirse en misión. */
export type BorradorMision = {
  nombre: string;
  objetivo: string;
  prioridad: Prioridad;
  fecha: string;
  hora: string;
  notas: string;
  subobjetivos: Objetivo[];
};

export type Ranura =
  | 'cabeza'
  | 'pecho'
  | 'hombroIzq'
  | 'hombroDer'
  | 'brazos'
  | 'mochila'
  | 'cintura'
  | 'piernas'
  | 'armas'
  | 'escudo';

export const RANURAS: { id: Ranura; nombre: string }[] = [
  { id: 'cabeza', nombre: 'Cabeza' },
  { id: 'pecho', nombre: 'Pecho' },
  { id: 'hombroIzq', nombre: 'Hombro izq' },
  { id: 'hombroDer', nombre: 'Hombro der' },
  { id: 'brazos', nombre: 'Brazos' },
  { id: 'mochila', nombre: 'Mochila' },
  { id: 'cintura', nombre: 'Cintura' },
  { id: 'piernas', nombre: 'Piernas' },
  { id: 'armas', nombre: 'Armas' },
  { id: 'escudo', nombre: 'Escudo' },
];

export type FormaPieza =
  'serie' | 'rifle' | 'bullpup' | 'carabina' | 'precision' | 'doble' | 'lente' | 'haz' | 'escudo';

export type Complexion = 'ligero' | 'medio' | 'pesado';

export type VariantePieza = {
  id: string;
  unidadId: string;
  ranura: Ranura;
  codigo: string;
  nombre: string;
  color: string;
  colorSecundario: string;
  forma: FormaPieza;
  blindaje: number;
  movilidad: number;
  poder: number;
};

export type Unidad = {
  id: string;
  codigo: string;
  nombre: string;
  modelo: string;
  nivel: number;
  poder: number;
  /** XP de hangar que pide para salir del candado. La de nivel 1 pide 0. */
  xpRequerida: number;
  bahia: string;
  /**
   * Colores propios de la unidad.
   * El tema de las pantallas no los sustituye: el mecha se pinta con estos.
   */
  acento: string;
  principal: string;
  secundario: string;
  complexion: Complexion;
  arma: FormaPieza;
  equipo: Record<Ranura, string>;
};

export type Arma = {
  id: string;
  unidadId: string;
  nombre: string;
  tipo: string;
  poder: number;
  nota: string;
};

export type Piloto = {
  id: string;
  nombre: string;
  indicativo: string;
  apodo: string;
  rango: string;
  nivel: number;
  xp: number;
  xpNivel: number;
  racha: number;
  mejorRacha: number;
  completadas: number;
  /** Entre 0 y 1. 0.96 se muestra como 96 %. */
  aTiempo: number;
  xpHangar: number;
  xpHangarNivel: number;
  nivelHangar: number;
  unidadId: string;
  /** Días de noviembre de 2026 con actividad. El calendario solo lee esta lista. */
  diasRacha: number[];
  reactor: number;
  sensoresOk: boolean;
  enlaceMs: number;
};

export type Ajustes = {
  textoGrande: boolean;
  escalaTexto: number;
  altoContraste: boolean;
  reducirEfectos: boolean;
  lectorPantalla: boolean;
  vibracion: boolean;
  /** De 0 a 1. */
  intensidad: number;
  sonidos: boolean;
  /** De 0 a 1. */
  volumen: number;
};

export type IdTema = 'visor' | 'hielo' | 'ambar' | 'oliva' | 'violeta' | 'oro';

/** La foto completa de la cabina: lo que se carga y lo que se guardaría. */
export type Cabina = {
  piloto: Piloto;
  misiones: Mision[];
  unidades: Unidad[];
  variantes: VariantePieza[];
  armas: Arma[];
  ajustes: Ajustes;
  temaId: IdTema;
};

/** Informe que enseña la pantalla de misión completada. No se guarda en el repo. */
export type Cierre = {
  misionId: string;
  nombre: string;
  xpGanada: number;
  hechos: number;
  total: number;
  duracionMs: number;
  nivel: number;
  xp: number;
  xpNivel: number;
};
