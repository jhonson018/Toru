/**
 * Fechas de la cabina de práctica.
 *
 * El reloj está clavado en el 23 de noviembre de 2026, la tarde de las láminas.
 * Así «T-02D 03H» no cambia cada vez que abres el proyecto.
 * Cuando quieras el reloj de verdad, cambia `AHORA_DEMO` por `new Date()`.
 */

export const AHORA_DEMO = new Date(2026, 10, 23, 15, 0, 0);

const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const DIAS = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];

/** `2026-11-25T18:00:00` → Date en hora local, sin sorpresas de zona UTC. */
export function fechaLocal(iso: string): Date {
  const [fecha, hora = '00:00:00'] = iso.split('T');
  const [anio, mes, dia] = fecha.split('-').map(Number);
  const [hh, mm] = hora.split(':').map(Number);
  return new Date(anio, (mes ?? 1) - 1, dia, hh ?? 0, mm ?? 0, 0, 0);
}

export function aIso(fecha: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${p(fecha.getMonth() + 1)}-${p(fecha.getDate())}T${p(fecha.getHours())}:${p(fecha.getMinutes())}:00`;
}

export function formatoLimite(iso: string): string {
  const fecha = fechaLocal(iso);
  const dia = String(fecha.getDate()).padStart(2, '0');
  const hora = String(fecha.getHours()).padStart(2, '0');
  const min = String(fecha.getMinutes()).padStart(2, '0');
  return `${dia} ${MESES[fecha.getMonth()]} · ${hora}:${min}`;
}

export function formatoCabecera(fecha: Date): string {
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${DIAS[fecha.getDay()]} ${dia} ${MESES[fecha.getMonth()]} ${fecha.getFullYear()}`;
}

export function mismoDia(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function enSieteDias(limite: Date, ahora: Date): boolean {
  const diff = limite.getTime() - ahora.getTime();
  return diff >= -12 * 3600 * 1000 && diff <= 7 * 24 * 3600 * 1000;
}

/** Cuenta atrás corta: `T-02D 03H`. Si ya venció, el signo pasa a `+`. */
export function restante(iso: string, ahora: Date): string {
  const ms = fechaLocal(iso).getTime() - ahora.getTime();
  const signo = ms >= 0 ? '-' : '+';
  const abs = Math.abs(ms);
  const dias = Math.floor(abs / 86400000);
  const horas = Math.floor((abs % 86400000) / 3600000);
  return `T${signo}${String(dias).padStart(2, '0')}D ${String(horas).padStart(2, '0')}H`;
}

export function formatoDuracion(ms: number): string {
  const horas = Math.max(0, Math.round(ms / 3600000));
  const dias = Math.floor(horas / 24);
  return `${dias}D ${String(horas % 24).padStart(2, '0')}H`;
}

/** 2480 → `2.480`. El punto es el de las láminas, no depende del idioma del sistema. */
export function numero(valor: number): string {
  return Math.round(valor)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
