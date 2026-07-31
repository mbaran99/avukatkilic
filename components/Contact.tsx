"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import businessData from "@/data/business-data.json";

const { isletme } = businessData;

export default function Contact() {
  const [gonderildi, setGonderildi] = useState(false);

  const telHref = `tel:${isletme.telefon.replace(/\s/g, "")}`;
  const waHref = `https://wa.me/9${isletme.whatsapp.replace(/[^\d]/g, "")}`;
  const mailHref = `mailto:${isletme.eposta}`;
  const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    isletme.adres
  )}&output=embed`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    trackEvent("form_submit", {
      location: "iletisim",
      has_message: Boolean(form.get("mesaj")),
    });
    setGonderildi(true);
  }

  return (
    <section id="iletisim" className="border-t border-bronze/10 bg-ink px-6 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-xs text-bronze">İletişim</p>
        <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-ivory sm:text-4xl">
          İletişim Bilgileri
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-12">
          <div className="flex flex-col gap-6 md:col-span-5">
            <ContactRow
              icon={Phone}
              label="Telefon"
              value={isletme.telefon}
              href={telHref}
              onClick={() => trackEvent("phone_click", { location: "iletisim" })}
            />
            <ContactRow
              icon={MessageCircle}
              label="WhatsApp"
              value={isletme.whatsapp}
              href={waHref}
              external
              onClick={() => trackEvent("whatsapp_click", { location: "iletisim" })}
            />
            <ContactRow
              icon={Mail}
              label="E-posta"
              value={isletme.eposta}
              href={mailHref}
              onClick={() => trackEvent("email_click", { location: "iletisim" })}
            />
            <ContactRow
              icon={MapPin}
              label="Adres"
              value={isletme.adres}
              href={isletme.harita_linki}
              external
              onClick={() => trackEvent("map_click", { location: "iletisim" })}
            />

            <div className="mt-4 overflow-hidden rounded-2xl border border-bronze/15">
              <iframe
                title="Büro Konumu"
                src={mapEmbedSrc}
                width="100%"
                height="220"
                style={{ border: 0, filter: "grayscale(0.5) invert(0.92) contrast(0.9)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            {gonderildi ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full min-h-[300px] flex-col items-start justify-center rounded-2xl border border-bronze/25 bg-bronze/5 p-10"
              >
                <p className="font-display text-xl text-ivory">
                  Mesajınız iletildi.
                </p>
                <p className="mt-3 max-w-sm font-body text-sm text-ivory/55">
                  Uygun olduğunuzda {isletme.telefon} numarasından veya
                  e-posta yoluyla tarafınıza dönüş yapılacaktır.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-6 rounded-2xl border border-bronze/15 p-10 sm:grid-cols-2"
              >
                <Field label="Ad Soyad" name="ad" placeholder="Adınız Soyadınız" required />
                <Field label="Telefon" name="telefon" placeholder="05xx xxx xx xx" required />
                <Field
                  label="E-posta"
                  name="eposta"
                  type="email"
                  placeholder="ornek@eposta.com"
                  className="sm:col-span-2"
                />
                <div className="sm:col-span-2">
                  <label className="font-mono text-xs uppercase tracking-widest text-ivory/40">
                    Konu
                  </label>
                  <textarea
                    name="mesaj"
                    rows={4}
                    placeholder="Kısaca konuyu belirtiniz..."
                    className="mt-2 w-full resize-none border-b border-bronze/20 bg-transparent py-2 font-body text-ivory placeholder:text-ivory/30 focus:border-bronze focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-bronze/40 px-6 py-3 font-body text-sm text-ivory transition hover:border-bronze hover:bg-bronze/10 sm:col-span-2"
                >
                  Gönder
                </button>
              </form>
            )}
          </div>
        </div>

        <p className="mt-16 max-w-2xl font-body text-xs leading-relaxed text-ivory/35">
          Bu internet sitesi, 1136 sayılı Avukatlık Kanunu ve Türkiye Barolar
          Birliği meslek kuralları çerçevesinde yalnızca bilgilendirme
          amacıyla hazırlanmıştır; herhangi bir reklam, vaat veya sonuç
          garantisi içermez.
        </p>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="font-mono text-xs uppercase tracking-widest text-ivory/40">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full border-b border-bronze/20 bg-transparent py-2 font-body text-ivory placeholder:text-ivory/30 focus:border-bronze focus:outline-none"
      />
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
  onClick,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}) {
  const content = (
    <div className="flex items-center gap-4 border-b border-bronze/10 py-5">
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-bronze/25 text-bronze">
        <Icon size={18} strokeWidth={1.5} />
      </span>
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-ivory/35">
          {label}
        </p>
        <p className="mt-1 font-body text-base text-ivory">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group transition hover:opacity-70"
    >
      {content}
    </a>
  );
}
