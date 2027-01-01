import type { Metadata } from "next";
import ContactButtons from "@/components/ContactButtons";

const url = "https://www.tech-69.fr/pieces-detachees-pc-portable-lyon";

export const metadata: Metadata = {
  title: "Écrans et batteries de PC portable en pièces détachées à Lyon 9 | Tech69",
  description:
    "Écrans et batteries pour PC portables HP, Dell, Lenovo, Asus et Acer, vendus seuls. Écrans à partir de 69 €, batteries à partir de 59 €. Boutique Tech69 à Vaise, Lyon 9.",
  alternates: { canonical: url },
};

const PRIX_ECRAN = 69;
const PRIX_BATTERIE = 59;

const ecrans: [string, string][] = [
  ["14 pouces", "HP EliteBook 840, Lenovo ThinkPad T480s, T490, T14…"],
  ["15,6 pouces", "HP 15 et 250, Dell Inspiron 15, Acer Aspire 3…"],
  ["17,3 pouces", "HP 17…"],
];

const batteries: [string, [string, string][]][] = [
  [
    "HP",
    [
      ["HS04", "250 G4 et G5, 15-ay, 15-ba"],
      ["JC04", "250 G6, 15-bs, 15-bw"],
      ["HT03XL", "250 G7, 15-da, 15-db, 14-cf, 14-cm, 17-by"],
      ["RI04", "ProBook 450 G3"],
      ["CS03XL", "EliteBook 840 G3"],
      ["SS03XL", "EliteBook 840 G5 et G6"],
    ],
  ],
  [
    "Dell",
    [
      ["WDX0R", "Inspiron 15 (5567, 5568, 5570), Vostro 5468 et 5568, Latitude 3490 et 3590"],
      ["GJKNX", "Latitude 5480, 5490, 5590"],
      ["F3YGT", "Latitude 7480 et 7490"],
    ],
  ],
  [
    "Lenovo",
    [
      ["L17M2PB3", "V130"],
      ["L17C3P52", "ThinkPad L480, L490, L14, L15"],
      ["L17L3P71", "ThinkPad T480s"],
      ["L18C3P71", "ThinkPad T490, T14 (G1, G2)"],
    ],
  ],
  [
    "Asus",
    [
      ["A31N1519", "R540"],
      ["C21N1347", "X555"],
      ["B41N1711", "TUF Gaming FX503 et FX705"],
    ],
  ],
  [
    "Acer",
    [
      ["AP16M5J", "Aspire 3 (A315)"],
      ["AL14A32", "Aspire E15 (E5-531, E5-571)"],
    ],
  ],
];

function lienWhatsApp(piece: string) {
  const texte = `Bonjour, je souhaite commander ${piece}. Le modèle de mon PC est : `;
  return `https://wa.me/33783963279?text=${encodeURIComponent(texte)}`;
}

function Ligne({ titre, detail, prix, piece }: { titre: string; detail: string; prix: number; piece: string }) {
  return (
    <div className="flex items-center gap-3 py-3 border-t border-gray-100">
      <div className="flex-1">
        <p className="font-semibold">{titre}</p>
        <p className="text-sm text-gray-600">{detail}</p>
      </div>
      <p className="text-right whitespace-nowrap">
        à partir de <strong>{prix} €</strong>
      </p>
      <a
        href={lienWhatsApp(piece)}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-600 text-white text-sm rounded px-3 py-1"
      >
        Commander
      </a>
    </div>
  );
}

export default function PiecesDetacheesPcPortableLyon() {
  return (
    <div className="w-full">
      <header className="bg-primary text-white py-10 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 max-w-3xl mx-auto">
          Écrans et batteries de PC portable en pièces détachées à Lyon 9
        </h1>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Pièces vendues seules pour HP, Dell, Lenovo, Asus et Acer. Écrans à partir de {PRIX_ECRAN} €, batteries à
          partir de {PRIX_BATTERIE} €.
        </p>
        <ContactButtons page="pieces-detachees-pc-portable-lyon" />
      </header>

      <p className="bg-gray-100 text-center text-sm py-3 px-4 text-gray-800">
        <strong>4,8/5 sur 533 avis Google</strong> · 7 Grande Rue de Vaise, 69009 Lyon · Lun-Ven 9h-19h30 · Sam
        10h-19h30 · Dimanche fermé
      </p>

      <div className="max-w-3xl mx-auto px-4 py-8 text-gray-800">
        <p className="mb-8">
          Vente de pièces seules, compatibles. Le prix exact dépend du modèle. Relevez la référence inscrite sur votre
          pièce d&apos;origine, puis demandez la disponibilité sur WhatsApp avant de vous déplacer à la boutique.
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-secondary mb-3">Écrans</h2>
          {ecrans.map(([taille, exemples]) => (
            <Ligne
              key={taille}
              titre={`Dalle ${taille}`}
              detail={exemples}
              prix={PRIX_ECRAN}
              piece={`un écran ${taille} (à partir de ${PRIX_ECRAN} €)`}
            />
          ))}
        </section>

        <h2 className="text-2xl font-bold text-secondary mb-3">Batteries</h2>
        {batteries.map(([marque, lignes]) => (
          <section key={marque} className="mb-6">
            <h3 className="text-lg font-bold mb-1">{marque}</h3>
            {lignes.map(([reference, modeles]) => (
              <Ligne
                key={reference}
                titre={`Batterie ${reference}`}
                detail={`${marque} ${modeles}`}
                prix={PRIX_BATTERIE}
                piece={`la batterie ${reference} pour ${marque} (à partir de ${PRIX_BATTERIE} €)`}
              />
            ))}
          </section>
        ))}

        <p className="mt-8">Votre référence n&apos;est pas dans la liste ? Envoyez-nous une photo sur WhatsApp.</p>
        <p className="mt-6 text-sm text-gray-500">
          Tech69 est un commerce indépendant. HP, Dell, Lenovo, Asus et Acer sont des marques de leurs propriétaires ;
          leurs noms servent seulement à indiquer la compatibilité.
        </p>
      </div>
    </div>
  );
}
