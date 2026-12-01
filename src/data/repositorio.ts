import type { Ajustes, Cabina, IdTema, Mision, Piloto, Unidad } from '@/data/tipos';

/**
 * Contrato de los datos.
 *
 * Una interfaz aquí es una promesa: «quien sea el almacén, sabe hacer esto».
 * Hoy la cumple el mock. En la fase 2 la cumplirá Supabase.
 * El store llama a estos métodos y no pregunta cuál de los dos está detrás.
 *
 * No hay un método por cada campo. Guardar la misión entera basta:
 * si añades un campo a `Mision`, viaja solo dentro del objeto.
 */
export interface RepositorioToru {
  cargar(): Promise<Cabina>;
  guardarMision(mision: Mision): Promise<void>;
  guardarPiloto(piloto: Piloto): Promise<void>;
  guardarAjustes(ajustes: Ajustes, temaId: IdTema): Promise<void>;
  guardarUnidad(unidad: Unidad): Promise<void>;
}
