import type { Metadata } from "next";
import ContactButtons from "@/components/ContactButtons";

export const metadata: Metadata = {
  title: "Changement port HDMI PS5 à Lyon 9 : réparation | Tech69",
  description:
    "Changement et réparation du port HDMI PS5 à Vaise (Lyon 9) : pas d'image, port abîmé. À partir de 79 €, dans la journée, 6 mois de garantie. Appelez le 07 83 96 32 79.",
  alternates: { canonical: "https://www.tech-69.fr/reparation-ps5-lyon" },
};

const photos = [
  {
    src: "/ps5/1-ps5-en-test-etabli.jpeg",
    alt: "Réparation de console PS5 à l'atelier Tech69, Lyon 9",
  },
  {
    src: "/ps5/2-ps5-diagnostic-ecran.jpeg",
    alt: "Diagnostic d'une PS5 en boutique à Vaise",
  },
  {
    src: "/ps5/3-ps5-ouverte-pate-thermique.jpeg",
    alt: "PS5 ouverte après nettoyage et pâte thermique neuve",
  },
  {
    src: "/ps5/4-ps5-alimentation-sans-main.jpeg",
    alt: "Alimentation d'une PS5 en cours de réparation",
  },
];

const faq: [string, string][] = [
  [
    "Combien de temps dure une réparation HDMI ?",
    "Dans la journée, sur rendez-vous. Déposez la console le matin, récupérez-la le soir. Nous vous confirmons le délai exact après le diagnostic.",
  ],
  [
    "Combien ça coûte ?",
    "La réparation du port HDMI de la PS5 commence à partir de 79 €. Le prix final dépend du diagnostic : nous vous l'annonçons avant toute intervention, vous êtes libre de refuser.",
  ],
  ["La réparation est-elle garantie ?", "Oui, 6 mois de garantie."],
  [
    "Faut-il prendre rendez-vous ?",
    "C'est conseillé : appelez le 07 83 96 32 79 ou écrivez-nous sur WhatsApp.",
  ],
  [
    "Réparez-vous aussi les téléphones, les tablettes et les PC portables ?",
    "Oui. Nous réparons aussi les téléphones, les tablettes, les PC portables et les MacBook, tous modèles. Écran, batterie, connecteur de charge, lenteur : appelez-nous ou écrivez-nous sur WhatsApp au 07 83 96 32 79.",
  ],
];

const business = {
  "@type": "LocalBusiness",
  "@id": "https://www.tech-69.fr/#tech69",
  name: "Tech69",
  url: "https://www.tech-69.fr/reparation-ps5-lyon",
  telephone: "+33783963279",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7 Grande Rue de Vaise",
    postalCode: "69009",
    addressLocality: "Lyon",
    addressCountry: "FR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "19:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "530",
  },
};

// Données lues par Google : la boutique, le service PS5 avec son prix
// de départ (79 €) et la FAQ de la page.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    business,
    {
      "@type": "Service",
      name: "Réparation port HDMI PS5",
      serviceType: "Réparation de console PS5",
      url: "https://www.tech-69.fr/reparation-ps5-lyon",
      provider: { "@id": "https://www.tech-69.fr/#tech69" },
      areaServed: { "@type": "City", name: "Lyon" },
      offers: {
        "@type": "Offer",
        price: "79.00",
        priceCurrency: "EUR",
        description: "À partir de 79 €, prix confirmé après diagnostic",
      },
    },
    {
      // Fiche « produit » : permet à Google d'afficher « 79,00 € » sous le
      // résultat, comme chez les concurrents.
      "@type": "Product",
      name: "Réparation port HDMI PS5 à Lyon",
      description:
        "Réparation ou remplacement du port HDMI de la PS5 en boutique à Vaise (Lyon 9), dans la journée, 6 mois de garantie.",
      image: photos.map((p) => `https://www.tech-69.fr${p.src}`),
      brand: { "@type": "Brand", name: "Tech69" },
      offers: {
        "@type": "Offer",
        price: "79.00",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: "https://www.tech-69.fr/reparation-ps5-lyon",
        seller: { "@id": "https://www.tech-69.fr/#tech69" },
      },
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

export default function ReparationPs5Lyon() {
  return (
    <div className="w-full">
      <header className="bg-primary text-white py-10 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 max-w-3xl mx-auto">
          Changement port HDMI PS5 à Lyon 9 (Vaise) : réparation, pas d&apos;image
        </h1>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Réparation HDMI PS5 à partir de 79 €, dans la journée. En boutique,
          sur rendez-vous. Prix annoncé avant l&apos;intervention. 6 mois de
          garantie.
        </p>
        <ContactButtons page="reparation-ps5-lyon" />
      </header>

      <p className="bg-gray-100 text-center text-sm py-3 px-4 text-gray-800">
        <strong>4,8/5 sur 530 avis Google</strong> · 7 Grande Rue de Vaise,
        69009 Lyon · Lun-Ven 9h-19h30 · Sam 10h-19h30 · Dimanche fermé
      </p>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-10 text-gray-800">
        <section>
          <h2 className="text-2xl font-bold text-secondary mb-2">
            Votre PS5 n&apos;affiche plus d&apos;image ?
          </h2>
          <p>
            Écran noir, image qui coupe, « pas de signal » ou port HDMI abîmé :
            Tech69 diagnostique votre console en boutique, à Vaise (Lyon 9e).
            Nous vérifions le port HDMI et vous indiquons le prix avant
            d&apos;intervenir.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-secondary mb-2">
            Ce que nous faisons
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Diagnostic de la console en boutique</li>
            <li>Changement (remplacement) ou réparation du port HDMI</li>
            <li>Nettoyage et pâte thermique neuve si la console chauffe</li>
            <li>Test complet avant de vous rendre la console</li>
            <li>Réparation dans la journée, sur rendez-vous</li>
            <li>6 mois de garantie sur la réparation</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-secondary mb-3">
            Dans notre atelier
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {photos.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.src}
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="w-full h-52 object-cover rounded-lg"
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-secondary mb-2">
            Comment ça se passe
          </h2>
          <ol className="list-decimal pl-6 space-y-1">
            <li>
              Vous nous appelez ou nous écrivez sur WhatsApp (décrivez le
              problème, une photo aide).
            </li>
            <li>Vous venez à la boutique avec la console.</li>
            <li>Nous la testons et vous annonçons le prix avant d&apos;intervenir.</li>
            <li>
              Si vous êtes d&apos;accord, nous réparons. Vous repartez avec 6
              mois de garantie.
            </li>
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
