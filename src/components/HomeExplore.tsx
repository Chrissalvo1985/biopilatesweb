import { NAV_LINKS } from "@/lib/constants";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const DESCRIPTIONS: Record<string, string> = {
  "/nuestro-centro": "Conoce nuestro espacio y al profesional que guía cada sesión.",
  "/clases-y-evaluacion": "Evaluación inicial y clases de Pilates Reformer en grupos reducidos.",
  "/horarios-y-valores": "Horarios flexibles y planes según tu frecuencia mensual.",
  "/contacto": "Agenda tu evaluación o resuelve tus dudas directamente con nosotros.",
};

export function HomeExplore() {
  const links = NAV_LINKS.filter((l) => l.href !== "/");

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <AnimateIn className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-bio-green">
            Explora
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-bio-charcoal sm:text-4xl">
            Todo lo que necesitas saber
          </h2>
        </AnimateIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {links.map((link, i) => (
            <AnimateIn key={link.href} delay={i * 0.08}>
              <Link
                href={link.href}
                className="group flex h-full flex-col justify-between rounded-3xl border border-bio-green/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-bio-green/25 hover:shadow-lg"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-bio-charcoal group-hover:text-bio-green-dark">
                    {link.label}
                  </h3>
                  <p className="mt-2 text-bio-grey leading-relaxed">
                    {DESCRIPTIONS[link.href]}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-bio-green">
                  Ver más
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
