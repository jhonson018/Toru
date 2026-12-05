import { PantallaBase } from '../../src/componentes/PantallaBase';

export default function Perfil() {
  return (
    <PantallaBase
      fondo="perfil"
      activa="perfil"
      varianteCabecera="pantalla"
      titulo="PERFIL"
      kicker="PILOTO · LÍNEA YJ"
      nota="EL PERFIL SE CONSTRUYE EN LA FASE 4. EL CATÁLOGO DE PIEZAS ESTÁ EN /dev/catalogo."
    />
  );
}
