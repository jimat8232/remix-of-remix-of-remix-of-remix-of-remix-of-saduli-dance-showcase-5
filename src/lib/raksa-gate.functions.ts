import { createServerFn } from "@tanstack/react-start";
import { useSession, setResponseHeader } from "@tanstack/react-start/server";
import { redirect } from "@tanstack/react-router";
import { z } from "zod";

export const periksaAksesRaksa = createServerFn({ method: "GET" }).handler(async () => {
  const raw = process.env["RAKSA_SESSION_SECRET"];
  if (!raw) throw new Error("Kunci sesi Raksa Bumi belum tersedia.");
  const { kunciSesi } = await import("./raksa-password.server");
  const password = kunciSesi(raw);
  setResponseHeader("Cache-Control", "private, no-store");
  const session = await useSession<{ unlocked?: boolean }>({
    name: "raksa-session", password, maxAge: 60 * 60 * 24 * 7,
    cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/" },
  });
  return { unlocked: session.data.unlocked === true };
});

export const bukaRaksa = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ password: z.string().min(1).max(128) }).parse(input))
  .handler(async ({ data }) => {
    const expected = process.env["RAKSA_SITE_PASSWORD"];
    const raw = process.env["RAKSA_SESSION_SECRET"];
    if (!expected || !raw) throw new Error("Kunci Raksa Bumi belum tersedia.");
    const { cocokkanKataSandi, kunciSesi } = await import("./raksa-password.server");
    const password = kunciSesi(raw);
    if (!cocokkanKataSandi(data.password, expected)) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { ok: false };
    }
    setResponseHeader("Cache-Control", "private, no-store");
    const session = await useSession<{ unlocked?: boolean }>({
      name: "raksa-session", password, maxAge: 60 * 60 * 24 * 7,
      cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/" },
    });
    await session.update({ unlocked: true });
    return { ok: true };
  });

export async function wajibAksesRaksa() {
  const access = await periksaAksesRaksa();
  if (!access.unlocked) throw redirect({ to: "/raksa-bumi/masuk", search: { next: "/raksa-bumi" } });
}

export async function sebelumRaksa({ location }: { location: { href: string } }) {
  const access = await periksaAksesRaksa();
  if (!access.unlocked) throw redirect({ to: "/raksa-bumi/masuk", search: { next: location.href } });
}