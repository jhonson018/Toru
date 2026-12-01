import { View } from 'react-native';

/**
 * Figura de bloques para listas.
 * El visor 3D pesa; en una cuadrícula de diez unidades no hace falta.
 * Los colores siguen siendo los de la unidad, no los del tema.
 */
export function SiluetaUnidad({
  principal,
  secundario,
  acento,
  tamano = 64,
}: {
  principal: string;
  secundario: string;
  acento: string;
  tamano?: number;
}) {
  const u = tamano / 64;
  return (
    <View
      style={{ width: tamano, height: tamano * 1.2, alignItems: 'center' }}
      accessibilityElementsHidden
    >
      <View
        style={{
          width: 14 * u,
          height: 10 * u,
          backgroundColor: principal,
          borderWidth: 1,
          borderColor: acento,
        }}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 * u }}>
        <View style={{ width: 10 * u, height: 8 * u, backgroundColor: secundario }} />
        <View
          style={{
            width: 18 * u,
            height: 16 * u,
            backgroundColor: principal,
            marginHorizontal: 2 * u,
          }}
        />
        <View style={{ width: 10 * u, height: 8 * u, backgroundColor: secundario }} />
      </View>
      <View style={{ flexDirection: 'row', gap: 4 * u, marginTop: 2 * u }}>
        <View style={{ width: 7 * u, height: 18 * u, backgroundColor: secundario }} />
        <View style={{ width: 7 * u, height: 18 * u, backgroundColor: secundario }} />
      </View>
    </View>
  );
}
