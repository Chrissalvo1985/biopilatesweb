import { Center } from "@/components/Center";
import { PageHero } from "@/components/PageHero";
import { Professional } from "@/components/Professional";
import { IMAGES } from "@/lib/images";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nuestro Centro",
  description:
    "Conoce el espacio BioPilates en La Reina: ambiente sereno, equipamiento de primer nivel y supervisión de Daniela Montero de Caso, kinesióloga.",
};

export default function NuestroCentroPage() {
  return (
    <>
      <PageHero
        title="Nuestro Centro"
        description="Un espacio cálido y sereno, con madera, luz natural y vista al jardín, diseñado para tu bienestar integral."
        image={IMAGES.pageHero.centro}
      />
      <Center />
      <Professional />
    </>
  );
}
