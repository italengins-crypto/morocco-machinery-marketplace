import { createFileRoute } from "@tanstack/react-router";
import { useEquipmentItem, parseSpecs } from "@/lib/data";
import { RequestForm } from "@/components/site/RequestForm";
import { formatPrice, AVAILABILITY_LABEL, CONDITION_LABEL } from "@/lib/site";
export const Route = createFileRoute("/equipement/$id")({
  head: () => ({ meta: [{ title: "Fiche équipement | ITALENGINS" }, { name: "description", content: "Fiche technique d'équipement ITALENGINS." }] }),
  component: Page,
});
function Page() {
  const { id } = Route.useParams();
  const { data: e, isLoading } = useEquipmentItem(id);
  if (isLoading) return <p className="p-10">Chargement…</p>;
  if (!e) return <p className="p-10">Équipement introuvable.</p>;
  const label = `${e.brand} ${e.model} – ${e.name}`;
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
      <div className="grid gap-3">{e.imageUrls.map((u) => <img key={u} src={u} alt={e.name} className="rounded-sm" />)}</div>
      <div>
        <p className="eyebrow">{e.brand} {e.model}</p>
        <h1 className="text-4xl font-bold uppercase">{e.name}</h1>
        <p className="mt-2">{CONDITION_LABEL[e.condition]} {e.year ?? ""} · {AVAILABILITY_LABEL[e.availability]} {e.power_kva ? `· ${e.power_kva} kVA` : ""} {e.engine ? `· ${e.engine}` : ""}</p>
        <p className="mt-3 font-display text-2xl">{formatPrice(e.price) ?? "Prix sur demande"}</p>
        <p className="mt-4 whitespace-pre-line text-muted-foreground">{e.description}</p>
        <ul className="mt-4 text-sm">{parseSpecs(e.specs).map((s) => <li key={s.label}><strong>{s.label} :</strong> {s.value}</li>)}</ul>
        <h2 className="mt-8 mb-4 text-2xl font-bold uppercase">Devis ou location</h2>
        <RequestForm type="devis" equipmentId={e.id} equipmentLabel={label} fields={[{ name: "k", label: "Type de demande", kind: "select", options: ["Devis d'achat", "Location"], required: true }]} />
      </div>
    </section>
  );
}
