import { IMAGES } from "@/lib/images";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckCircle2, ClipboardList, Dumbbell } from "lucide-react";
import Image from "next/image";

const CLASSES = [
  {
    icon: ClipboardList,
    title: "Clase de Evaluación",
    duration: "50 minutos",
    description:
      "Sesión personalizada para conocer tu historial, identificar lesiones o condiciones y enseñarte la ejecución correcta del Pilates Reformer. Es el primer paso para un programa adaptado a ti.",
    highlights: [
      "Anamnesis y evaluación postural",
      "Introducción al reformer",
      "Plan personalizado de trabajo",
    ],
    image: IMAGES.evaluation,
  },
  {
    icon: Dumbbell,
    title: "Pilates Reformer",
    duration: "50 minutos",
    description:
      "Clases grupales de máximo 5 personas, supervisadas por kinesiólogo. Trabajo de fuerza, flexibilidad y control corporal con progresión segura y adaptaciones individuales en cada sesión.",
    highlights: [
      "Grupos de 4–5 personas",
      "Supervisión kinesiológica constante",
      "Prevención, rehabilitación y rendimiento",
    ],
    image: IMAGES.reformer,
  },
] as const;

export function Classes() {
  return (
    <section className="bg-bio-charcoal py-24 text-white lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Clases y evaluación"
          title="Pilates Reformer con respaldo clínico"
          description="Dos modalidades pensadas para que empieces con seguridad y avances con confianza, siempre bajo la mirada experta de un kinesiólogo."
          align="center"
          variant="dark"
        />

        <div className="mt-16 space-y-8">
          {CLASSES.map((item, i) => {
            const Icon = item.icon;
            const reversed = i % 2 === 1;
            return (
              <AnimateIn key={item.title} delay={i * 0.1}>
                <article
                  className={`grid items-center gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:grid-cols-2 lg:gap-12 lg:p-10 ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div>
                    <div className="mb-4 inline-flex items-center gap-3 rounded-full bg-bio-green/20 px-4 py-2 text-sm font-medium text-bio-green-light">
                      <Icon size={18} />
                      {item.duration}
                    </div>
                    <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-white/75">
                      {item.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3 text-white/85">
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-bio-green-light"
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
