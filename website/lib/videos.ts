// Vidéos de chantier affichées sur le site.
// Deux sortes :
// - `src` : vidéo hébergée sur le site. Uniquement la voix de Léo et le bruit du chantier,
//   JAMAIS de musique du commerce (les musiques des reels n'ont de licence que sur Instagram).
// - `instagram` : reel Instagram. La musique reste sous la licence d'Instagram.
//   * `lisibleIci` : le lecteur officiel d'Instagram accepte de le lire sur le site (fenêtre par-dessus la page).
//   * sinon (musique de la bibliothèque Instagram) : Instagram refuse de le lire ailleurs que chez lui,
//     la carte ouvre donc directement le reel sur Instagram, dans un nouvel onglet.
//   Rien n'est chargé chez Instagram avant le clic du visiteur.
// Règle : une ville dans un titre seulement si elle est confirmée (voir photos-chantiers/villes.csv).

export type Sujet = "arme" | "feuillete" | "copro" | "urgence" | "mastic" | "speciaux" | "double" | "miroir";

export const SUJETS: { id: Sujet; titre: string }[] = [
  { id: "urgence", titre: "Urgences : vitre cassée remplacée vite" },
  { id: "feuillete", titre: "Verre feuilleté et mise aux normes" },
  { id: "copro", titre: "Copropriétés : portes d'allée et parties communes" },
  { id: "arme", titre: "Vitrage armé" },
  { id: "mastic", titre: "Pose au mastic traditionnel" },
  { id: "speciaux", titre: "Verres spéciaux : Stopsol, imprimé, martelé" },
  { id: "double", titre: "Double vitrage" },
  { id: "miroir", titre: "Miroirs" },
];

export type Video = {
  id: string;
  titre: string;
  date: string; // AAAA-MM-JJ, date de publication
  sujet: Sujet;
  poster: string;
  // Vidéo hébergée sur le site (voix seule)
  src?: string;
  vtt?: string; // sous-titres
  duree?: number; // secondes
  description?: string; // une phrase, pour Google (VideoObject)
  // Reel Instagram : code de l'adresse instagram.com/reel/CODE
  instagram?: string;
  lisibleIci?: boolean;
};

// Reels que le lecteur d'Instagram accepte de lire sur un autre site (vérifié le 19/12/2026 :
// audio d'origine ou musique autorisée). Les autres ont une musique de la bibliothèque Instagram.
const LISIBLES_ICI = new Set(["DfxaK8woO5o", "DdjinFqKpuG", "DcbOYhoo9LT", "DcRFiu0Im4O", "DcJauccKllQ", "DbtQ7v-oGGN", "DbbbSo2IQ-7", "DbWNGekK1LB", "Da7wbV2Ioz9"]);

const F = (id: string, o: Omit<Video, "id" | "poster" | "src" | "vtt">): Video => ({
  id,
  poster: `/videos/chantiers/${id}.jpg`,
  src: `/videos/chantiers/${id}.mp4`,
  vtt: `/videos/chantiers/${id}.vtt`,
  ...o,
});
const I = (code: string, date: string, sujet: Sujet, titre: string): Video => ({
  id: code,
  instagram: code,
  lisibleIci: LISIBLES_ICI.has(code),
  poster: `/videos/reels/${code}.jpg`,
  date,
  sujet,
  titre,
});

