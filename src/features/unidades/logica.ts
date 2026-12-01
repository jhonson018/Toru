import type { PiezaHangar } from '@/hangar/tipos';
import type { Ranura, Unidad, VariantePieza } from '@/data/tipos';

export type CambioPieza = { ranura: Ranura; varianteId: string };

export function desbloqueada(xpHangar: number, unidad: Unidad): boolean {
  return xpHangar >= unidad.xpRequerida;
}

export function progresoDesbloqueo(xpHangar: number, unidad: Unidad): number {
  if (unidad.xpRequerida <= 0) return 1;
  return Math.max(0, Math.min(1, xpHangar / unidad.xpRequerida));
}

export function varianteEquipada(
  unidad: Unidad,
  variantes: VariantePieza[],
  ranura: Ranura,
  cambio?: CambioPieza,
): VariantePieza | undefined {
  const id = cambio && cambio.ranura === ranura ? cambio.varianteId : unidad.equipo[ranura];
  return variantes.find((variante) => variante.id === id);
}

export function sumaEquipo(unidad: Unidad, variantes: VariantePieza[], cambio?: CambioPieza) {
  const totales = { blindaje: 0, movilidad: 0, poder: 0 };
  (Object.keys(unidad.equipo) as Ranura[]).forEach((ranura) => {
    const variante = varianteEquipada(unidad, variantes, ranura, cambio);
    if (!variante) return;
    totales.blindaje += variante.blindaje;
    totales.movilidad += variante.movilidad;
    totales.poder += variante.poder;
  });
  return totales;
}

/**
 * Traduce la unidad al contrato de `HangarView`.
 * Aquí se decide, a propósito, NO pasar el color del tema.
 */
export function vistaHangar(unidad: Unidad, variantes: VariantePieza[], cambio?: CambioPieza) {
  const parts: PiezaHangar[] = (Object.keys(unidad.equipo) as Ranura[]).map((ranura) => {
    const variante = varianteEquipada(unidad, variantes, ranura, cambio);
    return {
      id: variante?.id ?? `${unidad.id}-${ranura}`,
      ranura,
      nombre: variante?.nombre ?? ranura,
      color: variante?.color ?? unidad.principal,
      colorSecundario: variante?.colorSecundario ?? unidad.secundario,
      forma: variante?.forma ?? 'serie',
    };
  });

  return {
    unitId: unidad.id,
    parts,
    themeColor: unidad.acento,
    complexion: unidad.complexion,
  };
}
