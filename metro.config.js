const { getDefaultConfig } = require('expo/metro-config');

/**
 * Metro empaqueta la app para web, Android e iOS.
 * Añadimos las extensiones de un modelo 3D por si más adelante
 * cambias el mecha de cajas por un archivo .glb. Hoy no hace falta uno.
 */
const config = getDefaultConfig(__dirname);

config.resolver.assetExts.push('glb', 'gltf');

// En el teléfono, el paquete de fiber tiene que ser el nativo (expo-gl).
// En web se queda el de react-dom. Sin este cambio, Metro puede meter
// el de web dentro de la app del teléfono y el visor no arranca.
const resolverOriginal = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform !== 'web' && moduleName === '@react-three/fiber') {
    moduleName = '@react-three/fiber/native';
  }
  if (resolverOriginal) {
    return resolverOriginal(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
