import { useState } from "react";
import { BedDouble, House, Building2, MessageCircle, ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import landscapeUrl from "@/assets/tour-travel-landscape.webp";
import { jenisPenginapan, penginapanWaUrl } from "@/data/penginapan";

const icons = [Building2, House, BedDouble];
const inputClass = "mt-2 min-h-12 w-full min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring";

export default function PenginapanPage() {
  const [jenis, setJenis] = useState("Hotel");
  const [tanggal, setTanggal] = useState("");
  const [tamu, setTamu] = useState("");
  const [catatan, setCatatan] = useState("");
  return <Layout>
    <main className="bg-background pb-24 text-foreground">
      <section className="relative isolate flex min-h-80 items-end overflow-hidden bg-brand-navy sm:min-h-96" data-no-deer>
        <img src={landscapeUrl} alt="Pegunungan dan kebun teh di Garut" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-brand-navy/60" />
        <div className="mx-auto w-full max-w-5xl px-5 py-10 text-primary-foreground sm:py-14">
          <p className="mb-3 text-sm font-semibold">Nempo Garut</p>
          <h1 className="text-4xl font-bold sm:text-5xl">Penginapan</h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed">Tempat singgah untuk cerita berikutnya. Konsultasikan kebutuhan hotel, villa, atau homestay di Garut bersama Nempo.</p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 py-9">
        <h2 className="text-2xl font-bold">Mau menginap di mana?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {jenisPenginapan.map((item, index) => {
            const Icon = icons[index] ?? BedDouble;
            return <article key={item.id} className="rounded-lg border border-border p-5">
              <Icon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="text-xl font-semibold">{item.nama}</h3>
              <p className="mt-2 min-h-20 text-sm leading-relaxed text-muted-foreground">{item.keterangan}</p>
              <Button variant={jenis === item.nama ? "default" : "outline"} className="mt-4 w-full" aria-pressed={jenis === item.nama} onClick={() => setJenis(item.nama)}>Pilih {item.nama}</Button>
            </article>;
          })}
        </div>
      </section>
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 py-9 sm:grid-cols-2">
          <div><h2 className="text-2xl font-bold">Ceritakan rencana menginapmu</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Pilihan tempat, fasilitas, harga, dan ketersediaan akan dikonfirmasi oleh tim Nempo sesuai tanggal serta kebutuhanmu.</p></div>
          <form className="grid min-w-0 gap-4" onSubmit={(event) => { event.preventDefault(); window.open(penginapanWaUrl(jenis, tanggal, tamu, catatan), "_blank", "noopener,noreferrer"); }}>
            <label className="text-sm font-medium">Jenis penginapan<select className={inputClass} value={jenis} onChange={(event) => setJenis(event.target.value)}>{jenisPenginapan.map(item => <option key={item.id}>{item.nama}</option>)}</select></label>
            <div className="grid min-w-0 grid-cols-2 gap-3">
              <label className="min-w-0 text-sm font-medium">Tanggal menginap<input type="date" className={inputClass} value={tanggal} onChange={(event) => setTanggal(event.target.value)} /></label>
              <label className="min-w-0 text-sm font-medium">Jumlah tamu<input type="number" min="1" step="1" className={inputClass} placeholder="Jumlah orang" value={tamu} onChange={(event) => setTamu(event.target.value)} /></label>
            </div>
            <label className="text-sm font-medium">Kebutuhan lainnya<textarea className={`${inputClass} py-3`} rows={3} placeholder="Jumlah malam, kamar, area, atau anggaran" value={catatan} onChange={(event) => setCatatan(event.target.value)} /></label>
            <Button type="submit" className="min-h-12"><MessageCircle />Tanya penginapan<ArrowUpRight /></Button>
          </form>
        </div>
      </section>
    </main>
  </Layout>;
}