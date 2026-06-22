import { PageHero } from "@/components/PageHero";
import { Schedule } from "@/components/Schedule";
import { IMAGES } from "@/lib/images";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Horarios y Valores",
  description:
    "Horarios de clases grupales y valores por sesión en BioPilates. Clases personalizadas según disponibilidad.",
};

export default function HorariosPage() {
  return (
    <>
      <PageHero
        title="Horarios y Valores"
        description="Flexibilidad para tu rutina. Clases de lunes a viernes con planes según tu frecuencia mensual."
        image={IMAGES.pageHero.horarios}
      />
      <Schedule />
    </>
  );
}
