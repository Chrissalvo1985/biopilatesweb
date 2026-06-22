import { IMAGES } from "@/lib/images";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

export function Objectives() {
  return (
    <section className="bg-bio-cream py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Nuestra filosofía"
            title="Pilates con enfoque terapéutico y humano"
          />
          <AnimateIn className="mt-8 space-y-5 text-bio-grey leading-relaxed" delay={0.1}>
            <p>
              En BioPilates creemos firmemente en el método Pilates como una herramienta
              integral para el bienestar físico y emocional. Su práctica regular contribuye
              a la prevención de lesiones, la rehabilitación y el fortalecimiento físico
              general, con un desarrollo progresivo de fuerza, flexibilidad y resistencia
              en un ambiente controlado y seguro.
            </p>
            <p>
              El objetivo de cada sesión es alcanzar un cuerpo más equilibrado, alineado y
              ágil, promoviendo mayor conciencia corporal y autoestima fortalecida. Buscamos
              una experiencia que favorezca el bienestar integral de cada persona.
            </p>
            <p className="rounded-2xl border-l-4 border-bio-green bg-white p-5 text-bio-charcoal shadow-sm">
              <strong className="font-semibold text-bio-green-dark">
                Cada cuerpo es único.
              </strong>{" "}
              Todas nuestras clases son dirigidas por un kinesiólogo con sólida experiencia
              en rehabilitación kinésica, con adaptaciones según tus necesidades, capacidades
              y objetivos individuales.
            </p>
          </AnimateIn>
        </div>

        <AnimateIn delay={0.15} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-bio-charcoal/15">
            <Image
              src={IMAGES.objectives}
              alt="Sesión de Pilates Reformer en BioPilates"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-bio-green px-6 py-5 text-white shadow-xl lg:block">
            <p className="font-display text-3xl font-semibold">+10 años</p>
            <p className="text-sm text-white/80">de experiencia clínica</p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
