import type {
  Ajustes,
  Arma,
  Cabina,
  FormaPieza,
  Mision,
  Objetivo,
  Ranura,
  Unidad,
  VariantePieza,
} from '@/data/tipos';

/**
 * Datos de práctica, escritos a mano para que puedas leerlos.
 * `crearCabina()` devuelve copias nuevas cada vez. Si dos sitios
 * compartieran el mismo objeto, un cambio en la pantalla alteraría
 * la semilla y el bug sería difícil de ver.
 */

const RANURA_IDS: Ranura[] = [
  'cabeza',
  'pecho',
  'hombroIzq',
  'hombroDer',
  'brazos',
  'mochila',
  'cintura',
  'piernas',
  'armas',
  'escudo',
];

type Ficha = {
  id: string;
  codigo: string;
  nombre: string;
  modelo: string;
  nivel: number;
  poder: number;
  xpRequerida: number;
  bahia: string;
  principal: string;
  secundario: string;
  acento: string;
  complexion: Unidad['complexion'];
  arma: FormaPieza;
};

const FICHAS: Ficha[] = [
  [
    'halcon',
    'YJ-07',
    'HALCÓN',
    'T-01',
    1,
    1240,
    0,
    'BAH-07',
    '#E8EEF4',
    '#3C6FE0',
    '#F0B429',
    'medio',
    'rifle',
  ],
  [
    'vencejo',
    'YJ-11',
    'VENCEJO',
    'T-02',
    2,
    1380,
    3000,
    'BAH-02',
    '#F4F7FB',
    '#E45B8A',
    '#7FD8FF',
    'ligero',
    'rifle',
  ],
  [
    'coral',
    'YJ-12',
    'CORAL',
    'T-03',
    3,
    1520,
    3400,
    'BAH-03',
    '#F6C7B0',
    '#E06A4F',
    '#FF8A5B',
    'medio',
    'bullpup',
  ],
  [
    'cefiro',
    'YJ-13',
    'CÉFIRO',
    'T-04',
    4,
    1650,
    3800,
    'BAH-04',
    '#F7FBFF',
    '#7EC8F0',
    '#E8F6FF',
    'ligero',
    'rifle',
  ],
  [
    'baluarte',
    'YJ-14',
    'BALUARTE',
    'T-05',
    5,
    1810,
    4200,
    'BAH-05',
    '#C4B48A',
    '#6E7A45',
    '#D9C07A',
    'pesado',
    'carabina',
  ],
  [
    'umbra',
    'YJ-15',
    'UMBRA',
    'T-06',
    6,
    1960,
    4600,
    'BAH-06',
    '#8E93A3',
    '#6E63C5',
    '#B7A6FF',
    'medio',
    'precision',
  ],
  [
    'carmesi',
    'YJ-16',
    'CARMESÍ',
    'T-07',
    7,
    2120,
    5000,
    'BAH-08',
    '#C43B4B',
    '#3A1218',
    '#FF6B6B',
    'pesado',
    'doble',
  ],
  [
    'prisma',
    'YJ-17',
    'PRISMA',
    'T-08',
    8,
    2280,
    5400,
    'BAH-09',
    '#F3E9FF',
    '#8B6CFF',
    '#D8C6FF',
    'medio',
    'rifle',
  ],
  [
    'solaris',
    'YJ-18',
    'SOLARIS',
    'T-09',
    9,
    2450,
    5800,
    'BAH-10',
    '#FFF4D2',
    '#E0A322',
    '#FFE08A',
    'medio',
    'lente',
  ],
  [
    'enjambre',
    'YJ-19',
    'ENJAMBRE',
    'T-10',
    10,
    2630,
    6200,
    'BAH-11',
    '#D5E38A',
    '#3E6B4F',
    '#F0C14A',
    'medio',
    'haz',
  ],
].map(
  ([
    id,
    codigo,
    nombre,
    modelo,
    nivel,
    poder,
    xpRequerida,
    bahia,
    principal,
    secundario,
    acento,
    complexion,
    arma,
  ]) =>
    ({
      id,
      codigo,
      nombre,
      modelo,
      nivel,
      poder,
      xpRequerida,
      bahia,
      principal,
      secundario,
      acento,
      complexion,
      arma,
    }) as Ficha,
);

