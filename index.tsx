import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Eye,
  Mail,
  MessageCircle,
  Quote,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";

import logo from "@/assets/tumbuhweb-logo.jpeg.asset.json";
import { useSiteContent, waLink, type SiteContent } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TumbuhWeb — Jasa Pembuatan Website untuk Semua Usaha" },
      {
        name: "description",
        content:
          "Jasa pembuatan website modern, responsif, dan profesional mulai Rp199.000. Untuk UMKM, toko online, kuliner, hingga perusahaan. Konsultasi gratis.",
      },
      { property: "og:title", content: "TumbuhWeb — Bangun Digitalnya, Tumbuhkan Bisnisnya" },
      {
        property: "og:description",
        content: "Jasa pembuatan website untuk pedagang dan pengusaha. Lihat paket dan konsultasi gratis.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#profil", label: "Profil" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#paket", label: "Paket" },
  { href: "#portofolio", label: "Portofolio" },
  { href: "#kontak", label: "Kontak" },
];

const ICONS = [Sparkles, Smartphone, ShoppingBag, MessageCircle];

function WaButton({
  content,
  pesan,
  children,
  className,
}: {
  content: SiteContent;
  pesan: string;
  children: ReactNode;
  className?: string;
}) {
  const href = waLink(content.whatsapp, pesan);
  return (
    <a
      href={href ?? "#kontak"}
      {...(href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-bold text-whatsapp-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden",
        className,
      )}
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden />
      {children}
    </a>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold tracking-[0.25em] text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-muted-foreground">{text}</p> : null}
    </div>
  );
}

