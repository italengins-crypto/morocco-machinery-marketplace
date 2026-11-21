import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Administration | ITALENGINS" }, { name: "description", content: "Espace administration ITALENGINS." }, { property: "og:title", content: "Administration | ITALENGINS" }, { property: "og:description", content: "Espace administration ITALENGINS." }] }),
  component: Page,
});
function Page() {
  return (<><section className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><h1 className="text-3xl font-bold uppercase">Administration</h1><p className="mt-4 text-muted-foreground">Tableau de bord en cours de construction.</p></section></>);
}
