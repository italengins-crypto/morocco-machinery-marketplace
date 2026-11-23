import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { useSiteContent } from '@/lib/data';
import image from '@/assets/fleet.jpg';
export const Route = createFileRoute("/a-propos")({
  head: () => ({ meta: [{ title: "À propos | ITALENGINS" }, { name: "description", content: "ITALENGINS, spécialiste des engins BTP et groupes électrogènes au Maroc." }, { property: "og:title", content: "À propos | ITALENGINS" }, { property: "og:description", content: "ITALENGINS, spécialiste des engins BTP et groupes électrogènes au Maroc." }] }),
  component: Page,
});
function Page() {
  const { data } = useSiteContent();
  return (<><PageHero eyebrow="À propos" title="ITALENGINS" image={image} text="Vente, location, maintenance et formation sur les équipements BTP et industriels au Maroc." /><section className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><h2 className="text-3xl font-bold uppercase">L’équipement au service de vos projets</h2><p className="mt-6 max-w-3xl whitespace-pre-line text-lg text-muted-foreground">{data?.['about'] || 'ITALENGINS accompagne les professionnels, les entreprises et les particuliers au Maroc dans leurs besoins en engins BTP et groupes électrogènes.'}</p><div className="mt-10 grid gap-8 border-y border-border py-8 md:grid-cols-3">{[{ title: 'BTP & manutention', text: 'Engins de chantier, machines de terrassement et équipements de manutention.' }, { title: 'Énergie industrielle', text: 'Groupes électrogènes pour les chantiers, l’industrie et les besoins de secours.' }, { title: 'Services & compétences', text: 'Maintenance, assistance technique et formation pratique à la conduite des engins.' }].map(s => <div key={s.title}><h3 className="text-2xl font-bold uppercase">{s.title}</h3><p className="mt-3 text-muted-foreground">{s.text}</p></div>)}</div><Button asChild variant="ink" size="xl" className="mt-8"><Link to="/contact">Contactez ITALENGINS</Link></Button></section></>);
}
