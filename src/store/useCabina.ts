import { create } from 'zustand';

import { aIso, AHORA_DEMO, fechaLocal } from '@/data/fechas';
import { repositorio } from '@/data';
import { crearCabina } from '@/data/semilla';
import type {
  Ajustes,
  BorradorMision,
  Cabina,
  Cierre,
  IdTema,
  Mision,
  Piloto,
  Ranura,
  Unidad,
} from '@/data/tipos';
import { estimarXp, validarBorrador, type ErroresBorrador } from '@/features/misiones/logica';
import { desbloqueada } from '@/features/unidades/logica';

/**
 * Estado de la cabina.
 *
 * Zustand guarda un objeto y avisa a quien lo lee cuando cambia.
 * `useCabina(s => s.misiones)` se suscribe solo a las misiones:
 * si cambia el tema, ese componente no se redibuja.
 *
 * El formulario de una misión NO vive aquí. Vive en la pantalla,
 * porque nadie más necesita las letras a medio escribir.
 * Aquí entra la misión cuando ya se despliega.
 */

type Estado = Cabina & {
  listo: boolean;
  misionActivaId: string;
  borrador: BorradorMision | null;
  ultimoCierre: Cierre | null;
  cargar: () => Promise<void>;
  elegirMision: (id: string) => void;
  guardarBorrador: (borrador: BorradorMision) => void;
  alternarObjetivo: (misionId: string, objetivoId: string) => void;
  desplegarMision: (
    borrador: BorradorMision,
  ) => { ok: true; id: string } | { ok: false; errores: ErroresBorrador };
  actualizarMision: (
    id: string,
    borrador: BorradorMision,
  ) => { ok: true } | { ok: false; errores: ErroresBorrador };
  completarMision: (id: string) => Cierre | null;
  guardarAjustes: (ajustes: Ajustes) => void;
  aplicarTema: (temaId: IdTema) => void;
  equiparUnidad: (unidadId: string) => boolean;
  aplicarVariante: (unidadId: string, ranura: Ranura, varianteId: string) => void;
};

const inicial = crearCabina();

function persistirMision(mision: Mision) {
  void repositorio.guardarMision(mision);
}

function persistirPiloto(piloto: Piloto) {
  void repositorio.guardarPiloto(piloto);
}

function persistirUnidad(unidad: Unidad) {
  void repositorio.guardarUnidad(unidad);
}

