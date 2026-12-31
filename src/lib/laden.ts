import { MODELLE } from "./modelle";
export type LadeModell = { slug: string; name: string; kurz: string; laenge: number; aufbau: number; fahrbereit: number; zgg: number; zggMax: number; glas: number };
const GLAS: Record<string, number> = { "mini-freestyle-270": 1428, "mini-freestyle-320": 1643 };
/** Modelle mit Hecktür, in die eine Motorrad- oder Fahrradschiene passt */
export const LADE_MODELLE: LadeModell[] = MODELLE.filter((m) => GLAS[m.slug]).map(({ slug, name, kurz, laenge, aufbau, fahrbereit, zgg, zggMax }) => ({ slug, name, kurz, laenge, aufbau, fahrbereit, zgg, zggMax, glas: GLAS[slug] }));
