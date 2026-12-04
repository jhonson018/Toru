import { repositorioMock } from '@/data/mock';
import type { RepositorioToru } from '@/data/repositorio';

/**
 * El store importa `repositorio` desde aquí y desde ningún otro sitio.
 * Cambiar de mock a Supabase es cambiar esta línea, no las pantallas.
 */
export const repositorio: RepositorioToru = repositorioMock;

export type { RepositorioToru } from '@/data/repositorio';
