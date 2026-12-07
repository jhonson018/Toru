import { PantallaBase } from '../../src/componentes/PantallaBase';

export default function Misiones() {
  return (
    <PantallaBase
      fondo="misiones"
      activa="misiones"
      varianteCabecera="pantalla"
      titulo="MISIONES"
      kicker="DESLIZA PARA CAMBIAR DE MISIÓN"
      contador="02 / 05"
      nota="LAS MISIONES SE CONSTRUYEN EN LA FASE 2."
    />
  );
}
