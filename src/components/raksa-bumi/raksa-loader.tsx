import raksaBumiLogo from "@/assets/raksa-bumi-logo.jpg";

/** Layar pemuatan hijau berlogo Raksa Bumi Garut, dipakai saat buka atau pindah halaman Raksa Bumi. */
export function RaksaLoader({ pudar = false }: { pudar?: boolean }) {
  return (
    <div className="rb-loader" data-pudar={pudar} role="status" aria-label="Memuat halaman Raksa Bumi Garut">
      <div className="rb-loader-ring" aria-hidden="true" />
      <img src={raksaBumiLogo} alt="" width={112} height={112} className="rb-loader-logo" decoding="async" />
      <p className="rb-loader-teks">Raksa Bumi Garut</p>
      <div className="rb-loader-bar" aria-hidden="true"><span /></div>
    </div>
  );
}