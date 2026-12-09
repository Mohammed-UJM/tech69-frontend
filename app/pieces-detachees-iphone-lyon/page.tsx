import type { Metadata } from "next";
import ContactButtons from "@/components/ContactButtons";

const url = "https://www.tech-69.fr/pieces-detachees-iphone-lyon";

export const metadata: Metadata = {
title: "Écrans iPhone en pièces détachées à Lyon 9 | Tech69",
description:
"Écrans iPhone LCD et OLED vendus seuls, du SE à l'iPhone 16e. Prix affichés, disponibilité sur WhatsApp. Boutique Tech69 à Vaise, Lyon 9.",
alternates: { canonical: url },
};

type Ligne = [string, string];

const modeles: [string, Ligne[]][] = [
["iPhone SE2 / SE3", [["LCD", "34,90"]]],
["iPhone 11", [["LCD", "36,90"]]],
["iPhone 11 Pro", [["LCD", "36,90"], ["Soft OLED", "81,90"]]],
["iPhone 11 Pro Max", [["LCD", "37,90"], ["Soft OLED", "71,90"]]],
["iPhone 12 mini", [["LCD", "43,90"], ["Hard OLED", "61,90"]]],
["iPhone 12 / 12 Pro", [["LCD", "40,90"], ["Soft OLED", "73,90"]]],
["iPhone 12 Pro Max", [["LCD", "42,90"], ["Soft OLED", "75,90"]]],
["iPhone 13 mini", [["LCD", "41,90"]]],
["iPhone 13", [["LCD", "38,90"], ["Soft OLED", "74,90"]]],
["iPhone 13 Pro", [["LCD", "39,90"], ["Soft OLED", "78,90"]]],
["iPhone 13 Pro Max", [["LCD", "40,90"], ["Soft OLED", "76,90"]]],
["iPhone 14", [["LCD", "38,90"], ["Soft OLED", "74,90"]]],
["iPhone 14 Plus", [["LCD", "39,90"], ["Soft OLED", "76,90"]]],
["iPhone 14 Pro", [["LCD", "40,90"], ["Soft OLED", "79,90"]]],
["iPhone 14 Pro Max", [["LCD", "43,90"], ["Soft OLED", "78,90"]]],
["iPhone 15", [["LCD", "40,90"], ["Soft OLED", "78,90"]]],
["iPhone 15 Plus", [["LCD", "41,90"], ["Soft OLED", "79,90"]]],
["iPhone 15 Pro", [["LCD", "41,90"], ["Soft OLED", "78,90"]]],
["iPhone 15 Pro Max", [["LCD", "43,90"], ["Soft OLED", "77,90"]]],
["iPhone 16", [["LCD", "40,90"], ["Soft OLED", "78,90"]]],
["iPhone 16 Plus", [["LCD", "42,90"], ["Soft OLED", "80,90"]]],
["iPhone 16 Pro", [["LCD", "44,90"], ["Soft OLED", "94,90"]]],
["iPhone 16 Pro Max", [["LCD", "44,90"], ["Soft OLED", "106,90"]]],
["iPhone 16e", [["LCD", "39,90"], ["Soft OLED", "74,90"]]],
];

function lienWhatsApp(modele: string, qualite: string, prix: string) {
const texte = `Bonjour, je souhaite commander l'écran ${qualite} pour ${modele} à ${prix} €.`;
return `https://wa.me/33783963279?text=${encodeURIComponent(texte)}`;
}

export default function PiecesDetacheesIphoneLyon() {
return (
<div className="w-full">
<header className="bg-primary text-white py-10 px-4 text-center">
<h1 className="text-3xl md:text-4xl font-bold mb-3 max-w-3xl mx-auto">
Écrans iPhone en pièces détachées à Lyon 9
</h1>
<p className="text-lg mb-6 max-w-2xl mx-auto">
Écrans LCD et OLED vendus seuls, du SE à l&apos;iPhone 16e. Prix
affichés.
</p>
<ContactButtons page="pieces-detachees-iphone-lyon" />
</header>

<p className="bg-gray-100 text-center text-sm py-3 px-4 text-gray-800">
<strong>4,8/5 sur 533 avis Google</strong> · 7 Grande Rue de Vaise,
69009 Lyon · Lun-Ven 9h-19h30 · Sam 10h-19h30 · Dimanche fermé
</p>

<div className="max-w-5xl mx-auto px-4 py-8 text-gray-800">
<p className="mb-6">
Vente de pièces seules, écrans compatibles. Demandez la
disponibilité sur WhatsApp avant de vous déplacer à la boutique.
</p>
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
{modeles.map(([modele, lignes]) => (
<section
key={modele}
className="border border-gray-200 rounded-lg p-4 bg-white"
>
<h2 className="text-lg font-bold text-secondary mb-2">
{modele}
</h2>
{lignes.map(([qualite, prix]) => (
<div
key={qualite}
className="flex items-center gap-2 py-2 border-t border-gray-100"
>
<span className="flex-1">Écran {qualite}</span>
<strong>{prix} €</strong>
<a
href={lienWhatsApp(modele, qualite, prix)}
className="bg-green-600 text-white text-sm rounded px-3 py-1"
>
Commander
</a>
</div>
))}
</section>
))}
</div>
</div>
</div>
);
}
