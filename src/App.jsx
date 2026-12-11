import { useState } from "react";
import { config } from "./config.js";
import { useMusic } from "./hooks.js";
import Petals from "./components/Petals.jsx";
import WaterRipple from "./components/WaterRipple.jsx";
import Hero from "./components/Hero.jsx";
import Gallery from "./components/Gallery.jsx";
import Letter from "./components/Letter.jsx";
import Wish from "./components/Wish.jsx";

export default function App() {
  const [step, setStep] = useState(0);
  const music = useMusic();

  return (
    <>
      <Petals />
      <WaterRipple />
      <button
        className={"fab" + (music.on ? " on" : "") + (music.error ? " error" : "")}
        onClick={music.toggle}
        aria-label={
          music.error
            ? "Musik gagal diputar. Coba lagi"
            : music.on
              ? "Matikan musik"
              : "Nyalakan musik"
        }
        title={music.error ? "Musik gagal diputar. Klik untuk mencoba lagi." : undefined}
      >
        {music.error ? "⚠" : music.on ? "♪" : "🔇"}
      </button>

      {step === 0 && (
        <Hero to={config.to} onNext={() => { if (!music.on) music.start(); setStep(1); }} />
      )}
      {step === 1 && <Gallery photos={config.photos} videos={config.videos} onBack={() => setStep(0)} onNext={() => setStep(2)} />}
      {step === 2 && (
        <Letter to={config.to} from={config.from} message={config.message} onBack={() => setStep(1)} onNext={() => setStep(3)} />
      )}
      {step === 3 && <Wish config={config} onRestart={() => setStep(0)} />}
    </>
  );
}
