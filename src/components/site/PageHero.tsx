import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, text, image, children }: { eyebrow: string; title: string; text?: string; image?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      {image && <img src={image} alt="" className="absolute inset-0 size-full object-cover opacity-60" />}
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <p className="eyebrow fade-up">{eyebrow}</p>
        <h1 className="fade-up mt-3 max-w-3xl text-4xl font-bold uppercase leading-[0.95] md:text-6xl">{title}</h1>
        {text && <p className="fade-up mt-5 max-w-2xl text-lg text-ink-muted">{text}</p>}
        {children && <div className="fade-up mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      <div className="hazard-stripe relative h-1.5" />
    </section>
  );
}

export function SectionTitle({ eyebrow, title, text, light }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold uppercase leading-none md:text-5xl">{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-ink-muted" : "text-muted-foreground"}`}>{text}</p>}
    </div>
  );
}