function BrowserMock({ variant, hue }: { variant: number; hue: string }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="flex items-center gap-1.5 border-b bg-muted px-3 py-2">
        <span className="size-2 rounded-full bg-destructive/70" />
        <span className="size-2 rounded-full bg-chart-4/80" />
        <span className="size-2 rounded-full bg-whatsapp/80" />
        <span className="ml-2 h-2 flex-1 rounded-full bg-background" />
      </div>
      <div className="space-y-2 p-3">
        <div
          className={cn("flex h-20 rounded-lg p-3", variant % 3 === 1 ? "items-end" : "items-center")}
          style={{ background: `linear-gradient(135deg, ${hue}, color-mix(in oklab, ${hue} 35%, var(--background)))` }}
        >
          <div className="space-y-1.5">
            <div className="h-2 w-20 rounded-full bg-foreground/90" />
            <div className="h-1.5 w-28 rounded-full bg-foreground/50" />
            <div className="h-3 w-12 rounded-full bg-background/80" />
          </div>
        </div>
        <div className={cn("grid gap-2", variant % 3 === 2 ? "grid-cols-2" : "grid-cols-3")}>
          {Array.from({ length: variant % 3 === 2 ? 2 : 3 }).map((_, i) => (
            <div key={i} className="space-y-1.5 rounded-md bg-muted p-2">
              <div className="h-6 rounded" style={{ background: `color-mix(in oklab, ${hue} 45%, transparent)` }} />
              <div className="h-1.5 w-3/4 rounded-full bg-foreground/40" />
              <div className="h-1.5 w-1/2 rounded-full bg-foreground/20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Index() {
  const c = useSiteContent();
  const pesanUmum = "Halo TumbuhWeb, saya ingin konsultasi tentang pembuatan website.";

  return (
    <div className="min-h-screen overflow-x-clip">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <img src={logo.url} alt="Logo TumbuhWeb" width={36} height={36} className="size-9 shrink-0 rounded-lg" />
            <span className="truncate text-lg font-extrabold italic">
              Tumbuh<span className="text-primary">Web</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
          <WaButton content={c} pesan={pesanUmum} className="shrink-0 px-4 py-2">
            Konsultasi
          </WaButton>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate">
          <div className="absolute inset-0 -z-10 bg-grid" aria-hidden />
          <div className="wave-blob absolute -top-40 -left-40 -z-10 size-96 opacity-30" aria-hidden />
          <div className="wave-blob absolute -right-48 bottom-0 -z-10 size-[28rem] opacity-40" aria-hidden />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-xs font-bold tracking-wide text-primary uppercase">
                <TrendingUp className="size-3.5" aria-hidden />
                {c.label}
              </p>
              <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                <span className="text-brand-gradient">{c.judulHero}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">{c.subHero}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.lencana.map((l) => (
                  <li key={l} className="rounded-full bg-secondary px-3.5 py-1.5 text-sm font-semibold">
                    {l}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <WaButton content={c} pesan={pesanUmum}>
                  Konsultasi Gratis
                </WaButton>
                <a
                  href="#paket"
                  className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  Lihat Paket
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>

            {/* Ornamen: jendela browser */}
            <div className="relative mx-auto w-full max-w-md" aria-hidden>
              <div className="animate-float rounded-2xl border bg-card p-3 shadow-glow">
                <div className="flex items-center gap-1.5 px-1 pb-3">
                  <span className="size-2.5 rounded-full bg-destructive/70" />
                  <span className="size-2.5 rounded-full bg-chart-4/80" />
                  <span className="size-2.5 rounded-full bg-whatsapp/80" />
                  <span className="ml-3 flex-1 rounded-full bg-muted px-3 py-1 text-[10px] text-muted-foreground">
                    tokokamu.com
                  </span>
                </div>
                <div className="rounded-xl bg-surface p-5">
                  <div className="h-3 w-24 rounded-full bg-primary" />
                  <div className="mt-3 h-2 w-3/4 rounded-full bg-foreground/40" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-foreground/20" />
                  <svg viewBox="0 0 300 110" className="mt-5 w-full">
                    <defs>
                      <linearGradient id="g" x1="0" x2="1">
                        <stop offset="0" stopColor="var(--primary-glow)" />
                        <stop offset="1" stopColor="var(--primary)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M5 95 C 60 90, 80 60, 120 66 S 170 80, 200 45 S 250 30, 280 12"
                      fill="none"
                      stroke="url(#g)"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path d="M262 8 L288 6 L282 32 Z" fill="var(--primary)" />
                  </svg>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-14 rounded-lg bg-muted" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-3 rounded-xl border bg-card px-4 py-2.5 font-mono text-xs text-primary shadow-glow sm:-left-8">
                {"<bisnis tumbuh />"}
              </div>
            </div>
          </div>
        </section>

        {/* Profil */}
        <section id="profil" className="border-y bg-surface">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-primary uppercase">Profil</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{c.judulProfil}</h2>
              <p className="mt-5 text-lg text-muted-foreground">{c.profil}</p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-2xl border bg-card p-6">
                <h3 className="flex items-center gap-2 font-bold">
                  <Eye className="size-5 text-primary" aria-hidden /> Visi
                </h3>
                <p className="mt-3 text-muted-foreground">{c.visi}</p>
              </div>
              <div className="rounded-2xl border bg-card p-6">
                <h3 className="flex items-center gap-2 font-bold">
                  <Target className="size-5 text-primary" aria-hidden /> Misi
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {c.misi.map((m) => (
                    <li key={m} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 text-muted-foreground">
                      <Check className="mt-1 size-4 text-primary" aria-hidden />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Keunggulan */}
        <section id="keunggulan" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionTitle eyebrow="Keunggulan" title="Kenapa memilih TumbuhWeb?" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.keunggulan.map((k, i) => {
              const Icon = ICONS[i % ICONS.length] ?? Sparkles;
              return (
                <div key={k.judul} className="rounded-2xl border bg-card p-6 transition-colors hover:border-primary">
                  <span className="bg-brand-gradient inline-flex size-11 items-center justify-center rounded-xl text-primary-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-bold">{k.judul}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{k.deskripsi}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Paket */}
        <section id="paket" className="relative border-y bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <SectionTitle eyebrow="Paket & Harga" title="Pilih paket sesuai kebutuhan usahamu" text={c.catatanPaket} />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {c.paket.map((p) => (
                <article
                  key={p.nama}
                  className={cn(
                    "relative flex flex-col rounded-3xl border bg-card p-7",
                    p.unggulan && "border-primary shadow-glow lg:-translate-y-3",
                  )}
                >
                  {p.unggulan ? (
                    <span className="bg-brand-gradient absolute -top-3 left-7 rounded-full px-3 py-1 text-xs font-bold text-primary-foreground">
                      Paling diminati
                    </span>
                  ) : null}
                  <h3 className="text-xl font-extrabold">{p.nama}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.ringkasan}</p>
                  <p className="mt-6 text-4xl font-extrabold tracking-tight text-primary">{p.harga}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.fitur.map((f) => (
                      <li key={f} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 text-sm">
                        <Check className="mt-0.5 size-4 text-primary" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <WaButton
                    content={c}
                    pesan={`Halo TumbuhWeb, saya ingin memesan paket ${p.nama} (${p.harga}).`}
                    className="mt-8 w-full"
                  >
                    Pesan paket {p.nama}
                  </WaButton>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Portofolio */}
        <section id="portofolio" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionTitle
            eyebrow="Galeri Portofolio"
            title="Contoh website yang bisa kami buat"
            text="Setiap usaha punya gaya sendiri. Berikut contoh rancangan untuk berbagai jenis usaha."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.portofolio.map((p, i) => (
              <figure key={p.judul + i} className="rounded-2xl border bg-card p-4">
                <BrowserMock variant={i} hue={`var(--chart-${(i % 5) + 1})`} />
                <figcaption className="mt-4 flex items-center justify-between gap-3 px-1">
                  <span className="min-w-0 truncate font-bold">{p.judul}</span>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                    {p.kategori}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Testimoni: hanya tampil bila sudah ada */}
        {c.testimoni.length > 0 ? (
          <section id="testimoni" className="border-y bg-surface">
            <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
              <SectionTitle eyebrow="Testimoni" title="Kata pelanggan kami" />
              <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {c.testimoni.map((t, i) => (
                  <blockquote key={t.nama + i} className="rounded-2xl border bg-card p-6">
                    <Quote className="size-6 text-primary" aria-hidden />
                    <p className="mt-4">{t.isi}</p>
                    <footer className="mt-5 text-sm">
                      <span className="font-bold">{t.nama}</span>
                      {t.usaha ? <span className="text-muted-foreground"> · {t.usaha}</span> : null}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Kontak */}
        <section id="kontak" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="relative isolate overflow-hidden rounded-3xl border bg-card px-6 py-14 text-center sm:px-12">
            <div className="wave-blob absolute -top-32 -right-24 -z-10 size-72 opacity-50" aria-hidden />
            <div className="wave-blob absolute -bottom-32 -left-24 -z-10 size-72 opacity-40" aria-hidden />
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              {c.judulAjakan}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{c.teksAjakan}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {c.whatsapp ? (
                <WaButton content={c} pesan={pesanUmum}>
                  WhatsApp: {c.whatsapp}
                </WaButton>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed px-6 py-3 text-sm text-muted-foreground">
                  <MessageCircle className="size-4" aria-hidden /> Nomor WhatsApp belum diisi
                </span>
              )}
              {c.email ? (
                <a
                  href={`mailto:${c.email}`}
                  className="inline-flex items-center gap-2 rounded-full border bg-secondary px-6 py-3 text-sm font-bold break-all transition-colors hover:border-primary"
                >
                  <Mail className="size-4 shrink-0" aria-hidden /> {c.email}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-dashed px-6 py-3 text-sm text-muted-foreground">
                  <Mail className="size-4" aria-hidden /> Email belum diisi
                </span>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <p>
            <span className="font-bold text-foreground">TumbuhWeb</span> — Bangun Digitalnya, Tumbuhkan Bisnisnya.
          </p>
          <Link to="/admin" className="underline-offset-4 hover:text-foreground hover:underline">
            Admin
          </Link>
        </div>
      </footer>
    </div>
  );
}
