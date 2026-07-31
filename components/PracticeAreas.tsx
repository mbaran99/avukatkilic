"use client";

import { motion } from "framer-motion";
import businessData from "@/data/business-data.json";
import { trackEvent } from "@/lib/analytics";

const { hizmetler, isletme } = businessData;

export default function PracticeAreas() {
  const telHref = `tel:${isletme.telefon.replace(/\s/g, "")}`;

  return (
    <section id="hizmetler" className="border-t border-bronze/10 bg-ink px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-xs text-bronze">Çalışma Alanları</p>
        <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-ivory sm:text-4xl">
          Büromuzun yürüttüğü başlıca hukuk alanları
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bronze/10 bg-bronze/10 sm:grid-cols-2 lg:grid-cols-3">
          {hizmetler.map((hizmet, index) => (
            <motion.div
              key={hizmet.baslik}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="flex flex-col justify-between bg-ink p-8"
            >
              <div>
                <span className="font-mono text-xs text-bronze/50">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-display text-lg text-ivory">
                  {hizmet.baslik}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-ivory/55">
                  {hizmet.detay}
                </p>
              </div>

              <a
                href={telHref}
                onClick={() =>
                  trackEvent("phone_click", {
                    location: "hizmetler",
                    service: hizmet.baslik,
                  })
                }
                className="mt-8 inline-flex w-fit items-center gap-1 border-b border-bronze/20 pb-1 font-body text-xs uppercase tracking-wide text-ivory/60 transition hover:border-bronze hover:text-bronze"
              >
                Bilgi Alın
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
