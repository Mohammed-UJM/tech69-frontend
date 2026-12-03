"use client";

import { track } from "./ContactButtons";

// Barre fixe en bas de l'écran, visible uniquement sur téléphone : Appeler / WhatsApp.
export default function CallBar() {
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-50 flex gap-3 border-t border-gray-200 bg-white px-4 py-3">
      <a
        href="tel:+33783963279"
        onClick={() => track("click_call", "barre-mobile")}
        className="flex-1 rounded-lg bg-primary py-3 text-center font-bold text-white"
      >
        Appeler
      </a>
      <a
        href="https://wa.me/33783963279"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("click_whatsapp", "barre-mobile")}
        className="flex-1 rounded-lg bg-[#1fa855] py-3 text-center font-bold text-white"
      >
        WhatsApp
      </a>
    </div>
  );
}
