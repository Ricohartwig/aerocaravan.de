export interface AutarkiePackage {
  id: string;
  name: string;
  badge: string;
  /** Platzhalterpreis in EUR - im UI nur sichtbar wenn isPriceVisible === true */
  priceEur: number;
  isPriceVisible: boolean;
  addedWeightKg: number;
  batteryCapacityAh: number;
  usableWh: number;
  v2lChargeCurrentA: number;
  drivingBoosterA: number;
  includesGasFreeKitchen: boolean;
  components: string[];
  recommendedFor: string;
}

export const AUTARKIE_PACKAGES: AutarkiePackage[] = [
  {
    id: 'autarkie-basis-100',
    name: 'CarWo E-Autarkie Basis (100 Ah LiFePO4 + V2L-Booster 30A)',
    badge: 'Einstieg & Leichtbau',
    priceEur: 0,
    isPriceVisible: false,
    addedWeightKg: 14,
    batteryCapacityAh: 100,
    usableWh: 1152,
    v2lChargeCurrentA: 30,
    drivingBoosterA: 15,
    includesGasFreeKitchen: false,
    components: [
      '100 Ah LiFePO4-Batterie mit integriertem BMS & App-Monitoring',
      'Galvanisch getrennter V2L-AC-DC-Lader 30A (~397 W DC-Leistung, schutzisoliert für IT-Netze)',
      '15A DC-DC-Ladebooster für Pin 10/11 der 13-poligen AHK-Leitung zum Schutz des Zugfahrzeugs',
      'Batteriehauptschalter & abgesicherter 12V-Verteiler',
    ],
    recommendedFor: 'Mini Freestyle 270 / 300 bei 750 kg zGG-Grenze',
  },
  {
    id: 'autarkie-pro-200',
    name: 'CarWo V2L-Langzeit-Autarkie (200 Ah LiFePO4 + 50A V2L-Ladebooster)',
    badge: 'Empfehlung für E-Camper',
    priceEur: 19990,
    isPriceVisible: false,
    addedWeightKg: 24,
    batteryCapacityAh: 200,
    usableWh: 2304,
    v2lChargeCurrentA: 50,
    drivingBoosterA: 20,
    includesGasFreeKitchen: false,
    components: [
      '200 Ah LiFePO4-Batteriespeicher (2.304 Wh nutzbar bei 90 % DoD)',
      '50A intelligenter AC-DC-Ladebooster (~662 W DC; lädt 200 Ah in ca. 3,5 Std. via V2L voll)',
      '20A AHK-DC-DC-Booster mit Zündungsplus-Erkennung',
      '12V-Kompressorkühlschrank-Integration',
    ],
    recommendedFor: 'Mini Freestyle 300 / 442 & Beauer X4 (Upgrade auf 200 Ah)',
  },
  {
    id: 'autarkie-gasfrei-300',
    name: 'CarWo Gasfrei-Komplett-Umbau (300 Ah LiFePO4 + Induktion + V2L-System)',
    badge: 'Keine G 607 Pflicht mehr',
    priceEur: 0,
    isPriceVisible: false,
    addedWeightKg: 35,
    batteryCapacityAh: 300,
    usableWh: 3456,
    v2lChargeCurrentA: 50,
    drivingBoosterA: 25,
    includesGasFreeKitchen: true,
    components: [
      '300 Ah LiFePO4-Speicher (3.456 Wh nutzbar) + 50A V2L-Schnelllader',
      'Rückbau der Flüssiggasanlage (entfällt komplett: keine Gasprüfung nach G 607 / § 60 StVZO nötig)',
      'Leistungsbegrenztes Induktionskochfeld (abgestimmt auf V2L & Campingplatz-Absicherung)',
      '12V-Kompressorkühlschrank & Diesel-/Elektro-Standheizung',
      'V2L-Ladeeingang mit normgerechter Schutztrennung durch Elektrofachkraft',
    ],
    recommendedFor: 'Autarke Ganzjahres-Camper mit V2L-fähigem Elektroauto',
  },
];
