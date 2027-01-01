import type { Metadata } from "next";
import Link from "next/link";
import ContactButtons from "@/components/ContactButtons";
import RepairSearchForm from "@/components/sections/RepairSearchForm";

const url = "https://www.tech-69.fr/reparation-pc-portable-lyon";

export const metadata: Metadata = {
  title: "Réparation PC portable à Lyon 9 (Vaise) | Tech69",
  description:
    "Réparation de PC portable et MacBook à Lyon 9 (Vaise) : écran, batterie, clavier, prise de charge, panne au démarrage, lenteur. Appelez le 07 83 96 32 79.",
  alternates: { canonical: url },
};

const pannes: [string, string][] = [
  ["Écran cassé ou noir", "Écran fissuré, taches, lignes ou image qui ne s'affiche plus."],
  ["Ne s'allume plus", "Aucun voyant, écran noir au démarrage ou arrêt brutal."],
  ["Ne charge plus", "Prise de charge abîmée, chargeur non reconnu."],
  ["Batterie", "La batterie se vide vite ou a gonflé."],
  ["Clavier et pavé tactile", "Touches qui ne répondent plus, liquide renversé."],
  ["PC lent", "Démarrage long, blocages : disque, mémoire ou système à vérifier."],
  ["Surchauffe et bruit", "Ventilateur bruyant, ordinateur brûlant qui s'éteint."],
  ["Système et virus", "Windows qui ne démarre plus, logiciels indésirables."],
];

const faq: [string, string][] = [
  [
    "Combien coûte la réparation d'un PC portable ?",
    "Le prix dépend de la panne et du modèle : nous vous l'annonçons avant toute intervention, vous êtes libre de refuser. Pour un écran de PC portable, c'est à partir de 69 €, pose comprise.",
  ],
  [
    "Réparez-vous toutes les marques ?",
    "Apportez-nous votre ordinateur, PC portable (HP, Dell, Lenovo, Asus, Acer, MSI et autres) ou MacBook. Nous vérifions la panne et vous disons ce qui est possible.",
  ],
  [
    "Que dois-je indiquer pour avoir un premier avis ?",
    "La marque et le modèle de l'ordinateur, ce qui se passe, et si possible une photo. Envoyez-les sur WhatsApp au 07 83 96 32 79.",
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
      name: "Réparation PC portable",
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

export default function ReparationPcPortableLyon() {
  return (
    <div className="w-full">
      <header className="bg-primary text-white py-10 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 max-w-3xl mx-auto">
          Réparation PC portable à Lyon 9 (Vaise)
        </h1>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          PC portable et MacBook : nous vérifions la panne en boutique et vous
          annonçons le prix avant l&apos;intervention.
        </p>
        <ContactButtons page="reparation-pc-portable-lyon" />
      </header>

      <div className="px-4">
        <RepairSearchForm appareil="Ordinateur" />
      </div>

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
          <p className="mt-3">
            Écran cassé ? Voyez les prix sur la page{" "}
            <Link
              href="/reparation-ecran-pc-portable-lyon"
              className="underline font-semibold"
            >
              changement d&apos;écran PC portable et MacBook
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-secondary mb-2">
            Comment ça se passe
          </h2>
          <ol className="list-decimal pl-6 space-y-1">
            <li>Appelez-nous ou écrivez sur WhatsApp : modèle et panne.</li>
            <li>Venez à la boutique avec l&apos;ordinateur et son chargeur.</li>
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
