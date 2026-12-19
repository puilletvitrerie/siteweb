"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { dureeTexte, type Video } from "@/lib/videos";

// Une vidéo de chantier : miniature + bouton lecture. Rien n'est chargé avant le clic.
// - vidéo hébergée sur le site : lecture dans la carte, avec les sous-titres ;
// - reel Instagram lisible ici : lecteur officiel d'Instagram dans une fenêtre par-dessus la page ;
// - reel avec une musique réservée à Instagram : la carte ouvre le reel sur Instagram (nouvel onglet).

const BLUE = "#3B8FD4";

export default function VideoChantier({ v }: { v: Video }) {
  const [playing, setPlaying] = useState(false);
  const [modal, setModal] = useState(false);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModal(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modal]);

  // Reel dont la musique est réservée à Instagram : Instagram refuse de le lire ici, on l'ouvre chez lui.
  const externe = !v.src && !!v.instagram && !v.lisibleIci;
  const play = () => (v.src ? setPlaying(true) : setModal(true));
  const zone = { position: "absolute", inset: 0, padding: 0, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", display: "block" } as const;
  const iconeInsta = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg>;

  const vignette = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={v.poster} alt="" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <span aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,.45))" }} />
      <span aria-hidden style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 64, height: 64, borderRadius: 999, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(0,0,0,.35)" }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg>
      </span>
      <span aria-hidden style={{ position: "absolute", left: 10, bottom: 10, display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(15,15,15,.72)", color: "#fff", fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999 }}>
        {v.src ? (
          <>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" /><path d="M19 11a7 7 0 0 1-14 0M12 18v3" /></svg>
            Je vous explique{v.duree ? ` · ${dureeTexte(v.duree)}` : ""}
          </>
        ) : externe ? (
          <>
            {iconeInsta}
            Voir sur Instagram ↗
          </>
        ) : (
          <>
            {iconeInsta}
            Reel Instagram
          </>
        )}
      </span>
    </>
  );

  return (
    <figure style={{ margin: 0, background: "#fff", border: "1px solid var(--color-line)", borderRadius: 16, overflow: "hidden" }}>
      <div style={{ position: "relative", aspectRatio: "9 / 16", background: "#1f1d1b" }}>
        {playing && v.src ? (
          <video controls autoPlay playsInline preload="none" poster={v.poster} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", background: "#000" }}>
            <source src={v.src} type="video/mp4" />
            {v.vtt && <track kind="subtitles" src={v.vtt} srcLang="fr" label="Français" default />}
          </video>
        ) : externe ? (
          <a href={`https://www.instagram.com/reel/${v.instagram}/`} target="_blank" rel="noopener noreferrer" aria-label={`Voir la vidéo sur Instagram (nouvel onglet) : ${v.titre}`} style={zone}>
            {vignette}
          </a>
        ) : (
          <button type="button" onClick={play} aria-label={`Lire la vidéo : ${v.titre}`} style={zone}>
            {vignette}
          </button>
        )}
      </div>
      <figcaption style={{ padding: "10px 12px 12px", fontSize: 14, fontWeight: 700, lineHeight: 1.35, color: "var(--color-ink)" }}>{v.titre}</figcaption>

      {modal && v.instagram && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={v.titre}
          onClick={() => setModal(false)}
          style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(15,15,15,.86)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", width: "min(400px, 94vw)", height: "min(88vh, 780px)", background: "#fff", borderRadius: 14, overflow: "hidden" }}>
            <iframe
              src={`https://www.instagram.com/reel/${v.instagram}/embed/`}
              title={`Vidéo Instagram : ${v.titre}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              style={{ width: "100%", height: "100%", border: 0, display: "block" }}
            />
          </div>
          <button
            type="button"
            onClick={() => setModal(false)}
            aria-label="Fermer la vidéo"
            style={{ position: "fixed", top: 14, right: 14, width: 44, height: 44, borderRadius: 999, border: "none", background: "#fff", color: "#1f1d1b", fontSize: 26, lineHeight: "44px", cursor: "pointer" }}
          >
            ×
          </button>
        </div>,
        document.body,
      )}
    </figure>
  );
}
