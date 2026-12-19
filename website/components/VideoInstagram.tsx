// Une seule vidéo Instagram de Léo, glissée dans un article à l'endroit où le sujet est expliqué.
// Même rendu que les vidéos de la page Réalisations (lecteur officiel d'Instagram).
// Les reels avec une musique de la bibliothèque Instagram s'ouvrent sur Instagram au clic : c'est Instagram qui le décide.

export default function VideoInstagram({ code }: { code: string }) {
  return (
    <div style={{ margin: "24px auto", maxWidth: 340, borderRadius: 16, overflow: "hidden", background: "#fff", border: "1px solid var(--color-line)" }}>
      <iframe
        src={`https://www.instagram.com/reel/${code}/embed`}
        title="Vidéo Instagram de Léo Puillet, vitrier à Lyon"
        loading="lazy"
        allowFullScreen
        scrolling="no"
        style={{ width: "100%", height: 560, border: 0, display: "block" }}
      />
    </div>
  );
}
