# Checklist · fase 1

Marca cada casilla cuando la veas en el código o en el navegador. Esto no cubre las pantallas completas: eso es de las fases 2 a 4.

## Proyecto

- [ ] `npm run typecheck` termina sin errores.
- [ ] `npm run lint` termina sin errores.
- [ ] `npx expo start -c` y la tecla `w` abren la app en el navegador, directo en INICIO.
- [ ] No hay ruta de login.

## Temas

- [ ] Los 6 temas usan los hex de la spec (VISOR, HIELO, ÁMBAR, OLIVA, VIOLETA, ORO).
- [ ] En `/dev/catalogo` se puede cambiar de tema y el fondo, los bordes y los textos cambian.
- [ ] «Reducir efectos» deja el fondo quieto: sin polvo, sin barrido, sin deriva de estrellas, sin scroll del código, sin LEDs y con el túnel en φ = 0.
- [ ] Alto contraste deja el fondo en negro plano.

## Fondo

- [ ] Se ve la matriz de puntos (los 672 cuadrados del SVG, no una rejilla inventada).
- [ ] En VISOR se ven el planeta (nubes, terminador, aros), la luna y la colonia.
- [ ] Las estrellas salen de las coordenadas del SVG.
- [ ] La columna de la izquierda tiene las 71 líneas hex de esa pantalla.
- [ ] Se ven la cinta de la derecha y los 7 trazos del pie.
- [ ] En Inicio con VISOR se ve el túnel de anillos. En Misiones, Hangar y Perfil no hay túnel.

## Piezas

- [ ] Panel, botón, tecla, cabecera, barra de progreso, barra de energía y barra de pestañas.
- [ ] Pulsado: la pieza baja 1 pt a la derecha y 1 pt abajo, se apaga el brillo y al soltar vuelve en 80 ms.
- [ ] Deshabilitado: opacidad 0,70, borde tenue, no reacciona al toque y no dispara háptica ni sonido.
- [ ] La barra dice INICIO · MISIONES · HANGAR · PERFIL. No dice OBJETIVOS.
- [ ] La cabecera de Inicio dice «PILOTO // UNIDAD 07» y «YJ-07 HALCÓN».

## Fuera de esta fase (no las marques)

- [ ] Tarjetas de misión, carrusel, hangar con las 10 unidades, editor de 11 teclas, perfil, ajustes.
- [ ] Ensamble de 21 piezas.
- [ ] Glitch de transición.
- [ ] Diseños de Inicio distintos al de VISOR (la hoja de HIELO, las tarjetas de ÁMBAR, etc.). El fondo de esos temas sí entra en la fase 1; el layout de la pantalla, no.
