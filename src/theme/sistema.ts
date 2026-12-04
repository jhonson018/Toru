import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/**
 * Lee la preferencia del sistema «reducir movimiento».
 *
 * `useEffect` corre después del primer pintado. El array vacío
 * significa «solo al montar». La función que devuelve es la limpieza:
 * React la llama al salir, para no dejar el oyente encendido.
 */
export function useReduceDelSistema(): boolean {
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    let vivo = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((valor) => {
      if (vivo) setActivo(valor);
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setActivo);
    return () => {
      vivo = false;
      sub.remove();
    };
  }, []);

  return activo;
}
