import { NEMPO_WA_URL } from "@/lib/contact";

export const EVENT_COLLABORATION = {
  title: "Kolaborasi Acara untuk Café & Tempat Wisata",
  description: "Hadirkan pengalaman yang membuat tempat Anda lebih hidup. Nempo.id membantu merancang acara yang selaras dengan karakter venue, audiens, dan tujuan usaha Anda.",
  agreement: "Bentuk kerja sama, biaya, pembagian hasil, dan tanggung jawab dibicarakan bersama sebelum acara. Prinsipnya sederhana: jelas sejak awal, saling menguntungkan.",
  models: [
    { id: "talent-fee", title: "Fee Talent", description: "Venue menyiapkan fee penampilan sesuai talent dan kebutuhan acara yang disepakati." },
    { id: "sharing", title: "Sharing", description: "Kerja sama berbagi hasil dengan perhitungan, pembagian, dan tanggung jawab yang disepakati bersama." },
    { id: "ticketing", title: "Tiket", description: "Acara berbasis tiket, dengan harga, pengelolaan, serta pembagian hasil yang dibahas sejak awal." },
  ],
  support: [
    { id: "concept", title: "Konsep Acara", description: "Ide, tema, dan alur acara yang sesuai dengan suasana serta karakter tempat Anda." },
    { id: "talent", title: "Talent", description: "Pilihan pengisi acara yang relevan dengan audiens, dari musik sampai pertunjukan kreatif." },
    { id: "publication", title: "Media Publikasi", description: "Rencana promosi dan publikasi untuk memperkenalkan acara kepada calon pengunjung." },
    { id: "design", title: "Desain", description: "Materi visual acara yang konsisten, dari poster sampai kebutuhan publikasi digital." },
    { id: "crew", title: "Crew", description: "Tim pelaksana dan koordinasi lapangan agar persiapan serta jalannya acara lebih tertata." },
  ],
} as const;

export function eventCollaborationWaUrl(model?: string): string {
  const selected = EVENT_COLLABORATION.models.find(item => item.id === model);
  const message = `Halo Nempo.id, saya ingin berdiskusi tentang kolaborasi acara untuk café atau tempat wisata.${selected ? ` Saya tertarik dengan skema ${selected.title}.` : ""} Mari bahas konsep, kebutuhan venue, dan kesepakatan kerja sama yang saling menguntungkan.`;
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(message)}`;
}