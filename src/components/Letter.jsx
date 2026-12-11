import { useTyped } from "../hooks.js";

export default function Letter({ to, from, message, onNext, onBack }) {
  const n = useTyped(message);
  return (
    <div className="scene in-curtain">
      <div className="letter">
        <div className="small">BLOOMING LETTER</div>
        <h2>Dear {to},</h2>
        <p>
          {message.slice(0, n)}
          {n < message.length && <span className="caret" />}
        </p>
        {n >= message.length && <div className="sig in-rise">— {from}</div>}
      </div>
      <div className="row">
        <button className="btn ghost" onClick={onBack}>FOTO</button>
        <button className="btn" onClick={onNext}>KEJUTAN TERAKHIR</button>
      </div>
    </div>
  );
}
