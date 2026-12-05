import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { BarraPestanas } from '../../src/componentes/BarraPestanas';
import { BarraEnergia, BarraProgreso } from '../../src/componentes/Barras';
import { BotonChaflan } from '../../src/componentes/BotonChaflan';
import { Marco } from '../../src/componentes/Marco';
import { PanelChaflan } from '../../src/componentes/PanelChaflan';
import { TeclaChaflan } from '../../src/componentes/TeclaChaflan';
import { FondoVivo } from '../../src/fondo/FondoVivo';
import { FUENTE } from '../../src/tema/fuentes';
import { ORDEN_TEMAS, TEMAS } from '../../src/tema/temas';
import { useTema, useTienda } from '../../src/tema/tienda';
import type { EstadoPieza } from '../../src/componentes/forma';

const ESTADOS: EstadoPieza[] = ['activo', 'pulsado', 'deshabilitado'];

export default function Catalogo() {
  const tema = useTema();
  const elegirTema = useTienda((s) => s.elegirTema);
  const reducir = useTienda((s) => s.reducirEfectos);
  const ponerReducir = useTienda((s) => s.ponerReducirEfectos);
  const alto = useTienda((s) => s.altoContraste);
  const ponerAlto = useTienda((s) => s.ponerAltoContraste);
  const [valor, setValor] = useState(67);

  return (
    <Marco>
      <FondoVivo pantalla="catalogo" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 48, gap: 14 }}
      >
        <Text style={estilo(tema.texto, FUENTE.orbitron800, 15, 1.2)}>CATÁLOGO</Text>
        <Text style={estilo(tema.tenue, FUENTE.mono, 7, 0.6)}>
          PIEZAS DE LA FASE 1 · SEIS TEMAS · EL MECHA NO SE TIÑE
        </Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {ORDEN_TEMAS.map((id) => (
            <BotonChaflan
              key={id}
              texto={TEMAS[id].nombre}
              ancho={108}
              alto={28}
              tamano={9}
              variante={tema.id === id ? 'primario' : 'secundario'}
              alPulsar={() => elegirTema(id)}
            />
          ))}
        </View>

        <Fila>
          <Interruptor
            texto={reducir ? 'EFECTOS OFF' : 'EFECTOS ON'}
            activo={!reducir}
            alPulsar={() => ponerReducir(!reducir)}
          />
          <Interruptor
            texto={alto ? 'CONTRASTE ON' : 'CONTRASTE OFF'}
            activo={alto}
            alPulsar={() => ponerAlto(!alto)}
          />
        </Fila>

        <Rotulo tema={tema.apagado}>PANEL</Rotulo>
        <Fila>
          {ESTADOS.map((estado) => (
            <View key={estado}>
              <PanelChaflan
                ancho={104}
                alto={52}
                estado={estado}
                barraAcento={estado === 'activo'}
              />
              <Pie estado={estado} />
            </View>
          ))}
        </Fila>

        <Rotulo tema={tema.apagado}>BOTÓN</Rotulo>
        <BotonChaflan texto="DESPLEGAR MISIÓN" ancho={342} estado="activo" />
        <BotonChaflan texto="DESPLEGAR MISIÓN" ancho={342} estado="pulsado" />
        <BotonChaflan
          texto="SE DESBLOQUEA EN NIVEL 7"
          ancho={342}
          estado="deshabilitado"
          tamano={11}
        />
        <BotonChaflan texto="ABRIR MISIÓN  ›" ancho={220} variante="secundario" tamano={12} />

        <Rotulo tema={tema.apagado}>TECLA</Rotulo>
        <Fila>
          <TeclaChaflan texto="EDITOR" estado="activo" />
          <TeclaChaflan texto="GIRAR" estado="inactivo" />
          <TeclaChaflan texto="TEMA" estado="deshabilitado" />
        </Fila>
        <TeclaChaflan texto="EDITOR" ancho={120} estado="pulsado" />

        <Rotulo tema={tema.apagado}>BARRAS</Rotulo>
        <Pressable onPress={() => setValor((v) => (v >= 100 ? 12 : v + 17))}>
          <BarraEnergia valor={valor} />
        </Pressable>
        <BarraEnergia valor={valor} estado="pulsado" />
        <BarraEnergia valor={valor} estado="deshabilitado" />
        <BarraProgreso valor={40} etiqueta="PROGRESO" />
        <BarraProgreso valor={40} estado="deshabilitado" etiqueta="PROGRESO" />

        <Rotulo tema={tema.apagado}>BARRA · INICIO ACTIVO</Rotulo>
        <View style={{ height: 130, marginHorizontal: -16 }}>
          <BarraPestanas activa="inicio" variante={tema.navInicio} alElegir={() => {}} />
        </View>
        <Rotulo tema={tema.apagado}>BARRA DESHABILITADA</Rotulo>
        <View style={{ height: 130, marginHorizontal: -16 }}>
          <BarraPestanas activa="hangar" estado="deshabilitado" alElegir={() => {}} />
        </View>
      </ScrollView>
    </Marco>
  );
}

function Interruptor({
  texto,
  activo,
  alPulsar,
}: {
  texto: string;
  activo: boolean;
  alPulsar: () => void;
}) {
  return (
    <TeclaChaflan
      texto={texto}
      ancho={150}
      estado={activo ? 'activo' : 'inactivo'}
      alPulsar={alPulsar}
    />
  );
}

function Fila({ children }: { children: React.ReactNode }) {
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{children}</View>;
}

function Rotulo({ children, tema }: { children: string; tema: string }) {
  return <Text style={estilo(tema, FUENTE.mono, 7, 1)}>{children}</Text>;
}

function Pie({ estado }: { estado: EstadoPieza }) {
  const tema = useTema();
  const texto = estado === 'activo' ? 'ACTIVO' : estado === 'pulsado' ? 'PULSADO' : 'DESHABILITADO';
  return <Text style={[estilo(tema.tenue, FUENTE.mono, 6, 0.4), { marginTop: 2 }]}>{texto}</Text>;
}

function estilo(color: string, fontFamily: string, fontSize: number, letterSpacing: number) {
  return { color, fontFamily, fontSize, letterSpacing };
}
