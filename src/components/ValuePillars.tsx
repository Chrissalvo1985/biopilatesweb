import { PILLARS } from "@/lib/constants";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Leaf, Stethoscope, Users } from "lucide-react";

const ICONS = {
  stethoscope: Stethoscope,
  users: Users,
  leaf: Leaf,
} as const;

export function ValuePillars() {
  return (
    <section className="relative -mt-16 z-10 px-5 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {PILLARS.map((pillar, i) => {
          const Icon = ICONS[pillar.icon];
          return (
            <AnimateIn key={pillar.title} delay={i * 0.08}>
              <article className="group h-full rounded-3xl border border-bio-green/10 bg-white p-7 shadow-xl shadow-bio-charcoal/5 transition hover:-translate-y-1 hover:border-bio-green/25 hover:shadow-2xl">
                <div className="mb-5 inline-flex rounded-2xl bg-bio-green/10 p-3 text-bio-green transition group-hover:bg-bio-green group-hover:text-white">
                  <Icon size={24} strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-xl font-semibold text-bio-charcoal">
                  {pillar.title}
                </h3>
                <p className="mt-3 leading-relaxed text-bio-grey">{pillar.description}</p>
              </article>
            </AnimateIn>
          );
        })}
      </div>
    </section>
  );
}
