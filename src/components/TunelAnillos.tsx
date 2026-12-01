/**
 * Hueco del túnel de anillos.
 *
 * La especificación (`docs/especificaciones/FONDOS_ANIMADOS.md`) pide
 * diez anillos que avanzan hacia la cámara en un bucle de 5 segundos.
 * Dibujarlos bien es trabajo de Skia (un lienzo 2D) o de Rive (un
 * artboard con una timeline). Hoy el componente no pinta nada: es el
 * sitio donde enchufarlo, sin mover las pantallas de alrededor.
 *
 * Cuando exista:
 * - léelo detrás del mecha en Inicio, misión completada, unidad y editor;
 * - si `reducirEfectos` es true, deja los anillos quietos en la fase 0.
 */
export function TunelAnillos({ reducirEfectos = false }: { reducirEfectos?: boolean }) {
  void reducirEfectos;
  return null;
}
