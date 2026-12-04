/**
 * Fotos del mecha. El tema no las tinta: se muestran tal cual.
 * Metro elige @2x/@3x si el archivo hermano existe.
 */

export const VISTAS = ['heroe', 'espalda', 'esquema'] as const;
export type VistaMecha = (typeof VISTAS)[number];

export const FOTOS: Record<string, Record<VistaMecha, number>> = {
  halcon: {
    heroe: require('../../assets/mecha/unidades/01_halcon_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/01_halcon_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/01_halcon_esquema.webp'),
  },
  vencejo: {
    heroe: require('../../assets/mecha/unidades/02_vencejo_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/02_vencejo_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/02_vencejo_esquema.webp'),
  },
  coral: {
    heroe: require('../../assets/mecha/unidades/03_coral_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/03_coral_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/03_coral_esquema.webp'),
  },
  cefiro: {
    heroe: require('../../assets/mecha/unidades/04_cefiro_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/04_cefiro_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/04_cefiro_esquema.webp'),
  },
  baluarte: {
    heroe: require('../../assets/mecha/unidades/05_baluarte_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/05_baluarte_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/05_baluarte_esquema.webp'),
  },
  umbra: {
    heroe: require('../../assets/mecha/unidades/06_umbra_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/06_umbra_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/06_umbra_esquema.webp'),
  },
  carmesi: {
    heroe: require('../../assets/mecha/unidades/07_carmesi_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/07_carmesi_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/07_carmesi_esquema.webp'),
  },
  prisma: {
    heroe: require('../../assets/mecha/unidades/08_prisma_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/08_prisma_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/08_prisma_esquema.webp'),
  },
  solaris: {
    heroe: require('../../assets/mecha/unidades/09_solaris_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/09_solaris_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/09_solaris_esquema.webp'),
  },
  enjambre: {
    heroe: require('../../assets/mecha/unidades/10_enjambre_heroe.webp'),
    espalda: require('../../assets/mecha/unidades/10_enjambre_espalda.webp'),
    esquema: require('../../assets/mecha/unidades/10_enjambre_esquema.webp'),
  },
};

export const ARMAS: Record<string, number> = {
  '01_escudo': require('../../assets/mecha/armas/01_escudo.webp'),
  '01_rifle': require('../../assets/mecha/armas/01_rifle.webp'),
  '02_lanza': require('../../assets/mecha/armas/02_lanza.webp'),
  '03_escudo': require('../../assets/mecha/armas/03_escudo.webp'),
  '03_placa': require('../../assets/mecha/armas/03_placa.webp'),
  '03_rifle': require('../../assets/mecha/armas/03_rifle.webp'),
  '04_aleron': require('../../assets/mecha/armas/04_aleron.webp'),
  '04_corto': require('../../assets/mecha/armas/04_corto.webp'),
  '04_sable': require('../../assets/mecha/armas/04_sable.webp'),
  '05_escudo': require('../../assets/mecha/armas/05_escudo.webp'),
  '05_espalda': require('../../assets/mecha/armas/05_espalda.webp'),
  '05_rifle': require('../../assets/mecha/armas/05_rifle.webp'),
  '06_escudo': require('../../assets/mecha/armas/06_escudo.webp'),
  '06_rifle': require('../../assets/mecha/armas/06_rifle.webp'),
  '07_canon': require('../../assets/mecha/armas/07_canon.webp'),
  '07_escudo': require('../../assets/mecha/armas/07_escudo.webp'),
  '07_rifle': require('../../assets/mecha/armas/07_rifle.webp'),
  '08_ala': require('../../assets/mecha/armas/08_ala.webp'),
  '08_sable': require('../../assets/mecha/armas/08_sable.webp'),
  '09_alas': require('../../assets/mecha/armas/09_alas.webp'),
  '09_rifle': require('../../assets/mecha/armas/09_rifle.webp'),
  '10_canon': require('../../assets/mecha/armas/10_canon.webp'),
  '10_dron': require('../../assets/mecha/armas/10_dron.webp'),
  '10_escudo': require('../../assets/mecha/armas/10_escudo.webp'),
};

export const ENSAMBLE_C: number[] = [
  require('../../assets/mecha/ensamble/C00.webp'),
  require('../../assets/mecha/ensamble/C01.webp'),
  require('../../assets/mecha/ensamble/C02.webp'),
  require('../../assets/mecha/ensamble/C03.webp'),
  require('../../assets/mecha/ensamble/C04.webp'),
  require('../../assets/mecha/ensamble/C05.webp'),
  require('../../assets/mecha/ensamble/C06.webp'),
  require('../../assets/mecha/ensamble/C07.webp'),
  require('../../assets/mecha/ensamble/C08.webp'),
  require('../../assets/mecha/ensamble/C09.webp'),
  require('../../assets/mecha/ensamble/C10.webp'),
  require('../../assets/mecha/ensamble/C11.webp'),
  require('../../assets/mecha/ensamble/C12.webp'),
  require('../../assets/mecha/ensamble/C13.webp'),
  require('../../assets/mecha/ensamble/C14.webp'),
  require('../../assets/mecha/ensamble/C15.webp'),
  require('../../assets/mecha/ensamble/C16.webp'),
  require('../../assets/mecha/ensamble/C17.webp'),
  require('../../assets/mecha/ensamble/C18.webp'),
  require('../../assets/mecha/ensamble/C19.webp'),
  require('../../assets/mecha/ensamble/C20.webp'),
  require('../../assets/mecha/ensamble/C21.webp'),
];
export const ENSAMBLE_P: number[] = [
  require('../../assets/mecha/ensamble/P01.webp'),
  require('../../assets/mecha/ensamble/P02.webp'),
  require('../../assets/mecha/ensamble/P03.webp'),
  require('../../assets/mecha/ensamble/P04.webp'),
  require('../../assets/mecha/ensamble/P05.webp'),
  require('../../assets/mecha/ensamble/P06.webp'),
  require('../../assets/mecha/ensamble/P07.webp'),
  require('../../assets/mecha/ensamble/P08.webp'),
  require('../../assets/mecha/ensamble/P09.webp'),
  require('../../assets/mecha/ensamble/P10.webp'),
  require('../../assets/mecha/ensamble/P11.webp'),
  require('../../assets/mecha/ensamble/P12.webp'),
  require('../../assets/mecha/ensamble/P13.webp'),
  require('../../assets/mecha/ensamble/P14.webp'),
  require('../../assets/mecha/ensamble/P15.webp'),
  require('../../assets/mecha/ensamble/P16.webp'),
  require('../../assets/mecha/ensamble/P17.webp'),
  require('../../assets/mecha/ensamble/P18.webp'),
  require('../../assets/mecha/ensamble/P19.webp'),
  require('../../assets/mecha/ensamble/P20.webp'),
  require('../../assets/mecha/ensamble/P21.webp'),
];
