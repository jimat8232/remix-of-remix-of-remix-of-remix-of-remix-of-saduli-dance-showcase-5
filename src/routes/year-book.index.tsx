import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/year-book/")({
  head: () => ({
    meta: [
      { title: "Year Book & Momen Digital — Nempo Organizer" },
      {
        name: "description",
        content:
          "Buku kenangan dan momen digital Nempo Organizer untuk angkatan sekolah, kelas, geng, organisasi, komunitas, dan acara spesial.",
      },
      { property: "og:title", content: "Year Book & Momen Digital — Nempo Organizer" },
      {
        property: "og:description",
        content:
          "Abadikan kenangan kelas, geng, organisasi, dan acara dalam halaman momen digital bersama Nempo Organizer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});