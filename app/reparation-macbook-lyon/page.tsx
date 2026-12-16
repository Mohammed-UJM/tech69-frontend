import type { Metadata } from "next";
import Link from "next/link";
import ContactButtons from "@/components/ContactButtons";

const url = "https://www.tech-69.fr/reparation-macbook-lyon";

export const metadata: Metadata = {
  title: "Réparation MacBook à Lyon 9 : écran, batterie, charge | Tech69",
  description:
    "Réparation de MacBook Air et Pro à Lyon 9 (Vaise) : écran, batterie, connecteur de charge, clavier. Appelez le 07 83 96 32 79.",
  alternates: { canonical: url },
};

const pannes: [string, string][] = [
  ["Écran cassé", "Écran fissuré, noir ou avec des lignes."],
  ["Batterie", "Autonomie faible, batterie gonflée."],
  ["Ne charge plus", "Connecteur de charge abîmé ou chargeur non reconnu."],
  ["Clavier et trackpad", "Touches qui ne répondent plus, liquide renversé."],
  ["Ne s'allume plus", "Écran noir au démarrage ou arrêt brutal."],
];

const faq: [string, string][] = [
  ["Combien ça coûte ?", "Le prix dépend de la panne et du modèle : nous vous l'annonçons avant toute intervention, vous êtes libre de refuser."],
  ["Combien coûte un écran de MacBook ?", "Pose comprise, à partir de 229 € pour un MacBook Air ou Pro 13 pouces."],
  ["Que dois-je indiquer pour avoir un prix ?", "La marque et le modèle de l'appareil, ce qui se passe, et si possible une photo. Envoyez-les sur WhatsApp au 07 83 96 32 79."],
  ["Où se trouve la boutique ?", "Au 7 Grande Rue de Vaise, 69009 Lyon, du lundi au vendredi de 9h à 19h30 et le samedi de 10h à 19h30."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Réparation de MacBook",
      serviceType: "Réparation de MacBook",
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

export default function ReparationMacbookLyon() {
  return (
    <div className="w-full">
      <header className="bg-primary text-white py-10 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 max-w-3xl mx-auto">
          Réparation MacBook Air et Pro à Lyon 9 (Vaise)
        </h1>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Écran, batterie, charge, clavier : nous vérifions la panne en boutique et vous annonçons le prix.
        </p>
        <ContactButtons page="reparation-macbook-lyon" />
      </header>

      <p className="bg-gray-100 text-center text-sm py-3 px-4 text-gray-800">
        <strong>4,8/5 sur 535 avis Google</strong> · 7 Grande Rue de Vaise,
        69009 Lyon · Lun-Ven 9h-19h30 · Sam 10h-19h30 · Dimanche fermé
      </p>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-10 text-gray-800">
        <section>
          <h2 className="text-2xl font-bold text-secondary mb-3">
            Les pannes que nous prenons en charge
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            {pannes.map(([t, d]) => (
              <li key={t}>
                <strong>{t}</strong> : {d}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-secondary mb-2">
            Comment ça se passe
          </h2>
          <ol className="list-decimal pl-6 space-y-1">
            <li>Appelez-nous ou écrivez sur WhatsApp : modèle et panne.</li>
            <li>Venez à la boutique avec l&apos;appareil.</li>
            <li>Nous vérifions la panne et vous annonçons le prix.</li>
            <li>Si vous êtes d&apos;accord, nous réparons.</li>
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
