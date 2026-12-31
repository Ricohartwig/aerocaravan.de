import { Auto, Baum, Flach, Mass } from "./Zeichnung";

/** Startbild: Gespann bei Tag, darüber die 2-Meter-Linie über die volle Breite */
export function StartBild() {
  return (
    <svg viewBox="0 -300 1900 380" role="img" aria-label="E-SUV zieht einen Mini Freestyle. Der Wohnwagen bleibt mit 1,98 Metern unter der eingezeichneten 2-Meter-Linie.">
      <path d="M0-70 Q260-190 560-110 T1130-130 T1900-90 V0 H0Z" fill="#c9d7e2" />
      <path d="M0-30 Q400-110 820-60 T1500-70 T1900-40 V0 H0Z" fill="#b4c7d5" />
      {[90, 250, 330, 1500, 1620, 1790].map((x, i) => <Baum key={x} x={x} h={150 + (i % 3) * 45} />)}
      <rect x="0" y="0" width="1900" height="80" fill="#5a6d82" />
      <path d="M0 40 H1900" stroke="#f1f5f8" strokeWidth="6" strokeDasharray="110 80" />
      <path d="M0-200 H1900" stroke="#10233d" strokeWidth="3" strokeDasharray="16 11" />
      <text x="1330" y="-213" fill="#10233d" style={{ fontFamily: "var(--schrift-schild)", fontWeight: 800, fontSize: 44 }}>2 Meter</text>
      <Flach x={610} aufbau={3.64} laenge={4.59} hoehe={1.98} />
      <Auto x={1062} />
      <Mass x1={574} y1={0} x2={574} y2={-198} text="1,98 m" groesse={44} versatz={-138} />
    </svg>
  );
}