export const useCabina = create<Estado>((set, get) => ({
  ...inicial,
  listo: false,
  misionActivaId: 'm2',
  borrador: null,
  ultimoCierre: null,

  async cargar() {
    if (get().listo) return;
    const datos = await repositorio.cargar();
    set({ ...datos, listo: true });
  },

  elegirMision(id) {
    set({ misionActivaId: id });
  },

  guardarBorrador(borrador) {
    set({ borrador });
  },

  alternarObjetivo(misionId, objetivoId) {
    const mision = get().misiones.find((item) => item.id === misionId);
    if (!mision || mision.estado !== 'activa') return;
    const siguiente: Mision = {
      ...mision,
      objetivos: mision.objetivos.map((objetivo) =>
        objetivo.id === objetivoId ? { ...objetivo, hecho: !objetivo.hecho } : objetivo,
      ),
    };
    set({
      misiones: get().misiones.map((item) => (item.id === misionId ? siguiente : item)),
    });
    persistirMision(siguiente);
  },

  desplegarMision(borrador) {
    const errores = validarBorrador(borrador);
    if (Object.keys(errores).length > 0) return { ok: false, errores };
    const id = `m-${Date.now()}`;
    const mision: Mision = {
      id,
      codigo: `M-${String(get().misiones.length + 1).padStart(2, '0')}`,
      nombre: borrador.nombre.trim(),
      objetivo: borrador.objetivo.trim(),
      prioridad: borrador.prioridad,
      limite: `${borrador.fecha}T${borrador.hora}:00`,
      creadaEn: aIso(AHORA_DEMO),
      cerradaEn: null,
      notas: borrador.notas.trim(),
      xp: estimarXp(
        borrador.prioridad,
        borrador.subobjetivos.filter((item) => item.titulo.trim().length > 0).length,
      ),
      unidadId: get().piloto.unidadId,
      estado: 'activa',
      objetivos: borrador.subobjetivos
        .filter((item) => item.titulo.trim().length > 0)
        .map((item) => ({ ...item, titulo: item.titulo.trim(), hecho: false })),
    };
    set({
      misiones: [...get().misiones, mision],
      misionActivaId: id,
      borrador: null,
    });
    persistirMision(mision);
    return { ok: true, id };
  },

  actualizarMision(id, borrador) {
    const errores = validarBorrador(borrador);
    if (Object.keys(errores).length > 0) return { ok: false, errores };
    const actual = get().misiones.find((item) => item.id === id);
    if (!actual) return { ok: false, errores: { nombre: 'Esa misión ya no está.' } };
    const mision: Mision = {
      ...actual,
      nombre: borrador.nombre.trim(),
      objetivo: borrador.objetivo.trim(),
      prioridad: borrador.prioridad,
      limite: `${borrador.fecha}T${borrador.hora}:00`,
      notas: borrador.notas.trim(),
      xp: estimarXp(
        borrador.prioridad,
        borrador.subobjetivos.filter((item) => item.titulo.trim().length > 0).length,
      ),
      objetivos: borrador.subobjetivos
        .filter((item) => item.titulo.trim().length > 0)
        .map((item) => ({ ...item, titulo: item.titulo.trim() })),
    };
    set({
      misiones: get().misiones.map((item) => (item.id === id ? mision : item)),
    });
    persistirMision(mision);
    return { ok: true };
  },

  completarMision(id) {
    const mision = get().misiones.find((item) => item.id === id);
    if (!mision || mision.estado !== 'activa') return null;

    const cerrada: Mision = {
      ...mision,
      estado: 'completada',
      cerradaEn: aIso(AHORA_DEMO),
      objetivos: mision.objetivos.map((objetivo) => ({ ...objetivo, hecho: true })),
    };
    const piloto = sumarXp(get().piloto, mision.xp);
    const cierre: Cierre = {
      misionId: id,
      nombre: mision.nombre,
      xpGanada: mision.xp,
      hechos: mision.objetivos.length,
      total: mision.objetivos.length,
      duracionMs: AHORA_DEMO.getTime() - fechaLocal(mision.creadaEn).getTime(),
      nivel: piloto.nivel,
      xp: piloto.xp,
      xpNivel: piloto.xpNivel,
    };
    set({
      misiones: get().misiones.map((item) => (item.id === id ? cerrada : item)),
      piloto,
      ultimoCierre: cierre,
    });
    persistirMision(cerrada);
    persistirPiloto(piloto);
    return cierre;
  },

  guardarAjustes(ajustes) {
    set({ ajustes });
    void repositorio.guardarAjustes(ajustes, get().temaId);
  },

  aplicarTema(temaId) {
    set({ temaId });
    void repositorio.guardarAjustes(get().ajustes, temaId);
  },

  equiparUnidad(unidadId) {
    const unidad = get().unidades.find((item) => item.id === unidadId);
    if (!unidad || !desbloqueada(get().piloto.xpHangar, unidad)) return false;
    const piloto = { ...get().piloto, unidadId };
    set({ piloto });
    persistirPiloto(piloto);
    return true;
  },

  aplicarVariante(unidadId, ranura, varianteId) {
    const unidad = get().unidades.find((item) => item.id === unidadId);
    if (!unidad) return;
    const siguiente: Unidad = {
      ...unidad,
      equipo: { ...unidad.equipo, [ranura]: varianteId },
    };
    set({
      unidades: get().unidades.map((item) => (item.id === unidadId ? siguiente : item)),
    });
    persistirUnidad(siguiente);
  },
}));

/**
 * El XP del piloto y el del hangar son dos contadores.
 * Completar la misión de las etiquetas (+350) deja al piloto en 2.830
 * y empuja el hangar por encima de 3.000, que es lo que abre a Vencejo.
 */
function sumarXp(piloto: Piloto, ganado: number): Piloto {
  let xp = piloto.xp + ganado;
  let nivel = piloto.nivel;
  let xpNivel = piloto.xpNivel;
  while (xp >= xpNivel) {
    xp -= xpNivel;
    nivel += 1;
    xpNivel += 200;
  }

  let xpHangar = piloto.xpHangar + ganado;
  let nivelHangar = piloto.nivelHangar;
  let xpHangarNivel = piloto.xpHangarNivel;
  while (xpHangar >= xpHangarNivel) {
    nivelHangar += 1;
    xpHangarNivel += 400;
  }

  const racha = piloto.racha + 1;
  const dia = AHORA_DEMO.getDate();
  const dias = piloto.diasRacha.includes(dia) ? piloto.diasRacha : [...piloto.diasRacha, dia];

  return {
    ...piloto,
    xp,
    nivel,
    xpNivel,
    xpHangar,
    nivelHangar,
    xpHangarNivel,
    racha,
    mejorRacha: Math.max(piloto.mejorRacha, racha),
    completadas: piloto.completadas + 1,
    diasRacha: dias,
  };
}
