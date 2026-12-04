# src/store

`useCabina` es el estado compartido: piloto, misiones, unidades, ajustes y tema.

Léelo con un selector, `useCabina((estado) => estado.piloto)`, para no redibujar la pantalla cuando cambia otra cosa.

Las funciones (`desplegarMision`, `completarMision`, `aplicarVariante`…) actualizan ese estado y avisan al repositorio. La pantalla no llama al mock directamente.

Lo que solo le importa a una pantalla (el texto a medio escribir, el paso del ensamble, la pieza en vista previa) no va aquí.
