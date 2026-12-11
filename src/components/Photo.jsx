import { useState } from "react";

// Menampilkan foto; kalau file belum ada, tampil placeholder emoji
export default function Photo({ src, alt = "", emoji = "🌸" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="ph">{emoji}</span>;
  return <img src={src} alt={alt} onError={() => setFailed(true)} />;
}
