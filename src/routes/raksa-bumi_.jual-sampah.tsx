import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { RAKSA_MENU_HALAMAN } from "@/data/raksa-bumi-menu";
import { metaRaksa } from "@/lib/raksa-bumi-seo";

const info = RAKSA_MENU_HALAMAN["jual-sampah"];
export const Route = createFileRoute("/raksa-bumi_/jual-sampah")({
  head: () => ({ meta: metaRaksa({ title: info.judul, description: info.deskripsi }) }),
  component: NempoShell,
});