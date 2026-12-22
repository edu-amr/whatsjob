import type { Metadata } from "next";

import { Actions } from "./_components/actions";
import { AdvancedInputs } from "./_components/advanced-inputs";
import { Charts } from "./_components/charts";
import { DataDisplay } from "./_components/data-display";
import { Forms } from "./_components/forms";
import { Motion } from "./_components/motion";
import { Navigation } from "./_components/navigation";
import { Overlays } from "./_components/overlays";
import { Records } from "./_components/records";
import { Shell } from "./_components/shell";

export const metadata: Metadata = {
  title: "Componentes",
  description: "Biblioteca de componentes do WhatsJob.",
  robots: { index: false },
};

export default function ComponentsPage() {
  return (
    <main className="container-page flex-1 py-12">
      <h1 className="text-4xl text-forest-dark">Componentes</h1>
      <p className="mt-2 text-ink-muted">Todas as peças de interface do site e suas variantes.</p>
      <div className="mt-10 grid gap-16">
        <Actions />
        <Forms />
        <Overlays />
        <Navigation />
        <DataDisplay />
        <Motion />
        <Charts />
        <Shell />
        <Records />
        <AdvancedInputs />
      </div>
    </main>
  );
}
