"use client";

// Boutons Appeler / WhatsApp / Itinéraire.
// Chaque clic envoie un événement Google (gtag) pour le suivi Google Ads.
// Les clics sur Appeler et WhatsApp comptent comme conversion Google Ads
// « Annonce Appel Direct » (Lead par téléphone). L'itinéraire n'est pas compté.

const TEL = "+33783963279";
const WA =
  "https://wa.me/33783963279?text=Bonjour%2C%20j%27ai%20une%20question%20sur%20une%20r%C3%A9paration.";
const MAP =
  "https://www.google.com/maps/search/?api=1&query=Tech69+7+Grande+Rue+de+Vaise+69009+Lyon";

export function track(name: string, page: string) {
  if (typeof globalThis.gtag === "function") {
    globalThis.gtag("event", name, { page });
    if (name === "click_call" || name === "click_whatsapp") {
      globalThis.gtag("event", "conversion", {
        send_to: "AW-11297926408/K9D-CL7mnsQdEIjaoosq",
        value: 1.0,
        currency: "USD",
      });
    }
  }
}

export default function ContactButtons({ page }: { page: string }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a
        href={`tel:${TEL}`}
        onClick={() => track("click_call", page)}
        className="bg-white text-primary font-bold text-lg px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
      >
        Appeler le 07 83 96 32 79
      </a>
      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("click_whatsapp", page)}
        className="bg-[#1fa855] text-white font-bold text-lg px-6 py-3 rounded-lg shadow hover:opacity-90 transition"
      >
        WhatsApp
      </a>
      <a
        href={MAP}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("click_itineraire", page)}
        className="border-2 border-white text-white font-bold text-lg px-6 py-3 rounded-lg hover:bg-white/10 transition"
      >
        Itinéraire
      </a>
    </div>
  );
}
