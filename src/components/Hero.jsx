export default function Hero({ to, onNext }) {
  const words = ["HAPPY", "BIRTHDAY", ...to.toUpperCase().split(" ")];
  let k = 0;
  return (
    <div className="scene in-zoom">
      <div className="small">
         IT'S YOUR BIG DAY
      </div>
      <h1 className="big">
        {words.map((w, wi) => (
          <span key={wi} className={"w" + (wi > 1 ? " name" : "")}>
            {[...w].map((c) => (
              <span key={k} className="ch" style={{ "--i": k++ }}>{c}</span>
            ))}
          </span>
        ))}
      </h1>
      <button className="btn" onClick={onNext}>MULAI 🌸</button>
    </div>
  );
}
