import Link from "next/link";

const RED = "#3B8FD4";

export default function Footer() {
  const columns = [
    {
      title: "Services",
      items: [
        { label: "Vitrier en urgence 7j/7", href: "/vitrier-urgence-lyon" },
        { label: "Remplacement de vitre", href: "/remplacement-vitre-lyon" },
        { label: "Double vitrage", href: "/double-vitrage-lyon" },
        { label: "Prix et devis", href: "/prix-vitrier-lyon" },
        { label: "Vitrine cassée", href: "/vitrine-cassee-lyon" },
        { label: "Syndics et régies", href: "/vitrier-syndic-regie-lyon" },
        { label: "Vitrage feuilleté", href: "/verre-feuillete-lyon" },
        { label: "Miroiterie", href: "/miroir-sur-mesure-lyon" },
        { label: "Portes vitrées", href: "/services" },
      ],
    },
    {
      title: "Société",
      items: [
        { label: "À propos", href: "/a-propos" },
        { label: "Réalisations", href: "/realisations" },
        { label: "Blog", href: "/blog" },
        { label: "Avis clients", href: "/#avis" },
        { label: "Zones d'intervention", href: "/#zones" },
        { label: "FAQ", href: "/faq" },
      ],
    },
  ];

  return (
    <footer
      style={{
        background: "#1f1d1b",
        color: "#a8a39a",
        fontFamily: "var(--font-manrope), system-ui, sans-serif",
      }}
    >
      {/* Main content */}
      <div className="px-5 md:px-14" style={{ paddingTop: 48, paddingBottom: 40 }}>

        {/* Brand block — full width on mobile */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontWeight: 800, fontSize: 24, color: "#fff", marginBottom: 10 }}>
            <span style={{ color: RED }}>Puillet</span> Vitrerie
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.65, maxWidth: 340, margin: 0, color: "#a8a39a" }}>
            Artisan vitrier indépendant à Lyon. Dépannage rapide, double vitrage, miroirs et portes vitrées sur-mesure.
          </p>
          {/* Phone CTA visible on mobile */}
          <a
            href="tel:+33650440673"
            className="inline-flex md:hidden"
            style={{
              alignItems: "center", gap: 8,
              marginTop: 20, background: RED, color: "#fff",
              padding: "12px 20px", borderRadius: 999,
              fontWeight: 700, fontSize: 14,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92Z" />
            </svg>
            06 50 44 06 73
          </a>
          {/* Réseaux sociaux */}
          <nav aria-label="Réseaux sociaux de Puillet Vitrerie" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
            {[
              { label: "Instagram", href: "https://www.instagram.com/puilletvitrerie" },
              { label: "TikTok", href: "https://www.tiktok.com/@puilletvitrerie" },
              { label: "YouTube", href: "https://www.youtube.com/@puilletvitrerie" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/leopuilletvitrerie" },
              { label: "Facebook", href: "https://www.facebook.com/61584527427933" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={`Puillet Vitrerie sur ${s.label}`}
                className="hover:text-white transition-colors"
                style={{
                  color: "#a8a39a",
                  border: "1px solid rgba(255,255,255,.15)",
                  borderRadius: 999,
                  padding: "8px 14px",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Link columns — 2 cols on mobile, 3 cols (with Contact) on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8" style={{ marginBottom: 40 }}>
          {columns.map((col) => (
            <div key={col.title}>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 13, marginBottom: 14, letterSpacing: "0.02em" }}>
                {col.title}
              </div>
              <div style={{ display: "grid", gap: 11, fontSize: 14 }}>
                {col.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    style={{ color: "#a8a39a" }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Contact column — hidden on mobile (phone CTA replaces it), visible on desktop */}
          <div className="hidden md:block">
            <div style={{ color: "#fff", fontWeight: 600, fontSize: 13, marginBottom: 14, letterSpacing: "0.02em" }}>
              Contact
            </div>
            <div style={{ display: "grid", gap: 11, fontSize: 14 }}>
              {[
                { label: "06 50 44 06 73", href: "tel:+33650440673" },
                { label: "puilletvitrerie@gmail.com", href: "mailto:puilletvitrerie@gmail.com" },
                { label: "Lyon & métropole", href: "/#zones" },
                { label: "Devis gratuit", href: "/contact" },
              ].map((item) => (
                <Link key={item.label} href={item.href} style={{ color: "#a8a39a" }} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: 20,
            borderTop: "1px solid rgba(255,255,255,.08)",
            fontSize: 12,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
          className="md:flex-row md:justify-between"
        >
          <div>Puillet Vitrerie · Lyon &amp; métropole (60 km) · Lun–Sam 7h–20h · Dim 8h–19h · urgences 7j/7 · SIRET 995 238 169 00016</div>
          <Link href="/mentions-legales" style={{ color: "#a8a39a", textDecoration: "underline" }} className="hover:text-white">
            Mentions légales
          </Link>
          <Link href="/confidentialite" style={{ color: "#a8a39a", textDecoration: "underline" }} className="hover:text-white">
            Confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
