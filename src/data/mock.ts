import type { RepositorioToru } from '@/data/repositorio';
import { crearCabina } from '@/data/semilla';
import type { Ajustes, Cabina, IdTema, Mision, Piloto, Unidad } from '@/data/tipos';

/**
 * Almacén en memoria.
 *
 * Imita a un servidor pequeño: guarda su propia copia y devuelve otra,
 * para que la pantalla no pueda cambiar los datos «por debajo».
 * Al recargar la página esta copia vuelve a nacer de la semilla.
 * Eso es a propósito: todavía no hay base de datos.
 */

function clonar<T>(valor: T): T {
  return JSON.parse(JSON.stringify(valor)) as T;
}

let memoria: Cabina = crearCabina();

export const repositorioMock: RepositorioToru = {
  async cargar() {
    return clonar(memoria);
  },

  async guardarMision(mision: Mision) {
    const copia = clonar(mision);
    const existe = memoria.misiones.some((item) => item.id === copia.id);
    memoria = {
      ...memoria,
      misiones: existe
        ? memoria.misiones.map((item) => (item.id === copia.id ? copia : item))
        : [...memoria.misiones, copia],
    };
  },

  async guardarPiloto(piloto: Piloto) {
    memoria = { ...memoria, piloto: clonar(piloto) };
  },

  async guardarAjustes(ajustes: Ajustes, temaId: IdTema) {
    memoria = { ...memoria, ajustes: clonar(ajustes), temaId };
  },

  async guardarUnidad(unidad: Unidad) {
    memoria = {
      ...memoria,
      unidades: memoria.unidades.map((item) => (item.id === unidad.id ? clonar(unidad) : item)),
    };
  },
};
