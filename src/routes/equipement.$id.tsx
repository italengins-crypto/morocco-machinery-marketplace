import { createFileRoute, Link } from "@tanstack/react-router";
import { useEquipmentItem, parseSpecs } from "@/lib/data";
import { RequestForm } from "@/components/site/RequestForm";
import { formatPrice, AVAILABILITY_LABEL, CONDITION_LABEL } from "@/lib/site";
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { pageMeta } from '@/lib/meta';
export const Route = createFileRoute("/equipement/$id")({
  head: () => pageMeta('Fiche équipement | ITALENGINS', 'Caractéristiques techniques, photos et demande de devis ou de location pour un équipement ITALENGINS.'),
  component: Page,
});
function Page() {
  const { id } = Route.useParams();
  const { data: e, isLoading, error } = useEquipmentItem(id);
  if (isLoading) return <p className="p-10">Chargement…</p>;
  if (error) return <p className="p-10 text-destructive">Chargement impossible. Veuillez réessayer.</p>;
  if (!e) return <section className="p-10"><h1 className="text-3xl">Équipement introuvable.</h1><Button asChild className="mt-5"><Link to="/vente">Retour au catalogue</Link></Button></section>;
  const label = `${e.brand} ${e.model} – ${e.name}`;
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
      <div className="min-w-0"><Button asChild variant="outline" className="mb-5"><Link to={e.kind === 'groupe' ? '/groupes-electrogenes' : '/vente'}>Retour au catalogue</Link></Button><div className="grid gap-3">{e.imageUrls.length ? e.imageUrls.map((u) => <a key={u} href={u} target="_blank" rel="noreferrer"><img src={u} alt={e.name} className="w-full rounded-sm" /></a>) : <p className="border border-border p-10 text-muted-foreground">Photos à venir</p>}</div></div>
      <div>
        <p className="eyebrow">{e.brand} {e.model}</p>
        <h1 className="text-4xl font-bold uppercase">{e.name}</h1>
        <p className="mt-2">{CONDITION_LABEL[e.condition]} {e.year ?? ""} · {AVAILABILITY_LABEL[e.availability]} {e.power_kva ? `· ${e.power_kva} kVA` : ""} {e.engine ? `· ${e.engine}` : ""}</p>
        <p className="mt-3 font-display text-2xl">{formatPrice(e.price) ?? "Prix sur demande"}</p>
        <p className="mt-4 whitespace-pre-line text-muted-foreground">{e.description}</p>
        <ul className="mt-4 text-sm">{parseSpecs(e.specs).map((s) => <li key={s.label}><strong>{s.label} :</strong> {s.value}</li>)}</ul>
        <h2 className="mt-8 mb-4 text-2xl font-bold uppercase">Devis ou location</h2>
        <Tabs defaultValue="devis"><TabsList className="mb-5"><TabsTrigger value="devis">Demander un devis</TabsTrigger><TabsTrigger value="location">Demander une location</TabsTrigger></TabsList><TabsContent value="devis"><RequestForm type="devis" equipmentId={e.id} equipmentLabel={label} /></TabsContent><TabsContent value="location"><RequestForm type="location" equipmentId={e.id} equipmentLabel={label} fields={[{name:'start',label:'Date de début',kind:'date',required:true},{name:'end',label:'Date de fin',kind:'date',required:true},{name:'site',label:'Lieu du chantier',kind:'text',required:true},{name:'operator',label:'Opérateur',kind:'select',options:['Avec opérateur','Sans opérateur'],required:true}]} /></TabsContent></Tabs>
      </div>
    </section>
  );
}
