import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/program/")({
  head: () => ({
    meta: [
      { title: "Program — Nempo Organizer" },
      {
        name: "description",
        content:
          "Daftar program Nempo Organizer bersama mitra di Garut: Pasar Seni Garut 2026, Garut Beans, Raksa Bumi Garut, dan Tahun Baru Budaya.",
      },
      { property: "og:title", content: "Program — Nempo Organizer" },
      {
        property: "og:description",
        content:
          "Program kolaborasi Nempo Organizer bersama mitra dan komunitas di Garut.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});