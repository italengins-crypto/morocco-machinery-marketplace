import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { RequestForm } from "@/components/site/RequestForm";
import { ContactDetails } from '@/components/site/ContactDetails';
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | ITALENGINS" }, { name: "description", content: "Contactez ITALENGINS." }, { property: "og:title", content: "Contact | ITALENGINS" }, { property: "og:description", content: "Contactez ITALENGINS." }] }),
  component: Page,
});
function Page() {
  return (<><PageHero eyebrow="Contact" title="Contactez-nous" /><section className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><ContactDetails /><h2 className="mb-6 text-3xl font-bold uppercase">Parlons de votre projet</h2><div className="max-w-4xl"><RequestForm type="contact" messageRequired /></div></section></>);
}
