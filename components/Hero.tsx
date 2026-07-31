"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Phone, ArrowDownRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import businessData from "@/data/business-data.json";

const { isletme } = businessData;

const Plaque3D = dynamic(() => import("@/components/three/Plaque3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <span className="font-mono text-xs uppercase tracking-widest text-bronze/40">
        Yükleniyor…
      </span>
    </div>
  ),
});

export default function Hero() {
  const telHref = `tel:${isletme.telefon.replace(/\s/g, "")}`;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-24">
      <div className="absolute inset-0 bg-vignette" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-12 md:px-10">
        {/* Sol: metin */}
        <div className="flex flex-col justify-center md:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-xs text-bronze"
          >
            Şanlıurfa · Haliliye — Avukatlık Bürosu
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl leading-[1.15] text-ivory sm:text-5xl lg:text-[3.4rem]"
          >
            Erhan Kılıç Avukatlık Bürosu
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-lg font-body text-base leading-relaxed text-ivory/60"
          >
            {isletme.aciklama} Aşağıdan çalışma alanlarımız ve iletişim
            bilgilerimize ulaşabilirsiniz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={telHref}
              onClick={() => trackEvent("phone_click", { location: "hero" })}
              className="group flex items-center gap-2 rounded-full border border-bronze/40 px-6 py-3 font-body text-sm text-ivory transition hover:border-bronze hover:bg-bronze/10"
            >
              <Phone size={16} strokeWidth={1.75} />
              {isletme.telefon}
            </a>
            <a
              href="#hizmetler"
              onClick={() => trackEvent("cta_click", { location: "hero", label: "hizmetler" })}
              className="group flex items-center gap-1 font-body text-sm text-ivory/55 transition hover:text-bronze"
            >
              Çalışma alanları
              <ArrowDownRight
                size={16}
                strokeWidth={1.75}
                className="transition group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>

        {/* Sağ: 3D tabela */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[380px] md:col-span-6 md:h-[480px]"
        >
          <Plaque3D />
        </motion.div>
      </div>
    </section>
  );
}
