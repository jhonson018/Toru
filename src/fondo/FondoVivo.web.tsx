import { WithSkiaWeb } from '@shopify/react-native-skia/lib/module/web';

import type { IdFondo } from './pantallas';

/**
 * En web, CanvasKit tiene que existir antes de importar Skia.
 * WithSkiaWeb carga el wasm y después abre el lienzo.
 */
export function FondoVivo({ pantalla }: { pantalla: IdFondo }) {
  return (
    <WithSkiaWeb
      opts={{ locateFile: () => '/canvaskit.wasm' }}
      getComponent={() => import('./FondoCanvas')}
      componentProps={{ pantalla }}
      fallback={null}
    />
  );
}
