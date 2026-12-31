import Link from "next/link";
import { Szene } from "./Szene";

const schrift = { fontFamily: "var(--schrift-schild)", fontWeight: 800 } as const;

/** Fahraufnahme mit Maßen. Die Punkte stammen aus der Kamera der 3D-Szene. */
export function Held() {
  return (
    <section className="held" aria-labelledby="titel">
      <div className="held-bild">
        <Szene name="held" hoch="held-hoch" eilig alt="E-SUV zieht in der Abendsonne einen Mini Freestyle. Der Wohnwagen bleibt mit 1,98 Metern unter der gelben 2-Meter-Linie." />
        <svg className="held-masse quer" viewBox="0 0 2400 1350" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path className="lichtlauf" d="M0 784 L2400 737.5" />
          <text x="2050" y="724" style={{ ...schrift, fontSize: 52 }} fill="#ffd36b">2 Meter</text>
          <g stroke="#fff" strokeWidth="4"><path d="M446 779 V1112 M428 779 h36 M428 1112 h36" /></g>
          <text x="412" y="972" textAnchor="end" style={{ ...schrift, fontSize: 76 }} fill="#fff">1,98 m</text>
        </svg>
        <svg className="held-masse hochkant" viewBox="0 0 1000 1450" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path className="lichtlauf" d="M0 708 L1000 795.5" />
          <text x="985" y="773" textAnchor="end" style={{ ...schrift, fontSize: 50 }} fill="#ffd36b">2 Meter</text>
        </svg>
      </div>
      <div className="innen held-text">
        <h1 id="titel">Wohnwagen für <span className="fest">E-Autos</span>: beim Fahren nur <span className="fest">1,98 m</span> hoch</h1>
        <div className="held-rest">
        <p>Der Mini Freestyle ist rund 60&nbsp;cm flacher als ein üblicher Wohnwagen. Er steht weniger im Wind, und du kommst mit jeder Akkuladung weiter.</p>
        <div className="knoepfe">
          <Link className="knopf" href="#e-auto-check">Passt mein E-Auto?</Link>
          <Link className="knopf knopf-2" href="#modelle">Modelle ab 15.990&nbsp;€</Link>
        </div>
        </div>
      </div>
    </section>
  );
}
