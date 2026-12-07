import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { create } from 'zustand';

import { TEMAS, type IdTema, type Tema } from './temas';

/**
 * El tema y «reducir efectos» viven aquí.
 * La clave de almacenamiento de los ajustes no está definida en v16:
 * en esta fase el valor dura lo que dure la sesión. La persistencia llega con Ajustes.
 */
type Tienda = {
  temaId: IdTema;
  reducirEfectos: boolean;
  /** Alto contraste (pantalla 11): apaga el fondo animado. Apagado por defecto. */
  altoContraste: boolean;
  elegirTema: (id: IdTema) => void;
  ponerReducirEfectos: (valor: boolean) => void;
  ponerAltoContraste: (valor: boolean) => void;
};

export const useTienda = create<Tienda>((set) => ({
  temaId: 'visor',
  reducirEfectos: false,
  altoContraste: false,
  elegirTema: (temaId) => set({ temaId }),
  ponerReducirEfectos: (reducirEfectos) => set({ reducirEfectos }),
  ponerAltoContraste: (altoContraste) => set({ altoContraste }),
}));

export function useTema(): Tema {
  const id = useTienda((s) => s.temaId);
  return TEMAS[id];
}

/** El ajuste del sistema también congela el fondo, igual que el interruptor de la app. */
export function useReduceSistema(): boolean {
  const [activo, setActivo] = useState(false);
  useEffect(() => {
    let vivo = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((valor) => {
        if (vivo) setActivo(valor);
      })
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setActivo);
    return () => {
      vivo = false;
      sub.remove();
    };
  }, []);
  return activo;
}

export function useFondoQuieto(): boolean {
  const manual = useTienda((s) => s.reducirEfectos);
  const sistema = useReduceSistema();
  return manual || sistema;
}