function variantesDe(ficha: Ficha): { variantes: VariantePieza[]; equipo: Record<Ranura, string> } {
  const equipo = {} as Record<Ranura, string>;
  const variantes: VariantePieza[] = [];
  const poderBase = Math.round(ficha.poder / RANURA_IDS.length);

  RANURA_IDS.forEach((ranura, indice) => {
    const baseId = `${ficha.id}-${ranura}-serie`;
    equipo[ranura] = baseId;
    const movBase = indice < 6 ? 7 : 6;
    variantes.push({
      id: baseId,
      unidadId: ficha.id,
      ranura,
      codigo: `S-${String(indice + 1).padStart(2, '0')}`,
      nombre: 'De serie',
      color: indice % 2 === 0 ? ficha.principal : ficha.secundario,
      colorSecundario: ficha.acento,
      forma: ranura === 'armas' ? ficha.arma : ranura === 'escudo' ? 'escudo' : 'serie',
      blindaje: 10,
      movilidad: movBase,
      poder: poderBase,
    });
    variantes.push({
      id: `${ficha.id}-${ranura}-refuerzo`,
      unidadId: ficha.id,
      ranura,
      codigo: `R-${String(indice + 1).padStart(2, '0')}`,
      nombre: 'Refuerzo',
      color: ficha.acento,
      colorSecundario: ficha.secundario,
      forma: ranura === 'armas' ? ficha.arma : ranura === 'escudo' ? 'escudo' : 'serie',
      blindaje: 14,
      movilidad: Math.max(1, movBase - 2),
      poder: poderBase + 8,
    });
  });

  if (ficha.id !== 'halcon') {
    return { variantes, equipo };
  }

  // El hombro derecho del Halcón tiene las tres piezas de la lámina del editor.
  const resto = variantes.filter((v) => v.ranura !== 'hombroDer');
  const poderHombro = poderBase;
  const trio: VariantePieza[] = [
    {
      id: 'halcon-hombroDer-h06',
      unidadId: 'halcon',
      ranura: 'hombroDer',
      codigo: 'H-06',
      nombre: 'HALCÓN',
      color: ficha.principal,
      colorSecundario: ficha.acento,
      forma: 'serie',
      blindaje: 10,
      movilidad: 7,
      poder: poderHombro,
    },
    {
      id: 'halcon-hombroDer-pluma',
      unidadId: 'halcon',
      ranura: 'hombroDer',
      codigo: 'H-06B',
      nombre: 'PLUMA PESADA',
      color: '#2A4E9A',
      colorSecundario: ficha.acento,
      forma: 'serie',
      blindaje: 22,
      movilidad: 1,
      poder: poderHombro + 40,
    },
    {
      id: 'halcon-hombroDer-aleron',
      unidadId: 'halcon',
      ranura: 'hombroDer',
      codigo: 'H-06C',
      nombre: 'ALERÓN',
      color: ficha.acento,
      colorSecundario: ficha.principal,
      forma: 'serie',
      blindaje: 6,
      movilidad: 16,
      poder: poderHombro + 8,
    },
  ];
  equipo.hombroDer = trio[0].id;
  return { variantes: [...resto, ...trio], equipo };
}

function objetivo(id: string, titulo: string, hecho: boolean): Objetivo {
  return { id, titulo, hecho };
}

