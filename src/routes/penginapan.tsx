import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/penginapan")({
  head: () => ({ meta: [
    { title: "Penginapan di Garut | Nempo" },
    { name: "description", content: "Konsultasikan kebutuhan hotel, villa, dan homestay di Garut bersama Nempo. Tanyakan pilihan tempat, fasilitas, harga, dan ketersediaan melalui WhatsApp." },
    { property: "og:title", content: "Penginapan di Garut | Nempo" },
    { property: "og:description", content: "Rencanakan kebutuhan menginap keluarga atau rombongan di Garut bersama tim Nempo." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});