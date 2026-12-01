# src/data

De dónde salen las misiones, el piloto y las unidades.

- `tipos.ts` describe la forma de cada dato.
- `semilla.ts` son los datos de práctica, los de las láminas.
- `fechas.ts` formatea fechas. El reloj de la demo está fijo en el 23 nov 2026.
- `repositorio.ts` es el contrato: cargar y guardar, sin decir si hay servidor.
- `mock.ts` cumple el contrato en memoria.
- `supabase.ts` es el stub de la fase 2. No conecta y no trae claves.
- `index.ts` elige el mock. El store solo importa desde aquí.

Las pantallas no leen esta carpeta para pintar. Leen el store, y el store habla con el repositorio.
