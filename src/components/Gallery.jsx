import { useRef, useState } from "react";
import Photo from "./Photo.jsx";

export default function Gallery({ photos, videos, onNext, onBack }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [videoIndex, setVideoIndex] = useState(0);
  const [mode, setMode] = useState("photo");
  const [shots, setShots] = useState(0);
  const start = useRef({ x: 0, y: 0 });
  const [videoFailed, setVideoFailed] = useState(false);
  const photo = photos[photoIndex];
  const video = videos[videoIndex];

  const changePhoto = (direction) => {
    setPhotoIndex((index) => (index + direction + photos.length) % photos.length);
    setMode("photo");
    setVideoFailed(false);
    setShots((count) => count + 1);
  };

  const changeVideo = (direction) => {
    setVideoIndex((index) => (index + direction + videos.length) % videos.length);
    setMode("video");
    setVideoFailed(false);
    setShots((s) => s + 1);
  };

  return (
    <div className="scene gallery-scene in-flip">
      <div className="small">FLOWER MEMORIES</div>
      <div className="camera-shell">
        <div className="camera-top">
          <span className="camera-brand">♡ MEMORIES</span>
          <span className="camera-status"><i /> {mode === "photo" ? "PHOTO MODE" : "VIDEO MODE"}</span>
        </div>
        <div className="camera-body">
          <div className="lens-frame">
            <div
              className={"view shot" + (mode === "video" ? " video-view" : "")}
              key={`${mode}-${shots}`}
              onTouchStart={(event) => {
                start.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
              }}
              onTouchEnd={(event) => {
                const dx = event.changedTouches[0].clientX - start.current.x;
                const dy = event.changedTouches[0].clientY - start.current.y;
                if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;
                if (Math.abs(dx) > Math.abs(dy)) changePhoto(dx < 0 ? 1 : -1);
                else changeVideo(dy < 0 ? 1 : -1);
              }}
            >
              {mode === "photo" ? (
                <Photo src={photo.src} alt={photo.caption} />
              ) : videoFailed ? (
                <div className="video-missing">
                  <span>▶</span>
                  <strong>Video belum ditambahkan</strong>
                  <small>Tambahkan {videoIndex + 1}.mp4 ke public/videos/</small>
                </div>
              ) : (
                <video
                  src={video.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  onError={() => setVideoFailed(true)}
                  aria-label={video.caption}
                />
              )}
              <span className="rec">{mode === "photo" ? "PHOTO" : "VIDEO"}</span>
              <span className="cap">
                {mode === "photo"
                  ? `${photo.caption.toUpperCase()} · ${photoIndex + 1}/${photos.length}`
                  : `${video.caption.toUpperCase()} · ${videoIndex + 1}/${videos.length}`}
              </span>
            </div>
          </div>
          <div className="camera-controls">
            <div className="flash" aria-hidden="true">✦</div>
            <div className="dpad" aria-label="Navigasi kenangan">
              <button className="arrow up" aria-label="Video sebelumnya" title="Video sebelumnya" onClick={() => changeVideo(-1)}>▲</button>
              <button className="arrow left" aria-label="Foto sebelumnya" title="Foto sebelumnya" onClick={() => changePhoto(-1)}>◀</button>
              <span className="dpad-center" aria-hidden="true">♡</span>
              <button className="arrow right" aria-label="Foto berikutnya" title="Foto berikutnya" onClick={() => changePhoto(1)}>▶</button>
              <button className="arrow down" aria-label="Video berikutnya" title="Video berikutnya" onClick={() => changeVideo(1)}>▼</button>
            </div>
            <div className="control-hint">FOTO <span>↔</span><br />VIDEO <span>↕</span></div>
          </div>
        </div>
        <div className="camera-bottom">
          <span>WIWINK CAM</span>
          <span className="camera-lights"><i /><i /><i /></span>
        </div>
      </div>
      <div className="row">
        <button className="btn ghost" onClick={onBack}>KEMBALI</button>
        <button className="btn" onClick={onNext}>BACA SURAT →</button>
      </div>
    </div>
  );
}
