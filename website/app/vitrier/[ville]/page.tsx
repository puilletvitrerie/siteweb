import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { VILLES, villesVisibles, SHOW_DRAFTS_VILLES } from "@/lib/villes";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import VideoPresentation from "@/components/VideoPresentation";
import PlusInterventions from "@/components/PlusInterventions";

const SITE = "https://www.puilletvitrerie.fr";

function getVille(slug: string) {
  return villesVisibles().find((v) => v.slug === slug);
}

export function generateStaticParams() {
  return villesVisibles().map((v) => ({ ville: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ ville: string }> }): Promise<Metadata> {
  const v = getVille((await params).ville);
  if (!v) return {};
  return {
    title: `Vitrier à ${v.nom}${v.cp.length === 5 ? ` (${v.cp})` : ""} · 7j/7`,
    description: `Vitrier miroitier à ${v.nom} : vitre cassée, double vitrage, vitrage feuilleté, porte d'immeuble, vitrine, miroir. Simple vitrage en moins de 2 h, devis gratuit, 7j/7.`,
    alternates: { canonical: `/vitrier/${v.slug}` },
  };
}

const card: React.CSSProperties = { background: "#fff", border: "1px solid var(--color-line)", borderRadius: 18, padding: "20px 22px" };

export default async function VillePage({ params }: { params: Promise<{ ville: string }> }) {
  const slug = (await params).ville;
  const v = getVille(slug);
  // Ville masquée (pas encore de chantier réel) : on renvoie vers l'accueil plutôt qu'une page 404.
  // Dès que la ville repasse en `publie: true`, la redirection disparaît toute seule.
  if (!v && VILLES.some((x) => x.slug === slug)) permanentRedirect("/");
  if (!v) notFound();
  const autres = villesVisibles().filter((x) => x.slug !== v.slug);

  const embedUrl = v.video?.youtube && `https://www.youtube-nocookie.com/embed/${v.video.youtube}?rel=0&playsinline=1`;

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Vitrerie et miroiterie",
    provider: { "@id": `${SITE}/#entreprise` },
    areaServed: { "@type": "City", name: v.nom, postalCode: v.cp },
  };
  const jsonLd = v.video
    ? [
        service,
        {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: v.video.title,
          description: v.video.title,
          thumbnailUrl: `${SITE}${v.video.poster}`,
          ...(v.video.src ? { contentUrl: `${SITE}${v.video.src}` } : { embedUrl }),
          uploadDate: v.video.date,
        },
        ...(v.video2
          ? [
              {
                "@context": "https://schema.org",
                "@type": "VideoObject",
                name: v.video2.title,
                description: v.video2.title,
                thumbnailUrl: `${SITE}${v.video2.poster}`,
                contentUrl: `${SITE}${v.video2.src}`,
                uploadDate: v.video2.date,
              },
            ]
          : []),
      ]
    : service;

  return (
    <div style={{ background: "var(--color-bg)", color: "var(--color-ink)" }} className="px-5 md:px-14 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-4xl mx-auto">
        {SHOW_DRAFTS_VILLES && !v.publie && (
          <div style={{ background: "#fff4d6", border: "1px solid #f0d58a", color: "#6b5200", borderRadius: 12, padding: "10px 14px", fontSize: 14, marginBottom: 16 }}>
            Brouillon : visible uniquement sur la version d&apos;essai, en attente de validation.
          </div>
        )}
        <div style={{ fontFamily: "var(--font-manrope), system-ui, sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-red)" }}>
          {v.nom} · {v.cp}
        </div>
        <h1 style={{ fontSize: "clamp(30px, 5vw, 54px)", fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.05, margin: "12px 0 16px" }}>
          Vitrier à {v.nom}
        </h1>
        <p style={{ fontSize: 18, color: "var(--color-ink-soft)", maxWidth: 680, lineHeight: 1.6 }}>{v.intro}</p>

        <div className="flex flex-col sm:flex-row gap-3" style={{ margin: "24px 0 36px" }}>
          <a href="tel:0650440673" style={{ background: "var(--color-red)", color: "#fff", padding: "14px 24px", borderRadius: 999, fontWeight: 700, textAlign: "center" }}>Appeler · 06 50 44 06 73</a>
          <Link href="/contact" style={{ border: "1.5px solid var(--color-ink)", color: "var(--color-ink)", padding: "13px 24px", borderRadius: 999, fontWeight: 700, textAlign: "center" }}>Demander un devis gratuit</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-[3fr_2fr] items-start">
          <div style={{ fontSize: 17, lineHeight: 1.7 }}>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 10px" }}>Mes interventions à {v.nom}</h2>
            <ul style={{ paddingLeft: 22, listStyle: "disc", margin: "0 0 20px" }}>
              <li>Remplacement de vitres cassées, à l&apos;identique</li>
              <li>Doubles vitrages fissurés ou embués, sans changer la fenêtre</li>
              <li>Vitrages feuilletés 44.2 pour les portes d&apos;immeuble</li>
              <li>Verres imprimés, martelés et dépolis</li>
              <li>Vitrines de commerce</li>
              <li>Miroirs sur mesure</li>
            </ul>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 10px" }}>Des délais courts</h2>
            <p style={{ margin: "0 0 12px" }}>
              Pour un simple vitrage, j&apos;interviens en urgence en moins de 2 heures. Pour le feuilleté, le double vitrage et les miroirs, fabriqués sur mesure, le remplacement est réalisé sous 24 à 72 heures.
            </p>
            <p style={{ margin: "0 0 20px" }}>
              En attendant, si vous le souhaitez, je peux poser un panneau OSB le jour même pour sécuriser l&apos;ouverture, y compris le week-end.
            </p>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 10px" }}>Particuliers, copropriétés et commerces</h2>
            <p style={{ margin: "0 0 20px" }}>
              J&apos;interviens chez les particuliers, dans les immeubles pour le compte des syndics et des régies, et dans les commerces. Je me rends sur place en toute autonomie, je prends les mesures et j&apos;envoie un devis clair et détaillé.
            </p>
            {v.photoGauche && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={v.photoGauche.src} alt={v.photoGauche.alt} loading="lazy" className="w-full rounded-2xl" style={{ aspectRatio: "4 / 3", objectFit: "cover", objectPosition: v.photoGauche.position }} />
            )}
            {/* Vidéo sous le texte : elle remplit la colonne de gauche, plus courte que celle des photos. */}
            {v.video && (
              <>
                <h2 id="video" style={{ fontSize: 24, fontWeight: 800, margin: "0 0 14px", scrollMarginTop: 160 }}>{v.video2 ? `Mes interventions à ${v.nom} en vidéo` : `Une intervention à ${v.nom} en vidéo`}</h2>
                <figure className="mx-auto max-w-[360px] md:max-w-[300px]">
                  <VideoPresentation src={v.video.src} embedUrl={embedUrl} poster={v.video.poster} title={v.video.title} aspectRatio="9 / 16" />
                  <figcaption style={{ padding: "12px 4px 0", fontSize: 15, lineHeight: 1.5, fontWeight: 700, textAlign: "center" }}>{v.video.title}</figcaption>
                </figure>
                {v.video2 && (
                  <figure className="mx-auto max-w-[360px] md:max-w-[300px]" style={{ marginTop: 28 }}>
                    <VideoPresentation src={v.video2.src} poster={v.video2.poster} title={v.video2.title} aspectRatio="9 / 16" />
                    <figcaption style={{ padding: "12px 4px 0", fontSize: 15, lineHeight: 1.5, fontWeight: 700, textAlign: "center" }}>{v.video2.title}</figcaption>
                  </figure>
                )}
              </>
            )}
          </div>
          <div className="grid gap-4">
            {v.chantiers && v.chantiers.length > 0 && (
              <div>
                <div style={{ fontWeight: 800, marginBottom: 10 }}>
                  {v.chantiers.length > 1 ? `Interventions réalisées à ${v.nom}` : `Intervention réalisée à ${v.nom}`}
                </div>
                <BeforeAfterGallery items={v.chantiers.map((c) => ({ before: c.avant, after: c.apres, ratio: c.ratio, caption: c.caption }))} />
              </div>
            )}
            {v.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={v.photo.src} alt={v.photo.alt} className="w-full rounded-2xl" style={{ maxHeight: 460, objectFit: "cover" }} />
            )}
            <div style={card}>
              <div style={{ fontWeight: 800, marginBottom: 6 }}>Infos pratiques</div>
              <div style={{ fontSize: 15, color: "var(--color-ink-soft)", lineHeight: 1.6 }}>
                Déplacement pour le devis gratuit<br />
                Devis sans engagement<br />
                Lundi au samedi · 7h à 20h<br />
                Dimanche · 8h à 19h<br />
                Dépannage 7j/7<br />
                Assuré RC pro et décennale MAAF
              </div>
            </div>
            <div style={card}>
              <div style={{ fontWeight: 800, marginBottom: 6 }}>Particuliers : pensez à votre assurance</div>
              <div style={{ fontSize: 15, color: "var(--color-ink-soft)", lineHeight: 1.6 }}>
                Avec la garantie bris de glace de votre assurance habitation, seule la franchise reste généralement à votre charge. Appelez-moi, je vous indique les démarches.
              </div>
            </div>
            <div style={card}>
              <div style={{ fontWeight: 800, marginBottom: 6 }}>J&apos;interviens aussi à proximité</div>
              <div style={{ fontSize: 15, color: "var(--color-ink-soft)", lineHeight: 1.6 }}>
                {v.voisines.map((nom, i) => {
                  const page = autres.find((a) => a.nom === nom);
                  return (
                    <span key={nom}>
                      {i > 0 && " · "}
                      {page ? <Link href={`/vitrier/${page.slug}`} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>{nom}</Link> : nom}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {v.texte && v.texte.length > 0 && (
          <div style={{ fontSize: 17, lineHeight: 1.7, marginTop: 32, maxWidth: 760 }}>
            {v.texte.map((bloc) => (
              <section key={bloc.h2}>
                <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 10px" }}>{bloc.h2}</h2>
                {bloc.p.map((para, i) => (
                  <p key={i} style={{ margin: "0 0 14px" }}>{para}</p>
                ))}
                {bloc.liens && bloc.liens.length > 0 && (
                  <div style={{ margin: "4px 0 24px" }}>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>À lire aussi :</div>
                    <div className="flex flex-wrap gap-2">
                      {bloc.liens.map((l) => (
                        <Link key={l.href} href={l.href} style={{ border: "1px solid var(--color-line)", background: "#fff", borderRadius: 999, padding: "8px 14px", fontSize: 14, fontWeight: 600, color: "var(--color-ink)" }}>
                          {l.label} →
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        {/* Liens vers toutes les autres pages de villes : aide Google à les découvrir et à les relier entre elles. */}
        <div style={{ ...card, marginTop: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 12px" }}>Vitrier dans les autres villes où j&apos;interviens</h2>
          <div className="flex flex-wrap gap-2">
            {autres.map((a) => (
              <Link key={a.slug} href={`/vitrier/${a.slug}`} style={{ border: "1px solid var(--color-line)", borderRadius: 999, padding: "8px 14px", fontSize: 14, fontWeight: 600, color: "var(--color-ink)" }}>
                Vitrier à {a.nom}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bas de page : comme sur la page Réalisations, les vidéos Instagram puis l'encadré des réseaux. */}
      <div className={v.video ? "max-w-6xl mx-auto" : "max-w-4xl mx-auto"}>
        {v.video && (
          <div style={{ marginTop: 56 }}>
            <PlusInterventions reels={v.video.autres} />
          </div>
        )}

        {/* Réseaux sociaux : même encadré que sur l'accueil */}
        <div style={{ marginTop: v.video ? 24 : 32, padding: "22px 22px", borderRadius: 18, background: "#fff", border: "1px solid var(--color-line)" }} className="flex flex-col gap-4">
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>Encore plus de vidéos</div>
            <div style={{ fontSize: 14, color: "var(--color-ink-soft)", marginTop: 4 }}>Retrouvez toutes mes interventions sur Instagram, TikTok et YouTube.</div>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a href="https://www.instagram.com/puilletvitrerie" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "12px 20px", borderRadius: 999, background: "var(--color-ink)", color: "#fff", fontWeight: 700, fontSize: 14 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
              Instagram · @puilletvitrerie
            </a>
            <a href="https://www.tiktok.com/@puilletvitrerie" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "12px 20px", borderRadius: 999, background: "var(--color-ink)", color: "#fff", fontWeight: 700, fontSize: 14 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z" /></svg>
              TikTok · @puilletvitrerie
            </a>
            <a href="https://www.youtube.com/@puilletvitrerie" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "12px 20px", borderRadius: 999, background: "var(--color-ink)", color: "#fff", fontWeight: 700, fontSize: 14 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" /></svg>
              YouTube · @puilletvitrerie
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
