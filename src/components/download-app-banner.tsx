import { Download, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { isIos, useInstallApp } from "@/lib/install-app";

export function DownloadAppBanner() {
  const { ready, installed, install, guideOpen, setGuideOpen } = useInstallApp();
  if (!ready || installed) return null;
  return (
    <>
      <div role="region" aria-label="Download aplikasi Nempo" className="install-app-banner mx-auto mb-2 flex max-w-md items-center gap-3 rounded-lg p-3 md:max-w-xl">
        <Smartphone className="size-7 shrink-0 install-app-banner-title" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="install-app-banner-title text-sm font-bold">Aplikasi Nempo Garut</p>
        </div>
        <Button onClick={() => { void install(); }} className="install-app-banner-cta shrink-0 gap-2 text-xs"><Download />Download</Button>
      </div>
      <Dialog open={guideOpen} onOpenChange={setGuideOpen}>
        <DialogContent className="max-w-sm rounded-lg">
          <DialogTitle>Pasang Nempo Garut</DialogTitle>
          <DialogDescription>
            {isIos() ? "Buka situs ini di Safari, ketuk Bagikan, lalu pilih Tambahkan ke Layar Utama." : "Buka situs ini di Chrome atau Edge, buka menu browser, lalu pilih Instal aplikasi atau Tambahkan ke layar utama."}
          </DialogDescription>
          <Button onClick={() => setGuideOpen(false)}>Mengerti</Button>
        </DialogContent>
      </Dialog>
    </>
  );
}