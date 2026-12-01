import { useState } from 'react';

import { BarraRango } from '@/components/BarraRango';
import { Boton } from '@/components/Boton';
import { EncabezadoPagina } from '@/components/Encabezado';
import { Interruptor } from '@/components/Interruptor';
import { MarcoPantalla } from '@/components/MarcoPantalla';
import { Panel } from '@/components/Panel';
import { Texto } from '@/components/Texto';
import { tocar } from '@/feedback/retro';
import type { Ajustes } from '@/data/tipos';
import { useCabina } from '@/store/useCabina';
import { useReduceDelSistema } from '@/theme/sistema';
import { TemaProvider, useTema } from '@/theme/TemaProvider';

/**
 * 11 · Ajustes.
 *
 * El borrador es estado de esta pantalla. El tema de alrededor
 * (la barra, las otras rutas) no cambia hasta pulsar Guardar.
 * Para que la vista previa sí cambie, esta pantalla se envuelve
 * en otro TemaProvider: el contexto más cercano gana.
 */
export default function PantallaAjustes() {
  const guardados = useCabina((estado) => estado.ajustes);
  const temaId = useCabina((estado) => estado.temaId);
  const guardarAjustes = useCabina((estado) => estado.guardarAjustes);
  const sistema = useReduceDelSistema();
  const [borrador, setBorrador] = useState<Ajustes>(guardados);
  const [aviso, setAviso] = useState<string | null>(null);

  return (
    <TemaProvider temaId={temaId} ajustes={borrador} sistemaReduce={sistema}>
      <Contenido
        borrador={borrador}
        aviso={aviso}
        alCambiar={setBorrador}
        alGuardar={() => {
          guardarAjustes(borrador);
          setAviso('Ajustes guardados en esta sesión.');
          tocar('desplegar');
        }}
      />
    </TemaProvider>
  );
}

function Contenido({
  borrador,
  aviso,
  alCambiar,
  alGuardar,
}: {
  borrador: Ajustes;
  aviso: string | null;
  alCambiar: (ajustes: Ajustes) => void;
  alGuardar: () => void;
}) {
  const tema = useTema();
  const intensidad =
    borrador.intensidad < 0.34 ? 'Baja' : borrador.intensidad < 0.67 ? 'Media' : 'Alta';

  return (
    <MarcoPantalla>
      <EncabezadoPagina
        titulo="AJUSTES"
        derecha={
          <Texto variante="etiqueta" color={tema.colores.textoSuave}>
            Accesibilidad
          </Texto>
        }
      />
      <Panel>
        <Texto variante="etiqueta" color={tema.colores.c1}>
          Vista previa · texto {Math.round(borrador.escalaTexto * 100)}%
        </Texto>
        <Texto variante="titulo" style={{ fontSize: tema.px(22) }}>
          Entregar etiquetas
        </Texto>
        <Texto color={tema.colores.textoSuave}>Edén Botánico · 6/9 sub-objetivos</Texto>
        <Texto variante="etiqueta" color={tema.colores.textoTenue}>
          {borrador.altoContraste ? 'Alto contraste activo' : 'Contraste de la cabina'}
        </Texto>
      </Panel>

      <Texto variante="etiqueta" color={tema.colores.c1}>
        Accesibilidad
      </Texto>
      <Interruptor
        titulo="Texto grande"
        detalle="Sube los textos al 120 %."
        activo={borrador.textoGrande}
        alCambiar={(textoGrande) =>
          alCambiar({
            ...borrador,
            textoGrande,
            escalaTexto: textoGrande ? Math.max(borrador.escalaTexto, 1.2) : 1,
          })
        }
      />
      <BarraRango
        etiqueta="Tamaño del texto"
        valor={borrador.escalaTexto}
        minimo={0.9}
        maximo={1.4}
        texto={`${Math.round(borrador.escalaTexto * 100)}%`}
        alCambiar={(escalaTexto) =>
          alCambiar({ ...borrador, escalaTexto, textoGrande: escalaTexto >= 1.1 })
        }
      />
      <Interruptor
        titulo="Alto contraste"
        detalle="Fondo negro y texto blanco. Oculta el fondo animado."
        activo={borrador.altoContraste}
        alCambiar={(altoContraste) => alCambiar({ ...borrador, altoContraste })}
      />
      <Interruptor
        titulo="Reducir efectos"
        detalle="Sin barrido, sin giro del mecha y sin whoosh."
        activo={borrador.reducirEfectos}
        alCambiar={(reducirEfectos) => alCambiar({ ...borrador, reducirEfectos })}
      />
      <Interruptor
        titulo="Etiquetas para lector de pantalla"
        detalle="Anuncia en voz las confirmaciones: pieza fijada, misión completada."
        activo={borrador.lectorPantalla}
        alCambiar={(lectorPantalla) => alCambiar({ ...borrador, lectorPantalla })}
      />

      <Texto variante="etiqueta" color={tema.colores.c1}>
        Háptica y sonido
      </Texto>
      <Interruptor
        titulo="Vibración al tocar"
        detalle="Toque corto. Fijar una pieza vibra más fuerte."
        activo={borrador.vibracion}
        alCambiar={(vibracion) => alCambiar({ ...borrador, vibracion })}
      />
      <BarraRango
        etiqueta="Intensidad de vibración"
        valor={borrador.intensidad}
        minimo={0}
        maximo={1}
        texto={intensidad}
        alCambiar={(intensidadValor) => alCambiar({ ...borrador, intensidad: intensidadValor })}
      />
      <Interruptor
        titulo="Sonidos de interfaz"
        detalle="Bip, LOCK y fanfarria de misión. En web se sintetizan."
        activo={borrador.sonidos}
        alCambiar={(sonidos) => alCambiar({ ...borrador, sonidos })}
      />
      <BarraRango
        etiqueta="Volumen"
        valor={borrador.volumen}
        minimo={0}
        maximo={1}
        texto={`${Math.round(borrador.volumen * 100)}%`}
        alCambiar={(volumen) => alCambiar({ ...borrador, volumen })}
      />
      {aviso ? (
        <Texto color={tema.colores.exito} centrado>
          {aviso}
        </Texto>
      ) : null}
      <Boton titulo="GUARDAR AJUSTES" sonido="ninguno" alPulsar={alGuardar} />
    </MarcoPantalla>
  );
}
