import type { Metadata } from "next";
import ContactButtons from "@/components/ContactButtons";

const url = "https://www.tech-69.fr/changement-ecran-iphone-lyon";

export const metadata: Metadata = {
  title: "Changement écran iPhone à Lyon 9 : prix par modèle | Tech69",
  description:
    "Écran iPhone cassé ? Changement à Vaise (Lyon 9) : iPhone 11 dès 49 €, iPhone 13 dès 59 €. Prix par modèle. Appelez le 07 83 96 32 79.",
  alternates: { canonical: url },
};

// Mêmes prix que l'outil de devis (app/data/data.ts, remise de 10 % déduite).
const prix: [string, string][] = [
  ["iPhone 17 Air", "199 €"],
  ["iPhone 17 Pro Max", "119 €"],
  ["iPhone 17 Pro", "119 €"],
  ["iPhone 17", "98,10 €"],
  ["iPhone 16 Pro Max", "110 €"],
  ["iPhone 16 Pro", "110 €"],
  ["iPhone 16 Plus", "89 €"],
  ["iPhone 16", "89 €"],
  ["iPhone 16e", "79 €"],
  ["iPhone 15 Pro Max", "79 €"],
  ["iPhone 15 Pro", "69 €"],
  ["iPhone 15 Plus", "69 €"],
  ["iPhone 15", "68,99 €"],
  ["iPhone 14 Pro Max", "79 €"],
  ["iPhone 14 Pro", "69 €"],
  ["iPhone 14 Plus", "59 €"],
  ["iPhone 14", "59 €"],
  ["iPhone 13 Pro Max", "59 €"],
  ["iPhone 13 Pro", "59 €"],
  ["iPhone 13 mini", "59 €"],
  ["iPhone 13", "59 €"],
  ["iPhone 12 Pro Max", "49,50 €"],
  ["iPhone 12 Pro", "49 €"],
  ["iPhone 12 mini", "49 €"],
  ["iPhone 12", "49 €"],
  ["iPhone 11 Pro Max", "49 €"],
  ["iPhone 11 Pro", "39 €"],
  ["iPhone 11", "49 €"],
  ["iPhone XS Max", "39 €"],
  ["iPhone XS", "35 €"],
  ["iPhone XR", "39 €"],
  ["iPhone X", "39 €"],
  ["iPhone SE 2022", "39 €"],
  ["iPhone SE 2020", "35 €"],
  ["iPhone 8 Plus", "35 €"],
  ["iPhone 8", "35 €"],
];

const faq: [string, string][] = [
  [
    "Combien coûte un changement d'écran iPhone 13 à Lyon ?",
    "À partir de 59 €. Le prix exact vous est annoncé avant toute intervention, vous êtes libre de refuser.",
  ],
  [
    "Pourquoi « à partir de » ?",
    "Il existe plusieurs qualités d'écran (LCD, OLED). Le prix dépend de celle que vous choisissez : nous vous le confirmons avant de commencer.",
  ],
  [
    "Combien de temps faut-il ?",
    "Cela dépend de la disponibilité de l'écran pour votre modèle. Nous vous donnons le délai avant de commencer.",
  ],
  [
    "Où se trouve la boutique ?",
    "Au 7 Grande Rue de Vaise, 69009 Lyon, du lundi au vendredi de 9h à 19h30 et le samedi de 10h à 19h30.",
  ],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Changement d'écran iPhone",
      serviceType: "Réparation de téléphone",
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
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "35.00",
        highPrice: "199.00",
        priceCurrency: "EUR",
        offerCount: prix.length,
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

export default function ChangementEcranIphoneLyon() {
  return (
    <div className="w-full">
      <header className="bg-primary text-white py-10 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 max-w-3xl mx-auto">
          Changement d&apos;écran iPhone à Lyon 9 (Vaise)
        </h1>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          iPhone 11 à partir de 49 €, iPhone 13 à partir de 59 €. Prix annoncé
          avant l&apos;intervention.
        </p>
        <ContactButtons page="changement-ecran-iphone-lyon" />
      </header>

      <p className="bg-gray-100 text-center text-sm py-3 px-4 text-gray-800">
        <strong>4,8/5 sur 535 avis Google</strong> · 7 Grande Rue de Vaise,
        69009 Lyon · Lun-Ven 9h-19h30 · Sam 10h-19h30 · Dimanche fermé
      </p>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-10 text-gray-800">
        <section>
          <h2 className="text-2xl font-bold text-secondary mb-2">
            Écran d&apos;iPhone cassé ?
          </h2>
          <p>
            Vitre fissurée, écran noir, lignes sur l&apos;image ou tactile qui
            ne répond plus : Tech69 examine votre iPhone en boutique, à Vaise
            (Lyon 9e), et vous indique le prix avant d&apos;intervenir.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-secondary mb-3">
            Prix du changement d&apos;écran par modèle
          </h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300 text-left">
                <th className="py-2">Modèle</th>
                <th className="py-2 text-right">À partir de</th>
              </tr>
            </thead>
            <tbody>
              {prix.map(([modele, p]) => (
                <tr key={modele} className="border-b border-gray-200">
                  <td className="py-2">Écran {modele}</td>
                  <td className="py-2 text-right font-semibold">{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm mt-3">
            Le prix dépend de la qualité d&apos;écran choisie : il vous est
            confirmé avant l&apos;intervention.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-secondary mb-2">
            Comment ça se passe
          </h2>
          <ol className="list-decimal pl-6 space-y-1">
            <li>Appelez-nous ou écrivez sur WhatsApp : modèle de l&apos;iPhone.</li>
            <li>Venez à la boutique avec l&apos;appareil.</li>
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