function misiones(): Mision[] {
  return [
    {
      id: 'm1',
      codigo: 'M-01',
      nombre: 'Portafolio web',
      objetivo: 'Cerrar la portada y dos casos para la revisión del viernes.',
      prioridad: 'media',
      limite: '2026-11-28T18:00:00',
      creadaEn: '2026-11-20T11:00:00',
      cerradaEn: null,
      notas: 'Falta la página de contacto. El resto ya está en borrador.',
      xp: 220,
      unidadId: 'halcon',
      estado: 'activa',
      objetivos: [
        objetivo('m1-a', 'Elegir los dos casos', true),
        objetivo('m1-b', 'Reescribir la portada', true),
        objetivo('m1-c', 'Probar el formulario', false),
        objetivo('m1-d', 'Revisar en el móvil', false),
        objetivo('m1-e', 'Enviar el enlace', false),
      ],
    },
    {
      id: 'm2',
      codigo: 'M-02',
      nombre: 'Entregar etiquetas Edén Botánico',
      objetivo: 'Exportar las 9 etiquetas finales en PNG y SVG para impresión.',
      prioridad: 'alta',
      limite: '2026-11-25T18:00:00',
      creadaEn: '2026-11-19T09:00:00',
      cerradaEn: null,
      notas: 'Confirmar con Mery el peso neto antes de imprimir. Papel adhesivo mate.',
      xp: 350,
      unidadId: 'halcon',
      estado: 'activa',
      objetivos: [
        objetivo('m2-a', 'Estructura base de etiqueta', true),
        objetivo('m2-b', 'Ilustraciones de ingredientes', true),
        objetivo('m2-c', 'Mayúsculas en nombres', true),
        objetivo('m2-d', 'Sábila en jabón para piel grasa', true),
        objetivo('m2-e', 'Revisión final de textos', true),
        objetivo('m2-f', 'Exportar PNG para impresión', true),
        objetivo('m2-g', 'Exportar SVG editables', false),
        objetivo('m2-h', 'Enviar a Mery para aprobación', false),
        objetivo('m2-i', 'Imprimir pruebas de color', false),
      ],
    },
    {
      id: 'm3',
      codigo: 'M-03',
      nombre: 'Rediseño de logo',
      objetivo: 'Presentar 3 propuestas de isotipo y paleta de color al cliente.',
      prioridad: 'media',
      limite: '2026-11-30T10:00:00',
      creadaEn: '2026-11-18T16:00:00',
      cerradaEn: null,
      notas: 'La propuesta 2 es la favorita del equipo. Falta el PDF.',
      xp: 250,
      unidadId: 'halcon',
      estado: 'activa',
      objetivos: [
        objetivo('m3-a', 'Investigar referencias del cliente', true),
        objetivo('m3-b', 'Bocetos de isotipo (3 rutas)', false),
        objetivo('m3-c', 'Preparar presentación en PDF', false),
      ],
    },
    {
      id: 'm4',
      codigo: 'M-04',
      nombre: 'Fondo app hangar',
      objetivo: 'Entregar versiones móvil y escritorio con overlay.',
      prioridad: 'baja',
      limite: '2026-12-02T17:00:00',
      creadaEn: '2026-11-21T10:00:00',
      cerradaEn: null,
      notas: 'El sensor de la grúa marca un pico al mediodía. Anotarlo.',
      xp: 180,
      unidadId: 'halcon',
      estado: 'activa',
      objetivos: [
        objetivo('m4-a', 'Leer el registro de ayer', true),
        objetivo('m4-b', 'Ajustar el umbral', false),
        objetivo('m4-c', 'Repetir la prueba de la grúa', false),
        objetivo('m4-d', 'Archivar el parte', false),
      ],
    },
    {
      id: 'm5',
      codigo: 'M-05',
      nombre: 'Brief cafetería',
      objetivo: 'Reunión y moodboard de identidad visual.',
      prioridad: 'baja',
      limite: '2026-12-04T09:00:00',
      creadaEn: '2026-11-23T08:00:00',
      cerradaEn: null,
      notas: 'Incluir el ensayo de enlace. Sin opiniones, solo cifras.',
      xp: 210,
      unidadId: 'halcon',
      estado: 'activa',
      objetivos: [
        objetivo('m5-a', 'Reunir los partes diarios', false),
        objetivo('m5-b', 'Sumar horas de bahía', false),
        objetivo('m5-c', 'Enviar el informe', false),
      ],
    },
  ];
}

