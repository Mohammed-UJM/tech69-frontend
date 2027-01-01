import { avis, type Avis } from "@/app/data/avis";

function Carte({ nom, texte }: Avis) {
  return (
    <figure className="w-72 md:w-80 shrink-0 mr-4 rounded-xl border border-gray-200 bg-white p-5 shadow">
      <p className="text-amber-500 text-lg" aria-label="5 étoiles sur 5">
        ★★★★★
      </p>
      <blockquote className="mt-2 text-gray-700">{texte}</blockquote>
      <figcaption className="mt-3 font-semibold text-secondary">{nom}</figcaption>
    </figure>
  );
}

// la liste est écrite deux fois pour que la bande tourne sans coupure
function Bande({ liste, inverse }: { liste: Avis[]; inverse: boolean }) {
  const ligne = Array.from({ length: Math.ceil(8 / liste.length) }, () => liste).flat();

  return (
    <div className="overflow-hidden py-2">
      <div className={`bande-avis ${inverse ? "bande-avis-inverse" : ""}`}>
        {ligne.map((a, i) => (
          <Carte key={i} {...a} />
        ))}
        <div className="bande-avis-copie flex" aria-hidden="true">
          {ligne.map((a, i) => (
            <Carte key={i} {...a} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  if (avis.length === 0) return null;

  const moitie = Math.ceil(avis.length / 2);
  const bandes = avis.length >= 6 ? [avis.slice(0, moitie), avis.slice(moitie)] : [avis];

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 mb-6">
        <h2 className="text-3xl font-bold text-secondary">Avis de nos clients</h2>
        <p className="mt-2 text-gray-600">
          Sélection d&apos;avis 5 étoiles publiés sur Google.
        </p>
      </div>
      {bandes.map((liste, i) => (
        <Bande key={i} liste={liste} inverse={i % 2 === 1} />
      ))}
    </section>
  );
}
