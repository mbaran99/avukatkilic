# Avukat Erhan Kılıç — Web Sitesi

Next.js (App Router) + Tailwind CSS + Framer Motion + React Three Fiber (3D)
ile hazırlanmış, lacivert-fildişi-bronz paletinde, fotoğrafsız kurumsal
avukatlık sitesi.

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Öne çıkanlar

- **3D tabela** (`components/three/Plaque3D.tsx`) — fotoğraf yerine, gerçek bir
  büro tabelasını andıran, canvas dokusuyla üretilmiş 3D bronz/granit levha.
  Ad, unvan ve çalışma alanları levhaya işlenmiş, hafifçe dönen bir kompozisyon.
- **SEO** — `app/layout.tsx` içinde meta/OG etiketleri ve `Attorney` tipinde
  Schema.org JSON-LD; `app/robots.ts` ve `app/sitemap.ts` otomatik üretiliyor.
- **Analitik** — `lib/analytics.ts` üzerinden telefon, WhatsApp, e-posta,
  harita ve form tıklamaları GTM `dataLayer` + GA4 `gtag`'e gönderiliyor.
- **Harita** — İletişim bölümünde adresin Google Haritalar `embed` görünümü.

## Reklam yasağı ile ilgili tasarım kararları

1136 sayılı Avukatlık Kanunu ve Türkiye Barolar Birliği meslek kuralları,
avukatların reklam yapmasını, üstünlük/karşılaştırma ifadeleri kullanmasını,
başarı garantisi vermesini ve müvekkil referansı/dava sonucu paylaşmasını
yasaklar. Bu doğrultuda:

- Metinler tanıtım/pazarlama dilinden kaçınıp **bilgilendirme amaçlı**
  yazıldı ("en iyi", "lider", "garanti" gibi ifadeler kullanılmadı).
- Müvekkil yorumu, başarı oranı veya dava sonucu **hiçbir yerde yer almıyor**.
- CTA'lar ("Ara", "Bilgi Alın") aciliyet/promosyon dili yerine nötr ifadelerle
  kuruldu.
- İletişim bölümünün altına, sitenin bilgilendirme amaçlı olduğunu belirten
  kısa bir not eklendi.

Bu, genel TBB ilkelerine dayanan bir yaklaşımdır — nihai içeriği yayına
almadan önce bağlı olduğunuz baronun güncel reklam yasağı yönetmeliğiyle
karşılaştırmanızı öneririz; bu konuda bağlayıcı hukuki görüş vermek benim
yetkim dışındadır.

## Canlıya almadan önce yapılacaklar

1. `data/business-data.json` içindeki `ga4_id`, `gtm_id` ve `eposta`
   değerlerini gerçek bilgilerle güncelleyin.
2. `app/layout.tsx` içindeki `siteUrl` sabitini gerçek alan adınızla değiştirin.
3. İletişim formu şu an yalnızca istemci tarafında onay gösterir; gerçek
   gönderim için bir form servisi bağlayın.
4. `npm run build` ile üretim sürümünü oluşturup dağıtın.
