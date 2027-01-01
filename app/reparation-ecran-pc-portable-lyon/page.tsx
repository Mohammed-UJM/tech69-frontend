import type { Metadata } from "next";
import ContactButtons from "@/components/ContactButtons";
import RepairSearchForm from "@/components/sections/RepairSearchForm";

const url = "https://www.tech-69.fr/reparation-ecran-pc-portable-lyon";

export const metadata: Metadata = {
title: "Changement d'écran PC portable et MacBook à Lyon 9 | Tech69",
description:
"Écran de PC portable ou MacBook cassé ? Changement à Vaise (Lyon 9) : PC dès 69 €, MacBook Air et Pro dès 229 €. Appelez le 07 83 96 32 79.",
alternates: { canonical: url },
};

const faq: [string, string][] = [
[
"Combien coûte un changement d'écran de PC portable ?",
"À partir de 69 €, pose comprise. Le prix dépend du modèle, de la taille et du type d'écran : nous vous l'annonçons avant toute intervention, vous êtes libre de refuser.",
],
[
"Combien coûte un écran de MacBook Air ou MacBook Pro ?",
"Pose comprise : à partir de 229 € en 13 pouces, 399 € pour le MacBook Air 15 pouces, 449 € pour le MacBook Pro 14 pouces et 479 € pour le MacBook Pro 16 pouces. Envoyez le numéro du modèle (il commence par A, sous le Mac) pour avoir le prix exact.",
],
[
"Que dois-je indiquer pour avoir un prix ?",
"La marque et le modèle de l'ordinateur (souvent écrits sous le PC), et une photo de l'écran. Envoyez-les sur WhatsApp au 07 83 96 32 79.",
],
[
"Combien de temps faut-il ?",
"Cela dépend de la disponibilité de l'écran pour votre modèle. Nous vous donnons le délai avant de commencer.",
],
];

const jsonLd = {
"@context": "https://schema.org",
"@graph": [
{
"@type": "Service",
name: "Changement d'écran PC portable",
serviceType: "Réparation d'ordinateur portable",
url,
provider: {
"@type": "LocalBusiness",
"@id": "https://www.tech-69.fr/#tech69",
name: "Tech69",
telephone: "+33783963279",
address: {
"@type": "PostalAddress",
streetAddress: "7 Grande Rue de Vaise",
postalCode: "69009",
addressLocality: "Lyon",
addressCountry: "FR",
},
},
areaServed: { "@type": "City", name: "Lyon" },
offers: [
{
"@type": "Offer",
price: "69.00",
priceCurrency: "EUR",
description: "PC portable : à partir de 69 €, pose comprise",
},
{
"@type": "Offer",
price: "229.00",
priceCurrency: "EUR",
description: "MacBook Air et Pro : à partir de 229 €, pose comprise",
},
],
},
{
"@type": "FAQPage",
mainEntity: faq.map(([q, a]) => ({
"@type": "Question",
name: q,
acceptedAnswer: { "@type": "Answer", text: a },
})),
},
],
};

export default function ReparationEcranPcPortableLyon() {
return (
<div className="w-full">
<header className="bg-primary text-white py-10 px-4 text-center">
<h1 className="text-3xl md:text-4xl font-bold mb-3 max-w-3xl mx-auto">
Changement d&apos;écran PC portable et MacBook à Lyon 9 (Vaise)
</h1>
<p className="text-lg mb-6 max-w-2xl mx-auto">
PC portable à partir de 69 €, MacBook Air et Pro à partir de 229 €,
pose comprise. Prix annoncé avant l&apos;intervention.
</p>
<ContactButtons page="reparation-ecran-pc-portable-lyon" />
</header>

<div className="px-4">
  <RepairSearchForm appareil="Ordinateur" />
</div>

<p className="bg-gray-100 text-center text-sm py-3 px-4 text-gray-800">
<strong>4,8/5 sur 533 avis Google</strong> · 7 Grande Rue de Vaise,
69009 Lyon · Lun-Ven 9h-19h30 · Sam 10h-19h30 · Dimanche fermé
</p>

<div className="max-w-3xl mx-auto px-4 py-8 space-y-10 text-gray-800">
<section>
<h2 className="text-2xl font-bold text-secondary mb-2">
Écran de PC portable cassé ?
</h2>
<p>
Écran fissuré, taches noires, lignes sur l&apos;image ou écran qui
reste noir : Tech69 examine votre ordinateur en boutique, à Vaise
(Lyon 9e), et vous indique le prix avant d&apos;intervenir.
</p>
</section>

<section>
<h2 className="text-2xl font-bold text-secondary mb-2">
Écran MacBook Air et MacBook Pro
</h2>
<p className="mb-2">
Changement d&apos;écran, pose comprise. Le prix exact vous est
annoncé selon le modèle.
</p>
<ul className="list-disc pl-6 space-y-1">
<li>MacBook Air et Pro 13 pouces : à partir de 229 €</li>
<li>MacBook Air 15 pouces : à partir de 399 €</li>
<li>MacBook Pro 14 pouces : à partir de 449 €</li>
<li>MacBook Pro 16 pouces : à partir de 479 €</li>
</ul>
</section>

<section>
<h2 className="text-2xl font-bold text-secondary mb-2">
Comment ça se passe
</h2>
<ol className="list-decimal pl-6 space-y-1">
<li>
Envoyez sur WhatsApp la marque, le modèle et une photo de
l&apos;écran.
</li>
<li>Venez à la boutique avec l&apos;ordinateur.</li>
<li>Nous vérifions la panne et vous annonçons le prix.</li>
<li>Si vous êtes d&apos;accord, nous changeons l&apos;écran.</li>
</ol>
</section>

<section>
<h2 className="text-2xl font-bold text-secondary mb-3">
Questions fréquentes
</h2>
<div className="space-y-2">
{faq.map(([q, a]) => (
<details
key={q}
className="border border-gray-200 rounded-lg px-4 py-3"
>
<summary className="font-semibold cursor-pointer">{q}</summary>
<p className="mt-2">{a}</p>
</details>
))}
</div>
</section>
</div>

<script
type="application/ld+json"
dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
</div>
);
}