export const VIDEOS: Video[] = [
  // Vidéos hébergées sur le site (fichiers d'origine du téléphone, voix seule)
  F("vitrages-armes-menuiserie-fer", {
    titre: "Deux vitrages armés remplacés sur une ancienne menuiserie en fer",
    date: "2026-12-16",
    sujet: "arme",
    duree: 32,
    description: "Léo explique ce qu'est un vitrage armé, à grande ou à petite maille, et remplace deux vitrages armés vandalisés sur une ancienne menuiserie en fer.",
    instagram: "DhBCTDUhmH6",
  }),
  F("stopsol-ecully", {
    titre: "Écully : vitrage Stopsol extra clair remplacé après un cambriolage",
    date: "2026-12-15",
    sujet: "speciaux",
    duree: 33,
    description: "Après un cambriolage à Écully, Léo remplace à l'identique un vitrage Stopsol extra clair, un verre à fine couche métallique qui renvoie une partie de la chaleur du soleil.",
    instagram: "Dg-ewg5BEcl",
  }),
  F("porte-immeuble-8-mm-feuillete-44-2", {
    titre: "Porte d'immeuble : simple vitrage de 8 mm remplacé par un feuilleté 44.2",
    date: "2026-12-03",
    sujet: "feuillete",
    duree: 45,
    description: "Après un acte de vandalisme, Léo remplace un simple vitrage de 8 mm qui n'était pas aux normes par un verre feuilleté 44.2 : deux verres de 4 mm avec un film au milieu.",
    instagram: "DgfmQLuBxl-",
  }),
  F("urgence-vitre-cassee-pompiers", {
    titre: "Vitre cassée par les pompiers : remplacée en moins de 2 heures, au mastic",
    date: "2026-11-26",
    sujet: "urgence",
    duree: 39,
    description: "Les pompiers ont dû casser une vitre au quatrième étage. Le samedi matin, Léo recoupe un verre de son stock sur place et le pose au mastic traditionnel en moins de 2 heures.",
    instagram: "DgM-cQoh6_i",
  }),
  F("oullins-bas-porte-allee", {
    titre: "Oullins-Pierre-Bénite : bas de porte d'allée en verre feuilleté remplacé",
    date: "2026-12-14",
    sujet: "feuillete",
    duree: 33,
    description: "Un coup de pied a fissuré le vitrage feuilleté du bas d'une porte d'allée. Léo explique le rôle du film PVB entre les deux verres et remplace le vitrage en moins de 24 heures.",
    instagram: "Dg74z7RhB-O",
  }),
  F("bron-porte-hall", {
    titre: "Bron : vitrage de porte de hall fissuré par un caillou, remplacé en moins de 24 heures",
    date: "2026-12-17",
    sujet: "feuillete",
    duree: 25,
    description: "Un caillou a fissuré le vitrage d'une porte de hall à Bron. Léo explique le verre feuilleté, deux verres de 4 mm avec un film plastique qui retient les éclats.",
    instagram: "DhDnI4-BhcB",
  }),

  // Reels Instagram (lecteur Instagram)
  I("Dg43G8noIdw", "2026-12-13", "speciaux", "Saint-Fons : vitrage imprimé 200 avec aérateur dans un local poubelles"),
  I("Dgp4WpJBldX", "2026-12-07", "double", "Porte d'allée : double vitrage isolant feuilleté 44.2 sur les deux faces"),
  I("DgnqesVBQ_4", "2026-12-06", "urgence", "Vitrage brisé par une pierre, recoupé sur place et remplacé en moins de 2 heures"),
  I("DgXz2qUI3Sh", "2026-11-30", "urgence", "Vitrage brisé par une pierre : le stock du camion fait gagner du temps"),
  I("DgIY1TLBOAk", "2026-11-24", "arme", "Vitrage armé à grande maille : dépose, démasticage et pose"),
  I("DfxaK8woO5o", "2026-11-15", "urgence", "Vitre cassée : je vous explique comment ça se passe en 40 secondes"),
  I("DfFbmkXBpLR", "2026-10-29", "copro", "Vitrage vandalisé remplacé en moins de 2 heures grâce au stock du camion"),
  I("De9xPhfBzmz", "2026-10-26", "feuillete", "Coup de pied dans un vitrage feuilleté : personne n'est passé à travers"),
  I("De6aIE3I6Iq", "2026-10-25", "urgence", "Vitrage explosé par un courant d'air, remplacé en moins de 2 heures"),
  I("DewybqyBuXG", "2026-10-21", "feuillete", "Pierre lancée sur un vitrage feuilleté : le verre a retenu l'impact"),
  I("DepNkwEIxbk", "2026-10-18", "urgence", "Vitrage brisé par une pierre, recoupé sur place à la bonne dimension"),
  I("Dej6YvZBPck", "2026-10-16", "urgence", "Vitrage cassé lors d'un déménagement, remplacé en moins de 24 heures"),
  I("DehXr88oqIK", "2026-10-15", "feuillete", "Vitrage feuilleté de 2,50 m de haut remplacé après un coup de pied"),
  I("Dd9MfG_oqD0", "2026-10-01", "mastic", "Courant d'air : dépose, démasticage et découpe précise sur place"),
  I("Dd4CGY7h-Es", "2026-09-29", "miroir", "Miroir remplacé en moins de 24 heures"),
  I("Dd1i8oihFqo", "2026-09-28", "feuillete", "Vitrage feuilleté fissuré par un coup de pied : le film a tenu le verre"),
  I("DdjinFqKpuG", "2026-09-21", "copro", "Vitrage vandalisé remplacé le jour même dans une copropriété"),
  I("DdRg-DpqtCr", "2026-09-14", "copro", "Vitrage brisé d'un coup de pied, remplacé à l'identique en moins de 24 heures"),
  I("Dc_fiV6oEWO", "2026-09-07", "mastic", "Verre recoupé sur place et posé au mastic traditionnel en moins de 2 heures"),
  I("DceA8RZoa88", "2026-08-25", "mastic", "Remplacement à l'identique avec pose au mastic traditionnel"),
  I("DcbOYhoo9LT", "2026-08-24", "urgence", "Découpe du verre sur place et remise en place des parcloses"),
  I("DcRFiu0Im4O", "2026-08-20", "copro", "Vitrage de porte de hall remplacé en moins de 24 heures"),
  I("DcMDIG1oYLW", "2026-08-18", "feuillete", "Rillieux-la-Pape : vitrage feuilleté de plus de 150 kg dans un hall"),
  I("DcJauccKllQ", "2026-08-17", "urgence", "Lundi soir la vitre explose, elle est changée le lendemain matin"),
  I("Db_Y9uvsi-a", "2026-08-13", "copro", "Intervention en moins de 24 heures pour une gestionnaire de copropriété"),
  I("Db6PKP9KWxz", "2026-08-11", "copro", "Vitrage remplacé en moins de 24 heures à la demande du syndic"),
  I("DbtQ7v-oGGN", "2026-08-06", "copro", "Remplacement de vitrage demandé par une gestionnaire de copropriété"),
  I("DbbbSo2IQ-7", "2026-07-30", "urgence", "Vitrage remplacé moins de 24 heures après la déclaration du sinistre"),
  I("DbYf72-IeeT", "2026-07-29", "double", "Vitrage isolant remplacé en moins de 24 heures"),
  I("DbWNGekK1LB", "2026-07-28", "copro", "Vitrage vandalisé remplacé à l'identique en moins de 2 heures"),
  I("DbTexuQIAyx", "2026-07-27", "copro", "Acte de vandalisme : vitrage remplacé pour la gestionnaire en moins de 2 heures"),
  I("DbP-7v9IY92", "2026-07-26", "feuillete", "Vitrage feuilleté frappé au marteau, remplacé en moins de 24 heures"),
  I("DbOMYD0oBuJ", "2026-07-25", "copro", "Porte d'allée vandalisée remplacée à l'identique en moins de 24 heures"),
  I("DbD5wBfoPak", "2026-07-21", "urgence", "Vitrage cassé remplacé, et le second vitrage qui ne tenait plus reposé"),
  I("Da-QgZFIO2A", "2026-07-19", "copro", "Porte d'allée vandalisée : vitrage remplacé à l'identique"),
  I("Da7wbV2Ioz9", "2026-07-18", "copro", "Demande reçue le matin, vitrage remplacé l'après-midi même"),
  I("Da7X_quqRq2", "2026-07-18", "mastic", "Menuiserie en bois ancienne : vitrage remplacé, bas comblé au mastic"),
  I("DalTPoGoqSi", "2026-07-09", "urgence", "Vitrage cassé par un courant d'air, remplacé à l'identique"),
  I("DaiaAhqoKME", "2026-07-08", "urgence", "Courant d'air : vitrage remplacé en moins de 24 heures"),
  I("DagDwXOK7DL", "2026-07-07", "urgence", "Vitrage remplacé à l'identique après un courant d'air"),
  I("DadJ81jIv09", "2026-07-06", "copro", "Vitrage de copropriété vandalisé, remplacé en moins de 2 heures"),
  I("DaZ5B1fKJD-", "2026-07-05", "copro", "Porte d'allée vandalisée remplacée en moins de 24 heures"),
  I("DYzlMbSILH_", "2026-05-26", "feuillete", "Pourquoi cet homme a cassé ce vitrage au marteau ?"),
  I("DYPpwezoNDU", "2026-05-12", "feuillete", "Vitrage feuilleté 44.2 frappé au marteau, remplacé à l'identique"),
  I("DX1jgblI3Z1", "2026-05-02", "mastic", "Après un cambriolage : verre clair de 4 mm posé au mastic traditionnel"),
  I("DXof_zLCBg9", "2026-04-27", "speciaux", "Verre martelé recoupé sur place et remplacé à l'identique"),
  I("DW3hQmpCDPb", "2026-04-08", "copro", "Porte d'allée : verre feuilleté 44.2 remplacé à l'identique"),
  I("DWjsAuKCEiy", "2026-03-31", "miroir", "Miroir d'ascenseur cassé : miroir 4 mm bords polis avec film de sécurité"),
  I("DWg5JDaK7id", "2026-03-30", "miroir", "Miroir convexe homologué de 500 mm remplacé"),
  I("DWd16u2iF_E", "2026-03-29", "mastic", "Petits carreaux remplacés par du verre clair de 4 mm posé au mastic"),
];

export function getVideos(ids: string[]): Video[] {
  return ids.map((id) => {
    const v = VIDEOS.find((x) => x.id === id);
    if (!v) throw new Error(`Vidéo inconnue : ${id}`);
    return v;
  });
}

export const dureeTexte = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

// Ordre d'affichage : d'abord les vidéos lues sur le site (Léo explique), puis les reels lisibles ici,
// puis ceux qui s'ouvrent sur Instagram.
export function rang(v: Video): number {
  if (v.src) return 0;
  return v.lisibleIci ? 1 : 2;
}
