const nf0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export const fmt0 = (n: number) => nf0.format(n);
export const fmt1 = (n: number) => nf1.format(n);
export const fmt2 = (n: number) => nf2.format(n);
export const fmtEur = (n: number) => eur.format(n);
export const fmtKg = (n: number) => `${nf0.format(n)} kg`;
export const fmtM = (n: number) => `${nf2.format(n)} m`;

export function priceLabel(p: { priceEur: number; isPriceVisible: boolean }, fallback = 'Preis auf Anfrage') {
  if (!p.isPriceVisible) return fallback;
  if (p.priceEur === 0) return 'Serie';
  return fmtEur(p.priceEur);
}
