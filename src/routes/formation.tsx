import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { RequestForm } from "@/components/site/RequestForm";
import { TRAININGS } from "@/lib/site";
import image from '@/assets/training.jpg';
import { TrainingContent } from '@/components/site/ServiceContent';
export const Route = createFileRoute("/formation")({
  head: () => ({ meta: [{ title: "Formation professionnelle | ITALENGINS" }, { name: "description", content: "Formation pratique à la conduite d'engins de chantier." }, { property: "og:title", content: "Formation professionnelle | ITALENGINS" }, { property: "og:description", content: "Formation pratique à la conduite d'engins de chantier." }] }),
  component: Page,
});
function Page() {
  return (<><PageHero eyebrow="Formation" image={image} title="Formation à la conduite d'engins" text="Les attestations délivrées sont des attestations de formation et non des diplômes d'État." /><section className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><TrainingContent /><div className="max-w-4xl"><RequestForm type="formation" showCompany={false} showEmail={false} fields={[{name:'t',label:'Formation souhaitée',kind:'select',options:TRAININGS,required:true},{name:'x',label:'Expérience',kind:'text'},{name:'d',label:'Disponibilités',kind:'text'}]} submitLabel="S'inscrire" /></div></section></>);
}
