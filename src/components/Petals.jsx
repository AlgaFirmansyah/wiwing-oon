import { useMemo } from "react";

export default function Petals() {
  const items = useMemo(
    () =>
      Array.from({ length: 14 }, () => ({
        left: Math.random() * 100,
        dur: 9 + Math.random() * 10,
        delay: -Math.random() * 14,
        dx: Math.random() * 120 - 60 + "px",
      })),
    []
  );
  return items.map((p, i) => (
    <span
      key={i}
      className="petal"
      style={{ left: p.left + "%", animationDuration: p.dur + "s", animationDelay: p.delay + "s", "--dx": p.dx }}
    />
  ));
}
