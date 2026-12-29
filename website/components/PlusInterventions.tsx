import { REELS, type CodeReel } from "@/lib/reels";

// Bas de page : « Voir plus d'interventions » et quelques vidéos Instagram (demande de Léo, 29/12/2026).
// Même lecteur que « Mes chantiers en vidéo » sur la page Réalisations. Ne pas y remettre le chantier déjà montré sur la page.
// Trois vidéos côte à côte quand la place suffit, sinon elles défilent avec le doigt.
export default function PlusInterventions({ reels }: { reels: CodeReel[] }) {
  return (
    <section>
      <h2 style={{ fontSize: "clamp(22px, 2.6vw, 32px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 16px" }}>
        Voir plus{" "}
        <span style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif", fontStyle: "italic", fontWeight: 400 }}>d&apos;interventions</span>
      </h2>
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-5 md:scroll-pl-0 pb-2 -mx-5 px-5 md:mx-0 md:px-0">
        {reels.map((id) => (
          <div key={id} className="snap-start shrink-0 grow basis-[305px] lg:basis-[290px]" style={{ maxWidth: 374, borderRadius: 16, overflow: "hidden", background: "#fff", border: "1px solid var(--color-line)" }}>
            <iframe
              src={`https://www.instagram.com/reel/${id}/embed`}
              title={`Vidéo Instagram : ${REELS[id]}`}
              loading="lazy"
              allowFullScreen
              scrolling="no"
              style={{ width: "100%", height: 560, border: 0, display: "block" }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
