"use client";

import { motion } from "framer-motion";

const bilgiler = [
  {
    no: "01",
    baslik: "Bilgilendirme esaslı görüşme",
    metin: "İlk görüşmede dosyanızın hukuki durumu ve olası süreç adımları aktarılır.",
  },
  {
    no: "02",
    baslik: "Düzenli süreç takibi",
    metin: "Duruşma tarihleri ve dosya gelişmeleri hakkında müvekkil bilgilendirilir.",
  },
  {
    no: "03",
    baslik: "Yerel adliye tecrübesi",
    metin: "Şanlıurfa adliyesi ve icra daireleri ile çalışma tecrübesi.",
  },
];

export default function About() {
  return (
    <section id="hakkinda" className="relative overflow-hidden bg-charcoal px-6 py-28 text-ivory md:px-10">
      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-xs text-bronze">Büro Hakkında</p>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
              Erhan Kılıç Avukatlık Bürosu
            </h2>
            <p className="mt-6 max-w-sm font-body text-base leading-relaxed text-ivory/55">
              Şanlıurfa Haliliye'de faaliyet gösteren büromuz; boşanma, ceza,
              kira, gayrimenkul ve tazminat hukuku alanlarında hukuki
              danışmanlık ve dava takibi hizmeti sunar.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 border-t border-bronze/15 pt-10 md:col-span-7 md:grid-cols-3 md:border-t-0 md:border-l md:pl-14 md:pt-0">
            {bilgiler.map((b, i) => (
              <motion.div
                key={b.no}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <span className="font-mono text-xs text-bronze">{b.no}</span>
                <h3 className="mt-4 font-display text-lg">{b.baslik}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-ivory/55">
                  {b.metin}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
