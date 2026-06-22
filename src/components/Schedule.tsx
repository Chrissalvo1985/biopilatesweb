import { PRICING, SCHEDULE, SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Clock, Phone, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function TimeBlock({
  title,
  times,
}: {
  title: string;
  times: readonly string[];
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h4 className="mb-4 flex items-center gap-2 font-semibold text-bio-charcoal">
        <Clock size={18} className="text-bio-green" />
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {times.map((time) => (
          <span
            key={time}
            className="rounded-full bg-bio-cream px-4 py-2 text-sm font-medium text-bio-charcoal"
          >
            {time}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Schedule() {
  return (
    <section className="bg-bio-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Horarios y valores"
          title="Flexibilidad para tu rutina"
          description="Clases grupales de lunes a viernes. También ofrecemos clases personalizadas según disponibilidad."
          align="center"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <AnimateIn>
            <div className="space-y-5">
              <TimeBlock title="Mañanas" times={SCHEDULE.mornings} />
              <TimeBlock title="Tardes" times={SCHEDULE.afternoons} />
              <div className="rounded-2xl border border-bio-green/20 bg-bio-green/5 p-6">
                <p className="flex items-start gap-3 text-bio-charcoal">
                  <Phone size={18} className="mt-0.5 shrink-0 text-bio-green" />
                  <span>
                    <strong>Clases personalizadas:</strong> consulta disponibilidad
                    llamando al{" "}
                    <Link
                      href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                      className="font-semibold text-bio-green-dark underline-offset-2 hover:underline"
                    >
                      {SITE.phone}
                    </Link>
                  </span>
                </p>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src={IMAGES.schedule}
                alt="Clase grupal en reformer"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </AnimateIn>
        </div>

        <AnimateIn delay={0.15} className="mt-16">
          <div className="overflow-hidden rounded-[2rem] border border-bio-green/10 bg-white shadow-xl">
            <div className="border-b border-bio-green/10 bg-bio-green px-8 py-6 text-white">
              <div className="flex items-center gap-3">
                <Sparkles size={22} />
                <div>
                  <h3 className="font-display text-2xl font-semibold">
                    Clases grupales · 4 personas
                  </h3>
                  <p className="text-sm text-white/80">Valor por sesión según frecuencia mensual</p>
                </div>
              </div>
            </div>

            <div className="grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
              {PRICING.group.map((tier) => (
                <div
                  key={tier.label}
                  className={`p-8 text-center transition ${
                    "highlight" in tier && tier.highlight ? "bg-bio-green/5" : ""
                  }`}
                >
                  <p className="text-sm font-medium text-bio-grey">{tier.label}</p>
                  <p className="mt-3 font-display text-4xl font-semibold text-bio-green">
                    {tier.price}
                  </p>
                  <p className="mt-1 text-sm text-bio-grey">por clase</p>
                  {"highlight" in tier && tier.highlight && (
                    <span className="mt-4 inline-block rounded-full bg-bio-green px-3 py-1 text-xs font-semibold text-white">
                      Más popular
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-bio-green/10 bg-bio-cream px-8 py-6 text-center">
              <p className="text-bio-grey">{PRICING.personal.label}</p>
              <p className="mt-2 font-display text-3xl font-semibold text-bio-green-dark">
                {PRICING.personal.price}{" "}
                <span className="text-base font-normal text-bio-grey">por sesión</span>
              </p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