const NOTAS_ARMA: [string, string, string, number, string][] = [
  [
    'halcon',
    'Carabina de bahía',
    'Rifle corto',
    42,
    'El arma de serie del Halcón. Corta y estable.',
  ],
  ['halcon', 'Lanza de servicio', 'Asta', 36, 'Alcance medio dentro del hangar.'],
  ['vencejo', 'Aguja ligera', 'Rifle corto', 28, 'Pesa poco para no frenar al Vencejo.'],
  ['vencejo', 'Dardo de ensayo', 'Asta', 22, 'Solo marca el blanco, no lo rompe.'],
  [
    'coral',
    'Bullpup de bahía',
    'Bullpup',
    40,
    'El cargador va detrás del gatillo. Caben en un pasillo.',
  ],
  ['coral', 'Cuchillo de coral', 'Filo', 18, 'Reserva, cuando el bullpup no entra.'],
  [
    'cefiro',
    'Carabina de brisa',
    'Rifle corto',
    30,
    'Cañón fino. La unidad es ligera y el arma también.',
  ],
  ['cefiro', 'Ancla de cable', 'Cable', 16, 'Para fijarse a una estructura, no para disparar.'],
  ['baluarte', 'Carabina escudada', 'Carabina', 48, 'El escudo y el cañón salen del mismo bloque.'],
  ['baluarte', 'Mazo de muelle', 'Impacto', 34, 'Para puertas, no para puntería.'],
  ['umbra', 'Rifle de precisión', 'Precisión', 52, 'Largo. Pide que la unidad esté quieta.'],
  ['umbra', 'Pistola de reserva', 'Corto', 20, 'Si el rifle no cabe en la sala.'],
  ['carmesi', 'Doble cañón', 'Doble cañón', 56, 'Dos tubos y un tambor. Mucha masa.'],
  ['carmesi', 'Hacha de abordaje', 'Filo', 30, 'Corta cables y cierres.'],
  ['prisma', 'Rifle de prismas', 'Rifle', 44, 'Parte el haz en tres. Más luz que impacto.'],
  ['prisma', 'Linterna de señal', 'Luz', 8, 'No es un arma. Sirve para marcar la zona.'],
  ['solaris', 'Rifle de lente solar', 'Lente', 50, 'Concentra luz. No lleva munición sólida.'],
  ['solaris', 'Espejo de mano', 'Lente', 12, 'Desvía el haz del rifle principal.'],
  ['enjambre', 'Cañón de haz', 'Haz', 58, 'Un solo tubo ancho. Tarda en cargar.'],
  ['enjambre', 'Nodriza de drones', 'Enjambre', 33, 'Suelta tres drones de marcar, no de romper.'],
];

function armas(): Arma[] {
  return NOTAS_ARMA.map(([unidadId, nombre, tipo, poder, nota], indice) => ({
    id: `arma-${indice + 1}`,
    unidadId,
    nombre,
    tipo,
    poder,
    nota,
  }));
}

const AJUSTES_INICIALES: Ajustes = {
  // La lámina de ajustes enseña el control al 120 %.
  // El valor de arranque es 100 % para que el resto de pantallas quepa como en el diseño.
  // La lámina 11 pinta «texto grande» y «reducir efectos» en ON.
  // Arrancar así apagaría las animaciones del resto de láminas, que son
  // el diseño con efectos. El interruptor existe y se guarda; el arranque
  // deja los efectos visibles. La escala 1,2 es el 120 % del slider.
  textoGrande: false,
  escalaTexto: 1.2,
  altoContraste: false,
  reducirEfectos: false,
  lectorPantalla: true,
  vibracion: true,
  intensidad: 0.45,
  sonidos: true,
  volumen: 0.7,
};

export function crearCabina(): Cabina {
  const variantes: VariantePieza[] = [];
  const unidades: Unidad[] = FICHAS.map((ficha) => {
    const hecho = variantesDe(ficha);
    variantes.push(...hecho.variantes);
    return {
      id: ficha.id,
      codigo: ficha.codigo,
      nombre: ficha.nombre,
      modelo: ficha.modelo,
      nivel: ficha.nivel,
      poder: ficha.poder,
      xpRequerida: ficha.xpRequerida,
      bahia: ficha.bahia,
      principal: ficha.principal,
      secundario: ficha.secundario,
      acento: ficha.acento,
      complexion: ficha.complexion,
      arma: ficha.arma,
      equipo: hecho.equipo,
    };
  });

  return {
    piloto: {
      id: 'piloto-yassett',
      nombre: 'Yassett J.',
      indicativo: 'YJ-07',
      apodo: 'HALCÓN',
      rango: 'Teniente',
      nivel: 8,
      xp: 2480,
      xpNivel: 3000,
      racha: 5,
      mejorRacha: 6,
      completadas: 12,
      aTiempo: 0.96,
      xpHangar: 2830,
      xpHangarNivel: 3000,
      nivelHangar: 2,
      unidadId: 'halcon',
      diasRacha: [2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23],
      reactor: 98,
      sensoresOk: true,
      enlaceMs: 4,
    },
    misiones: misiones(),
    unidades,
    variantes,
    armas: armas(),
    ajustes: AJUSTES_INICIALES,
    temaId: 'visor',
  };
}
