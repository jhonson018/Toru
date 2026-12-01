# src/features/misiones

Tarjeta del carrusel, formulario y las cuentas puras (`energia`, `estimarXp`, `filtrarMisiones`).

Las cuentas no tienen pantalla ni store: así la tarjeta y el alta no pueden enseñar dos porcentajes distintos. El estado del formulario vive en el formulario. El store solo recibe la misión al desplegar o al guardar.
