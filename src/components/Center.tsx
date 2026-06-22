import { IMAGES } from "@/lib/images";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

export function Center() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Nuestro centro"
          title="Un espacio diseñado para tu bienestar"
          description="BioPilates nace como un centro integral de excelencia en un ambiente cálido y sereno. Elementos en madera, amplios ventanales con vista al jardín y equipamiento de primer nivel para una experiencia de desconexión y concentración."
          align="center"
        />

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {IMAGES.gallery.map((image, i) => (
            <AnimateIn
              key={image.src}
              delay={i * 0.06}
              className={`relative overflow-hidden rounded-2xl ${image.span} min-h-[180px]`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
