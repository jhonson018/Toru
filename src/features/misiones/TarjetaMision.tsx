import { Pressable, View } from 'react-native';

import { BarraSegmentos } from '@/components/Barras';
import { Boton } from '@/components/Boton';
import { Panel } from '@/components/Panel';
import { SiluetaUnidad } from '@/components/SiluetaUnidad';
import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import { formatoLimite, numero, restante, AHORA_DEMO } from '@/data/fechas';
import type { Mision, Unidad } from '@/data/tipos';
import { colorPrioridad } from '@/theme/tokens';
import { useTema } from '@/theme/TemaProvider';
import {
  energia,
  etiquetaPrioridad,
  objetivosHechos,
  siguienteObjetivo,
} from '@/features/misiones/logica';

type Props = {
  mision: Mision;
  unidad?: Unidad;
  compacta?: boolean;
  alAbrir?: () => void;
  alCompletar?: () => void;
  alEditar?: () => void;
  alAlternar?: (objetivoId: string) => void;
};

export function TarjetaMision({
  mision,
  unidad,
  compacta,
  alAbrir,
  alCompletar,
  alEditar,
  alAlternar,
}: Props) {
  const tema = useTema();
  const carga = energia(mision);
  const hechos = objetivosHechos(mision);
  const total = mision.objetivos.length;
  const siguiente = siguienteObjetivo(mision);
  const color = colorPrioridad[mision.prioridad];

  return (
    <Panel>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Texto variante="etiqueta" color={tema.colores.c1}>
          Misión {mision.codigo.replace('M-', '')}
        </Texto>
        <View
          style={{
            backgroundColor: color,
            borderRadius: 4,
            paddingHorizontal: 8,
            paddingVertical: 3,
          }}
        >
          <Texto variante="etiqueta" color="#1A0C08" style={{ fontSize: tema.px(9) }}>
            {etiquetaPrioridad(mision.prioridad)}
          </Texto>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        {compacta || !unidad ? null : (
          <SiluetaUnidad
            principal={unidad.principal}
            secundario={unidad.secundario}
            acento={unidad.acento}
            tamano={54}
          />
        )}
        <View style={{ flex: 1, gap: 4 }}>
          <Texto variante="titulo" style={{ fontSize: tema.px(compacta ? 22 : 18) }}>
            {mision.nombre}
          </Texto>
          <Texto variante="cuerpo" color={tema.colores.textoSuave}>
            {mision.objetivo}
          </Texto>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Texto variante="etiqueta" color={tema.colores.textoTenue}>
            Fecha límite
          </Texto>
          <Texto variante="numero" style={{ fontSize: tema.px(13) }}>
            {formatoLimite(mision.limite)}
          </Texto>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Texto variante="etiqueta" color={tema.colores.textoTenue}>
            {compacta ? 'Sub-objetivos' : 'Restante'}
          </Texto>
          <Texto variante="numero" color={tema.colores.aviso} style={{ fontSize: tema.px(13) }}>
            {compacta ? `${hechos}/${total}` : restante(mision.limite, AHORA_DEMO)}
          </Texto>
        </View>
        {compacta ? null : (
          <View style={{ alignItems: 'flex-end', gap: 2 }}>
            <Texto variante="etiqueta" color={tema.colores.textoTenue}>
              Sub-obj.
            </Texto>
            <Texto variante="numero" style={{ fontSize: tema.px(13) }}>
              {hechos}/{total}
            </Texto>
          </View>
        )}
      </View>

      <View style={{ gap: 4 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Texto variante="etiqueta" color={tema.colores.textoTenue}>
            {compacta ? 'Energía de misión' : 'Armadura'}
          </Texto>
          <Texto variante="numero" color={tema.colores.aviso} style={{ fontSize: tema.px(13) }}>
            {Math.round(carga * 100)}%
          </Texto>
        </View>
        <BarraSegmentos valor={carga} />
      </View>

      {compacta && siguiente ? (
        <Texto variante="cuerpo">
          <Texto variante="etiqueta" color={tema.colores.c1}>
            Siguiente ·{' '}
          </Texto>
          {siguiente}
        </Texto>
      ) : null}

      {compacta ? null : (
        <View style={{ gap: 6 }}>
          <Texto variante="etiqueta" color={tema.colores.textoSuave}>
            Lista de objetivos {hechos}/{total}
          </Texto>
          {mision.objetivos.map((objetivo, indice) => (
            <Pressable
              key={objetivo.id}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: objetivo.hecho }}
              accessibilityLabel={objetivo.titulo}
              onPress={() => {
                tocar('toque');
                alAlternar?.(objetivo.id);
              }}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
            >
              <View
                style={{
                  width: 16,
                  height: 16,
                  borderWidth: 1,
                  borderColor: objetivo.hecho ? tema.colores.exito : tema.colores.linea,
                  backgroundColor: objetivo.hecho ? tema.colores.exito : 'transparent',
                }}
              />
              <Texto variante="etiqueta" color={tema.colores.textoTenue}>
                {String(indice + 1).padStart(2, '0')}
              </Texto>
              <Texto
                variante="cuerpo"
                style={{ flex: 1, textDecorationLine: objetivo.hecho ? 'line-through' : 'none' }}
                color={objetivo.hecho ? tema.colores.textoSuave : tema.colores.texto}
              >
                {objetivo.titulo}
              </Texto>
            </Pressable>
          ))}
          {mision.notas ? (
            <View style={{ marginTop: 6, gap: 4 }}>
              <Texto variante="etiqueta" color={tema.colores.textoTenue}>
                Notas de campo
              </Texto>
              <Texto variante="cuerpo" color={tema.colores.textoSuave}>
                {mision.notas}
              </Texto>
            </View>
          ) : null}
        </View>
      )}

      {compacta && alAbrir ? <Boton titulo="ABRIR MISIÓN ›" alPulsar={alAbrir} /> : null}
      {!compacta && alCompletar ? (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View style={{ flex: 1 }}>
            <Boton titulo="COMPLETAR" sonido="ninguno" alPulsar={alCompletar} />
          </View>
          {alEditar ? (
            <View style={{ flex: 1 }}>
              <Boton titulo="EDITAR" variante="secundario" alPulsar={alEditar} />
            </View>
          ) : null}
        </View>
      ) : null}
      <Texto variante="etiqueta" color={tema.colores.textoTenue}>
        +{numero(mision.xp)} XP
      </Texto>
    </Panel>
  );
}
