import { Classes } from "@/components/Classes";
import { PageHero } from "@/components/PageHero";
import { IMAGES } from "@/lib/images";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clases y Evaluación",
  description:
    "Clase de evaluación y Pilates Reformer en grupos de 4–5 personas, supervisadas por kinesiólogo en BioPilates, La Reina.",
};

export default function ClasesPage() {
  return (
    <>
      <PageHero
        title="Clases y Evaluación"
        description="Pilates Reformer con respaldo clínico. Empieza con una evaluación personalizada y avanza con confianza."
        image={IMAGES.pageHero.clases}
      />
      <Classes />
    </>
  );
}
