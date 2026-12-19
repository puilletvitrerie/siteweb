import VideoChantier from "@/components/VideoChantier";
import { getVideos, rang, type Video } from "@/lib/videos";

// Bloc de vidéos de chantier à glisser dans une page (service, article, ville).
// Défilement horizontal sur téléphone, grille sur ordinateur.
// Les vidéos hébergées sur le site sont décrites pour Google (VideoObject).

const SITE = "https://www.puilletvitrerie.fr";

export function videoJsonLd(videos: Video[]) {
  return videos
    .filter((v) => v.src)
    .map((v) => ({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: v.titre,
      description: v.description ?? v.titre,
      thumbnailUrl: `${SITE}${v.poster}`,
      uploadDate: `${v.date}T08:00:00+01:00`,
      duration: v.duree ? `PT${v.duree}S` : undefined,
      contentUrl: `${SITE}${v.src}`,
      inLanguage: "fr-FR",
      publisher: { "@type": "Organization", name: "Puillet Vitrerie", url: SITE },
    }));
}

export default function VideosChantier({ ids, titre, etroit = false }: { ids: string[]; titre?: string; etroit?: boolean }) {
  // Ordre choisi dans la page, mais les vidéos lisibles sur place passent devant.
  const videos = getVideos(ids).sort((a, b) => rang(a) - rang(b));
  if (videos.length === 0) return null;
  const jsonLd = videoJsonLd(videos);
  const seule = videos.length === 1;
  const cols = etroit || videos.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";

  return (
    <div style={{ margin: "20px 0 24px" }}>
      {jsonLd.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      {titre && <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 10 }}>{titre}</div>}
      {seule ? (
        <div style={{ maxWidth: 320 }}>
          <VideoChantier v={videos[0]} />
        </div>
      ) : (
        <div className={`flex md:grid ${cols} gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 md:scroll-px-0 pb-2 -mx-5 px-5 md:mx-0 md:px-0`} style={etroit ? undefined : { maxWidth: videos.length === 2 ? 680 : undefined }}>
          {videos.map((v) => (
            <div key={v.id} className="snap-start shrink-0 w-[72%] sm:w-[45%] md:w-auto">
              <VideoChantier v={v} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
