import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Cog } from "lucide-react";
import type { Equipment } from "@/lib/data";
import { AVAILABILITY_LABEL, CONDITION_LABEL, OFFER_LABEL, formatPrice } from "@/lib/site";

export function EquipmentCard({ item }: { item: Equipment }) {
  const img = item.imageUrls[0];
  return (
    <Link
      to="/equipement/$id"
      params={{ id: item.id }}
      className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {img ? (
          <img src={img} alt={item.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <Cog className="size-10" />
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-sm bg-ink px-2 py-1 font-display text-xs uppercase tracking-wider text-ink-foreground">
          {OFFER_LABEL[item.offer]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow !text-muted-foreground">{item.brand} {item.model}</p>
        <h3 className="mt-1 text-xl font-semibold uppercase leading-tight">{item.name}</h3>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-sm bg-secondary px-2 py-1">{CONDITION_LABEL[item.condition]}</span>
          {item.year && <span className="rounded-sm bg-secondary px-2 py-1">{item.year}</span>}
          {item.power_kva && <span className="rounded-sm bg-secondary px-2 py-1">{item.power_kva} kVA</span>}
          <span className="rounded-sm bg-accent px-2 py-1">{AVAILABILITY_LABEL[item.availability]}</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-display text-lg font-semibold">{formatPrice(item.price) ?? "Prix sur demande"}</span>
          <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
