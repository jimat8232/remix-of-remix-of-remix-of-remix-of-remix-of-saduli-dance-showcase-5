import { useState } from "react";
import { ArrowRight, Lightbulb, Mic2, Megaphone, Palette, Users, Handshake, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EVENT_COLLABORATION, eventCollaborationWaUrl } from "@/data/event-collaboration";
import stagePhoto from "@/assets/momen-event-panggung.jpg";

const supportIcons = [Lightbulb, Mic2, Megaphone, Palette, Users];

export function EventCollaboration() {
  const [modelId, setModelId] = useState<string>("talent-fee");
  const selected = EVENT_COLLABORATION.models.find(model => model.id === modelId) ?? EVENT_COLLABORATION.models[0];

  return (
    <div className="eo-collaboration" data-no-deer>
      <section aria-labelledby="eo-collaboration-title" className="relative isolate overflow-hidden bg-foreground text-background" data-no-deer>
        <img src={stagePhoto} alt="Pertunjukan musik di panggung terbuka dengan latar pegunungan" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="eo-collaboration-shade absolute inset-0 -z-10" />
        <div className="mx-auto flex min-h-[440px] max-w-6xl flex-col justify-end px-5 pb-9 pt-12 sm:min-h-[510px] sm:px-8 sm:pb-12">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold"><Handshake className="size-4 text-accent" />Nempo.id · Event Organizer</p>
          <p className="mb-2 font-[family-name:var(--font-wed-hand)] text-xl text-accent sm:text-2xl">bikin tempatmu punya cerita</p>
          <h1 id="eo-collaboration-title" className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">{EVENT_COLLABORATION.title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-background/90 sm:text-base">{EVENT_COLLABORATION.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="min-h-12 rounded-full px-6 font-semibold"><a href={eventCollaborationWaUrl()} target="_blank" rel="noopener noreferrer">Ajak Nempo Kolaborasi<ArrowRight /></a></Button>
            <Button asChild variant="outline" className="min-h-12 rounded-full border-background/50 bg-background/10 px-5 text-background"><a href="#skema-kolaborasi">Pilihan kerja sama<ArrowRight /></a></Button>
          </div>
        </div>
      </section>

      <section id="skema-kolaborasi" aria-labelledby="eo-scheme-title" className="scroll-mt-24 border-b border-border bg-background text-foreground">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 md:grid-cols-[1fr_1.2fr] md:gap-12 md:py-12">
          <div>
            <p className="text-xs font-bold uppercase text-primary">Fleksibel, bukan satu paket untuk semua</p>
            <h2 id="eo-scheme-title" className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">Cari skema yang cocok.<br />Bangun manfaat bersama.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">{EVENT_COLLABORATION.agreement}</p>
          </div>
          <div className="min-w-0">
            <div role="group" aria-label="Skema kolaborasi acara" className="grid grid-cols-3 gap-2">
              {EVENT_COLLABORATION.models.map(model => <Button key={model.id} variant={modelId === model.id ? "default" : "outline"} aria-pressed={modelId === model.id} onClick={() => setModelId(model.id)} className="min-h-11 rounded-full px-2 text-xs font-semibold sm:text-sm">{modelId === model.id && <Check />}{model.title}</Button>)}
            </div>
            <div className="mt-4 min-h-32 border-l-2 border-primary pl-4">
              <h3 className="text-lg font-bold">{selected.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{selected.description}</p>
              <Button asChild variant="link" className="mt-2 h-auto justify-start px-0 text-sm font-semibold"><a href={eventCollaborationWaUrl(selected.id)} target="_blank" rel="noopener noreferrer">Bahas skema ini<ArrowRight /></a></Button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="eo-support-title" className="bg-muted text-foreground">
        <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
          <p className="text-xs font-bold uppercase text-primary">Dari ide sampai pelaksanaan</p>
          <h2 id="eo-support-title" className="mt-2 text-2xl font-bold sm:text-3xl">Satu kolaborasi, lima dukungan.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">Nempo membantu menghubungkan kebutuhan venue dengan pengalaman acara. Cakupan setiap dukungan disesuaikan dengan kesepakatan kerja sama.</p>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {EVENT_COLLABORATION.support.map((item, index) => {
              const Icon = supportIcons[index] ?? Handshake;
              return <div key={item.id} className="border-t border-dashed border-border pt-4"><span className="mb-3 flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-background text-primary"><Icon className="size-6" /></span><h3 className="text-sm font-bold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p></div>;
            })}
          </div>
        </div>
      </section>
    </div>
  );
}