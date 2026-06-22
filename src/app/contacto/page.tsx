import { Contact } from "@/components/Contact";
import { PageHero } from "@/components/PageHero";
import { IMAGES } from "@/lib/images";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contáctanos para agendar tu clase de evaluación. Teléfono, email y dirección en La Reina, Santiago.",
};

export default function ContactoPage() {
  return (
    <>
      <PageHero
        title="Contáctanos"
        description="¿Estás preparado para empezar? Escríbenos y te ayudamos a dar el primer paso."
        image={IMAGES.pageHero.contacto}
      />
      <Contact />
    </>
  );
}
