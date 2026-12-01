import { createContext, useContext, useMemo, type ReactNode } from 'react';

import type { Ajustes, IdTema } from '@/data/tipos';
import { construirTema, type Tema } from '@/theme/temas';

/**
 * El tema viaja por contexto: un valor que los hijos leen sin pasarlo
 * prop por prop en cada pantalla.
 *
 * Este componente no conoce el store. Quien lo usa le pasa `temaId` y
 * `ajustes` como props. Así la pantalla de Ajustes puede envolver solo
 * su vista previa con un borrador, sin guardar todavía.
 */

const ContextoTema = createContext<Tema | null>(null);

type Props = {
  temaId: IdTema;
  ajustes: Ajustes;
  sistemaReduce: boolean;
  children: ReactNode;
};

export function TemaProvider({ temaId, ajustes, sistemaReduce, children }: Props) {
  // Sin useMemo, cada render crearía un objeto nuevo y todas las
  // pantallas se redibujarían aunque el tema no hubiera cambiado.
  const tema = useMemo(
    () => construirTema(temaId, ajustes, sistemaReduce),
    [temaId, ajustes, sistemaReduce],
  );

  return <ContextoTema.Provider value={tema}>{children}</ContextoTema.Provider>;
}

export function useTema(): Tema {
  const tema = useContext(ContextoTema);
  if (!tema) {
    throw new Error('useTema tiene que usarse dentro de TemaProvider.');
  }
  return tema;
}
