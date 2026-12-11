import { useEffect, useRef, useState } from "react";

export function useMusic() {
  const audio = useRef(null);
  const [on, setOn] = useState(false);
  const [error, setError] = useState(false);

  const start = async () => {
    if (!audio.current) {
      audio.current = new Audio("/audio/nina.mp3");
      audio.current.loop = true;
    }

    try {
      await audio.current.play();
      setError(false);
      setOn(true);
    } catch (playError) {
      console.error("Gagal memutar musik:", playError);
      setOn(false);
      setError(true);
    }
  };

  const stop = () => {
    if (audio.current) {
      audio.current.pause();
      audio.current.currentTime = 0;
    }
    setOn(false);
  };

  useEffect(
    () => () => {
      if (audio.current) {
        audio.current.pause();
        audio.current.currentTime = 0;
      }
    },
    []
  );

  return { on, error, start, stop, toggle: () => (on ? stop() : start()) };
}

export function useTyped(text) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const id = setInterval(
      () =>
        setN((v) => {
          if (v >= text.length) {
            clearInterval(id);
            return v;
          }
          return v + 1;
        }),
      38
    );
    return () => clearInterval(id);
  }, [text]);
  return n;
}
