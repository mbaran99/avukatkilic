"use client";

import { Phone, MessageCircle, Scale } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import businessData from "@/data/business-data.json";

const { isletme } = businessData;

export default function Header() {
  const telHref = `tel:${isletme.telefon.replace(/\s/g, "")}`;
  const waHref = `https://wa.me/9${isletme.whatsapp.replace(/[^\d]/g, "")}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-bronze/15 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#" className="flex items-center gap-2 font-display text-lg text-ivory">
          <Scale size={18} strokeWidth={1.5} className="text-bronze" />
          Av. Erhan Kılıç
        </a>

        <nav className="hidden items-center gap-8 font-body text-sm text-ivory/65 md:flex">
          <a href="#hizmetler" className="transition hover:text-bronze">Çalışma Alanları</a>
          <a href="#hakkinda" className="transition hover:text-bronze">Büro Hakkında</a>
          <a href="#iletisim" className="transition hover:text-bronze">İletişim</a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "header" })}
            className="hidden items-center gap-2 rounded-full border border-bronze/30 px-4 py-2 text-sm text-ivory/80 transition hover:border-bronze hover:text-bronze sm:flex"
          >
            <MessageCircle size={16} strokeWidth={1.75} />
            WhatsApp
          </a>
          <a
            href={telHref}
            onClick={() => trackEvent("phone_click", { location: "header" })}
            className="flex items-center gap-2 rounded-full border border-bronze/40 px-4 py-2 text-sm text-ivory transition hover:border-bronze hover:bg-bronze/10"
          >
            <Phone size={16} strokeWidth={1.75} />
            <span className="hidden sm:inline">Ara</span>
          </a>
        </div>
      </div>
    </header>
  );
}
