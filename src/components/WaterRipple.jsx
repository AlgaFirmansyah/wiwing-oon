import { useEffect, useRef, useState } from "react";

export default function WaterRipple() {
  const [ripples, setRipples] = useState([]);
  const nextId = useRef(0);

  useEffect(() => {
    const handlePointerDown = (event) => {
      const ripple = { id: nextId.current++, x: event.clientX, y: event.clientY };
      setRipples((current) => [...current, ripple].slice(-10));
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className="water-ripples" aria-hidden="true">
      {ripples.map(({ id, x, y }) => (
        <span
          className="water-ripple"
          key={id}
          style={{ left: x, top: y }}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) {
              setRipples((current) => current.filter((ripple) => ripple.id !== id));
            }
          }}
        >
        </span>
      ))}
    </div>
  );
}
