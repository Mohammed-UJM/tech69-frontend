import Image from "next/image";
import ContactButtons from "@/components/ContactButtons";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[460px] md:min-h-[520px] flex items-center justify-center bg-gray-100 overflow-hidden">
      {/* Bande d’images */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/banner.jpg"
          alt="Appareils"
          width={1200}
          height={600}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/45"></div>{" "}
        {/* Overlay pour lisibilité */}
      </div>

      {/* Texte Hero */}
      <div className="relative z-10 text-center px-4 py-10">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">
          Réparation de téléphones, consoles et ordinateurs à Lyon 9 (Vaise)
        </h1>
        <p className="text-white text-lg max-w-2xl mx-auto mb-6">
          Appelez pour prendre rendez-vous : réparation dans la journée,
          6 mois de garantie.
        </p>

        <ContactButtons page="accueil" />
        <p className="mt-4"><Link href="/reparation-ps5-lyon" className="text-white underline font-semibold">Réparation PS5 (port HDMI) à partir de 79 €</Link></p>

        <p className="text-white/90 text-sm max-w-2xl mx-auto mt-6">
          7 Grande Rue de Vaise, 69009 Lyon · Lun-Ven 9h-19h30 · Sam 10h-19h30 ·
          Dimanche fermé
        </p>
        <p className="text-white font-semibold mt-2">
          4,8/5 sur 530 avis Google
        </p>
      </div>
    </section>
  );
}
