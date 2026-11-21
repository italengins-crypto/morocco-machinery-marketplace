import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
export const Route = createFileRoute("/a-propos")({
  head: () => ({ meta: [{ title: "À propos | ITALENGINS" }, { name: "description", content: "ITALENGINS, spécialiste des engins BTP et groupes électrogènes au Maroc." }, { property: "og:title", content: "À propos | ITALENGINS" }, { property: "og:description", content: "ITALENGINS, spécialiste des engins BTP et groupes électrogènes au Maroc." }] }),
  component: Page,
});
function Page() {
  return (<><PageHero eyebrow="À propos" title="ITALENGINS" text="Vente, location, maintenance et formation sur les équipements BTP et industriels au Maroc." /></>);
}
