import { useState } from "react";
import Photo from "./Photo.jsx";

const COLORS = ["#e6007a", "#ff8fcf", "#ffd23f", "#7c4dff", "#27c4b5"];
const CANDLES = [70, 115, 160];
// posisi polaroid: [left%, top%, rotasi]
const POS = [[2,2,-6],[35,0,4],[68,4,-3],[2,50,5],[35,52,-4],[68,48,4]];

export default function Wish({ config, onRestart }) {
  const { to, from, message, photos } = config;
  const [lit, setLit] = useState([true, true, true]);
  const [confetti, setConfetti] = useState([]);
  const [note, setNote] = useState("");
  const done = !lit.some(Boolean);

  const blow = (i) => {
    if (!lit[i]) return;
    const next = lit.map((v, j) => (j === i ? false : v));
    setLit(next);
    if (!next.some(Boolean)) {
      setConfetti(
        Array.from({ length: 50 }, (_, k) => ({
          k,
          x: Math.random() * 360 - 180 + "px",
          y: Math.random() * -420 - 40 + "px",
          r: Math.random() * 720 + "deg",
          c: COLORS[k % COLORS.length],
        }))
      );
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Happy Birthday, ${to}!\n\n${message}\n— ${from}`);
      setNote("Ucapan disalin ✓");
    } catch {
      setNote("Gagal menyalin, salin manual dari surat ya");
    }
  };

  return (
    <div className="scene in-rise">
      {confetti.map((c) => (
        <span key={c.k} className="cf" style={{ background: c.c, "--x": c.x, "--y": c.y, "--r": c.r }} />
      ))}
      <div className="small">MAKE A WISH</div>

      <svg className="cake" viewBox="0 0 200 190" aria-label="Kue dengan tiga lilin">
        <rect x="25" y="100" width="150" height="70" rx="14" fill="var(--ink)" />
        <path d="M25 125 q19 -16 37 0 t37 0 t37 0 t37 0 v-25 h-150z" fill="var(--hot)" />
        {CANDLES.map((x, i) => (
          <g key={i} onClick={() => blow(i)} style={{ cursor: "pointer" }}>
            <rect x={x - 4} y="65" width="8" height="36" rx="3" fill="#ffd23f" />
            <rect x={x - 18} y="40" width="36" height="70" fill="transparent" />
            <g className={lit[i] ? "flame" : "snuff"} style={{ transformOrigin: `${x}px 62px` }}>
              <path d={`M${x} 38 q9 12 0 24 q-9 -12 0 -24z`} fill="#ff9f1c" />
              <path d={`M${x} 47 q4 6 0 13 q-4 -7 0 -13z`} fill="#fff3b0" />
            </g>
          </g>
        ))}
      </svg>

      {!done && <div className="hint">Ketuk api lilinnya terus tiup yaa wiwing oon, lalu buat permohonan 🕯️</div>}
      {!done && (
        <button className="btn ghost" onClick={onRestart}>
          ← KEMBALI KE AWAL
        </button>
      )}

      {done && (
        <div className="scene in-zoom">
          <h2 className="big" style={{ fontSize: "clamp(30px,10vw,44px)" }}>
            Semoga terkabul, <span className="name">{to.split(" ")[0]}</span>
          </h2>
          <div className="polas">
            {photos.slice(0, 6).map((p, i) => (
              <div key={i} className="pola" style={{ left: POS[i][0] + "%", top: POS[i][1] + "%", "--r": POS[i][2] + "deg", "--d": i }}>
                <div><Photo src={p.src} alt="" /></div>
              </div>
            ))}
          </div>
          <div className="row">
            <button className="btn" onClick={copy}>SALIN UCAPAN</button>
            <button className="btn ghost" onClick={onRestart}>ULANGI</button>
          </div>
          {note && <div className="hint" role="status">{note}</div>}
        </div>
      )}
    </div>
  );
}
