import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/**
 * Fase del bucle de 5 segundos.
 *
 * φ va de 0 a 1 y vuelve a empezar. Todas las curvas del fondo
 * (rejilla, estrellas, túnel, LEDs) leen este mismo número,
 * así el último fotograma empalma con el primero.
 *
 * El reloj es requestAnimationFrame, no un setInterval: el navegador
 * lo pausa cuando la pestaña no se ve.
 */

const ContextoFase = createContext(0);

export function usePhi(): number {
  return useContext(ContextoFase);
}

type Props = {
  reducir: boolean;
  fps: number;
  children: ReactNode;
};

export function ProveedorFase({ reducir, fps, children }: Props) {
  const [phi, setPhi] = useState(0);

  useEffect(() => {
    let marco = 0;
    let ultimo = 0;
    const inicio = performance.now();
    const paso = 1000 / fps;

    const tick = (ahora: number) => {
      if (ahora - ultimo >= paso) {
        ultimo = ahora;
        const t = (ahora - inicio) / 1000;
        setPhi((t % 5) / 5);
      }
      marco = requestAnimationFrame(tick);
    };

    marco = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(marco);
  }, [fps, reducir]);

  return <ContextoFase.Provider value={phi}>{children}</ContextoFase.Provider>;
}
