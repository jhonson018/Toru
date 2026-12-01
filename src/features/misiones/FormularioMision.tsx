import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { BarraSegmentos } from '@/components/Barras';
import { Boton } from '@/components/Boton';
import { Campo } from '@/components/Campo';
import { Panel } from '@/components/Panel';
import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import { numero } from '@/data/fechas';
import type { BorradorMision, Prioridad } from '@/data/tipos';
import { colorPrioridad } from '@/theme/tokens';
import { useTema } from '@/theme/TemaProvider';
import {
  estimarXp,
  nuevoObjetivo,
  validarBorrador,
  type ErroresBorrador,
} from '@/features/misiones/logica';

const PRIORIDADES: Prioridad[] = ['alta', 'media', 'baja'];

type Props = {
  codigo: string;
  inicial: BorradorMision;
  textoBoton: string;
  alEnviar: (borrador: BorradorMision) => void;
  alGuardarBorrador?: (borrador: BorradorMision) => void;
};

/**
 * Formulario de alta y de edición.
 *
 * El estado (`useState`) vive aquí, no en el store: las letras a medio
 * escribir no le importan al resto de la app. `inicial` solo se lee
 * en el primer render. Si el padre se redibuja, no borra lo que escribiste.
 */
export function FormularioMision({
  codigo,
  inicial,
  textoBoton,
  alEnviar,
  alGuardarBorrador,
}: Props) {
  const tema = useTema();
  const [borrador, setBorrador] = useState(inicial);
  const [paso, setPaso] = useState('');
  const [errores, setErrores] = useState<ErroresBorrador>({});
  const [aviso, setAviso] = useState<string | null>(null);
  const pasos = borrador.subobjetivos.filter((item) => item.titulo.trim().length > 0).length;
  const xp = estimarXp(borrador.prioridad, pasos);

  function enviar() {
    const fallo = validarBorrador(borrador);
    setErrores(fallo);
    if (Object.keys(fallo).length > 0) {
      tocar('error');
      return;
    }
    alEnviar(borrador);
  }

  return (
    <View style={{ gap: tema.espacio.md }}>
      <Texto variante="etiqueta" color={tema.colores.c1}>
        Código asignado: misión {codigo.replace('M-', '')} · canal abierto
      </Texto>

      <Campo
        etiqueta="Nombre de la misión"
        valor={borrador.nombre}
        marcador="Rediseño de logo"
        error={errores.nombre}
        alCambiar={(nombre) => setBorrador({ ...borrador, nombre })}
      />
      <Campo
        etiqueta="Objetivo"
        valor={borrador.objetivo}
        marcador="Presentar 3 propuestas de isotipo y paleta de color al cliente."
        multilinea
        error={errores.objetivo}
        alCambiar={(objetivo) => setBorrador({ ...borrador, objetivo })}
      />

      <View style={{ gap: 6 }}>
        <Texto variante="etiqueta" color={tema.colores.textoSuave}>
          Nivel de prioridad
        </Texto>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {PRIORIDADES.map((prioridad) => {
            const activa = borrador.prioridad === prioridad;
            return (
              <Pressable
                key={prioridad}
                accessibilityRole="button"
                accessibilityState={{ selected: activa }}
                onPress={() => {
                  tocar('toque');
                  setBorrador({ ...borrador, prioridad });
                }}
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  borderRadius: tema.radio.md,
                  borderWidth: 1,
                  borderColor: activa ? colorPrioridad[prioridad] : tema.colores.linea,
                  backgroundColor: activa ? colorPrioridad[prioridad] : 'transparent',
                }}
              >
                <Texto variante="etiqueta" centrado color={activa ? '#1A0C08' : tema.colores.texto}>
                  {prioridad}
                </Texto>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Campo
            etiqueta="Fecha límite (AAAA-MM-DD)"
            valor={borrador.fecha}
            error={errores.fecha}
            alCambiar={(fecha) => setBorrador({ ...borrador, fecha })}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Campo
            etiqueta="Hora (HH:MM)"
            valor={borrador.hora}
            error={errores.hora}
            alCambiar={(hora) => setBorrador({ ...borrador, hora })}
          />
        </View>
      </View>

      <Panel>
        <Texto variante="etiqueta" color={tema.colores.textoSuave}>
          Ruta de sub-objetivos · {pasos}
        </Texto>
        {borrador.subobjetivos.map((objetivo) => (
          <View key={objetivo.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Texto variante="cuerpo" style={{ flex: 1 }}>
              {objetivo.titulo}
            </Texto>
            <Pressable
              accessibilityLabel={`Quitar ${objetivo.titulo}`}
              onPress={() =>
                setBorrador({
                  ...borrador,
                  subobjetivos: borrador.subobjetivos.filter((item) => item.id !== objetivo.id),
                })
              }
            >
              <Texto color={tema.colores.peligro}>×</Texto>
            </Pressable>
          </View>
        ))}
        <Campo
          etiqueta="Añadir sub-objetivo"
          valor={paso}
          marcador="Bocetos de isotipo"
          alCambiar={setPaso}
        />
        <Boton
          titulo="+ AÑADIR SUB-OBJETIVO"
          variante="secundario"
          alPulsar={() => {
            const titulo = paso.trim();
            if (!titulo) return;
            setBorrador({
              ...borrador,
              subobjetivos: [...borrador.subobjetivos, nuevoObjetivo(titulo)],
            });
            setPaso('');
          }}
        />
      </Panel>

      <Campo
        etiqueta="Notas de campo"
        valor={borrador.notas}
        marcador="Algo que no quieras olvidar"
        alCambiar={(notas) => setBorrador({ ...borrador, notas })}
      />

      <Panel>
        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <View>
            <Texto variante="etiqueta" color={tema.colores.textoTenue}>
              Recompensa estimada
            </Texto>
            <Texto variante="titulo" color={tema.colores.aviso}>
              +{numero(xp)} XP
            </Texto>
          </View>
          <View style={{ width: 120, gap: 4 }}>
            <Texto variante="etiqueta" color={tema.colores.textoTenue}>
              Carga
            </Texto>
            <BarraSegmentos valor={Math.min(1, xp / 400)} />
          </View>
        </View>
      </Panel>

      <Texto variante="etiqueta" color={tema.colores.textoTenue} centrado>
        Podrás editar todo después desde el detalle.
      </Texto>
      {aviso ? (
        <Texto variante="cuerpo" color={tema.colores.exito} centrado>
          {aviso}
        </Texto>
      ) : null}
      {alGuardarBorrador ? (
        <Boton
          titulo="GUARDAR BORRADOR"
          variante="fantasma"
          alPulsar={() => {
            alGuardarBorrador(borrador);
            setAviso('Borrador guardado en esta sesión.');
          }}
        />
      ) : null}
      <Boton titulo={textoBoton} sonido="desplegar" alPulsar={enviar} />
    </View>
  );
}
