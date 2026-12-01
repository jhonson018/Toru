# src/hangar

El visor 3D, aislado del resto de la app.

Las pantallas importan `HangarView` y nada más de esta carpeta. No importan Three.js.

## Props

- `unitId`: qué unidad es. El visor no la busca en el store.
- `parts`: piezas con su color. Ese color es de la unidad.
- `themeColor`: el acento de la unidad (visera y luz). No es el color del tema de la interfaz.
- `onPartPress(partId)` y `onReady()`: los callbacks.
- `reducirEfectos`, `interactivo`, `altura` y `complexion` son opcionales.

El tema de las pantallas no llega aquí. Quien arma las props es `vistaHangar` en `src/features/unidades/logica.ts`, y solo lee la unidad.

## Web y teléfono

`LienzoHangar.tsx` usa `@react-three/fiber` y drei (OrbitControls, ContactShadows, RoundedBox). Es el archivo de web.

`LienzoHangar.native.tsx` usa `@react-three/fiber/native`, que por debajo abre un `expo-gl`. Expo Go puede mostrarlo. El mecha gira solo. En web, drei deja arrastrarlo.

El mecha es de cajas a propósito: se lee en `Mecha.tsx` y no copia el diseño de ninguna serie.

## Cambiar el muñeco por un GLB

1. Deja el archivo en `assets/modelos/unidad.glb` (Metro ya acepta `.glb`).
2. Dentro de `Escena`, sustituye `<Mecha />` por un componente que use `useGLTF` de drei.
3. No cambies las props de `HangarView`. Las pantallas siguen igual.

## Cambiar el visor por Unity

Unity no entra en Expo Go. Hace falta un development build.

1. Sustituye `LienzoHangar.tsx` por uno que use `react-unity-webgl`. Crea el contexto con tu build y monta `<Unity />`.
2. Cuando cambien `parts` o `themeColor`, manda el JSON al juego:

```tsx
sendMessage('PuenteToru', 'AplicarPiezas', JSON.stringify({ unitId, parts, themeColor }));
```

3. En el teléfono, sustituye `LienzoHangar.native.tsx` por la vista de `@azesmway/react-native-unity`. Es el mismo puente: un método que recibe el JSON.
4. Deja `HangarView.tsx` como está, o haz que solo elija el lienzo. Las pantallas no se tocan.
5. Quita three, fiber y drei del `package.json` cuando ya no haya imports.

El juego tiene que exponer `PuenteToru.AplicarPiezas` y, si quieres pulsar una pieza, llamar de vuelta a `onPartPress`.
