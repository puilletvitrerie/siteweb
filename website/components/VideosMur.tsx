import VideoChantier from "@/components/VideoChantier";
import { videoJsonLd } from "@/components/VideosChantier";
import { rang, SUJETS, VIDEOS } from "@/lib/videos";

// Toutes les vidéos de chantier, rangées par sujet (page Réalisations).
// Dans chaque sujet : d'abord les vidéos où Léo explique (hébergées sur le site), puis les reels lisibles ici,
// puis ceux qui s'ouvrent sur Instagram ; les plus récents d'abord.

export default function VideosMur() {
  const jsonLd = videoJsonLd(VIDEOS);
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {SUJETS.map((s) => {
        const liste = VIDEOS.filter((v) => v.sujet === s.id).sort((a, b) => rang(a) - rang(b) || b.date.localeCompare(a.date));
        if (liste.length === 0) return null;
        return (
          <section key={s.id} style={{ marginBottom: 36 }}>
            <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 12px" }}>
              {s.titre} <span style={{ fontWeight: 600, fontSize: 15, color: "var(--color-ink-soft)" }}>({liste.length})</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {liste.map((v) => (
                <VideoChantier key={v.id} v={v} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
