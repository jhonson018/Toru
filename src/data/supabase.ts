import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import type { RepositorioToru } from '@/data/repositorio';
import type { Ajustes, Cabina, IdTema, Mision, Piloto, Unidad } from '@/data/tipos';

/**
 * Fase 2. Este archivo no habla con un servidor todavía.
 *
 * `crearClienteSupabase` solo construye el cliente si el `.env` tiene
 * valores de verdad. Con los de `.env.example` devuelve null y la app
 * sigue en el mock. No hay claves reales en el repositorio.
 *
 * El mapa de tablas está en `legacy/supabase`: la app del 23 de noviembre
 * ya tenía SQL (perfiles, equipos, misiones). Sirve de referencia, no
 * está conectado a estas pantallas.
 */

const URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const CLAVE = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export function supabaseConfigurado(): boolean {
  if (!URL || !CLAVE) return false;
  if (URL.includes('TU_PROYECTO')) return false;
  if (CLAVE.includes('tu-clave')) return false;
  return true;
}

export function crearClienteSupabase(): SupabaseClient | null {
  if (!supabaseConfigurado() || !URL || !CLAVE) return null;
  return createClient(URL, CLAVE);
}

function pendiente(): Promise<never> {
  return Promise.reject(
    new Error(
      'Supabase es la fase 2. El cliente está creado como stub y todavía no lee tablas. Sigue en src/data/mock.ts, o implementa este método cuando toque.',
    ),
  );
}

export const repositorioSupabase: RepositorioToru = {
  cargar(): Promise<Cabina> {
    return pendiente();
  },
  guardarMision(_mision: Mision): Promise<void> {
    return pendiente();
  },
  guardarPiloto(_piloto: Piloto): Promise<void> {
    return pendiente();
  },
  guardarAjustes(_ajustes: Ajustes, _temaId: IdTema): Promise<void> {
    return pendiente();
  },
  guardarUnidad(_unidad: Unidad): Promise<void> {
    return pendiente();
  },
};
