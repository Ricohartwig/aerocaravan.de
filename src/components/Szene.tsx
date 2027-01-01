import { datei } from "@/lib/bildnamen";
import szenen from "@/lib/szenen.json";

type Name = keyof typeof szenen;
const daten = szenen as Record<string, { b: number; h: number; w: number[] }>;

export const masse = (n: string) => daten[n] ?? { b: 1440, h: 900, w: [1440] };
const satz = (n: string) => masse(n).w.map((w) => `/szenen/${datei(n)}-${w}.avif ${w}w`).join(", ");

/** Gerendertes Bild in AVIF mit WebP-Ausweichbild, auf dem Handy auf Wunsch im Hochformat */
export function Szene({ name, hoch, alt, sizes = "100vw", eilig, className, style }: {
  name: Name | (string & {}); hoch?: string; alt: string; sizes?: string; eilig?: boolean; className?: string; style?: React.CSSProperties;
}) {
  const m = masse(name);
  return (
    <picture className={className} style={style}>
      {hoch && <source media="(max-width: 47.99rem)" type="image/avif" srcSet={satz(hoch)} sizes={sizes} width={masse(hoch).b} height={masse(hoch).h} />}
      {hoch && <source media="(max-width: 47.99rem)" srcSet={`/szenen/${datei(hoch)}.webp`} width={masse(hoch).b} height={masse(hoch).h} />}
      <source type="image/avif" srcSet={satz(name)} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/szenen/${datei(name)}.webp`} width={m.b} height={m.h} alt={alt} loading={eilig ? "eager" : "lazy"} fetchPriority={eilig ? "high" : undefined} decoding={eilig ? "sync" : "async"} />
    </picture>
  );
}
