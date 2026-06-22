import { CREDENTIALS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Award } from "lucide-react";
import Image from "next/image";

export function Professional() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Profesional"
          title="Experiencia que respalda cada movimiento"
          align="center"
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[340px_1fr] lg:gap-16">
          <AnimateIn className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-full ring-4 ring-bio-green/20 ring-offset-4">
              <Image
                src={IMAGES.professional}
                alt="Daniela Montero de Caso"
                fill
                className="object-cover"
                sizes="256px"
              />
            </div>
            <h3 className="mt-6 text-center font-display text-2xl font-semibold text-bio-green">
              Daniela Montero de Caso
            </h3>
            <p className="mt-2 text-center text-bio-grey">
              Kinesióloga titulada Universidad Mayor, Santiago, Chile
            </p>
            <div className="relative mt-6 aspect-[4/5] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={IMAGES.professionalAction}
                alt="Daniela Montero de Caso guiando una clase de Pilates Reformer"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 340px"
              />
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <div className="rounded-3xl border border-bio-green/10 bg-bio-cream p-8 lg:p-10">
              <div className="mb-6 flex items-center gap-3 text-bio-green-dark">
                <Award size={22} />
                <span className="font-semibold">Formación y certificaciones</span>
              </div>
              <ul className="space-y-4">
                {CREDENTIALS.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-bio-grey leading-relaxed before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-bio-green"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
