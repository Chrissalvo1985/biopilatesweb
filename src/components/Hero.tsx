"use client";

import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <Image
        src={IMAGES.hero}
        alt="Estudio BioPilates con máquinas reformer"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bio-charcoal/85 via-bio-charcoal/55 to-bio-charcoal/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-bio-charcoal/60 via-transparent to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-32 lg:px-8 lg:pb-28">
        <div className="max-w-3xl">
          <AnimateIn>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-bio-green-light" />
              Kinesiología + Pilates Reformer · La Reina
            </span>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Tu cuerpo en equilibrio,
              <span className="block text-bio-green-light">guiado por expertos</span>
            </h1>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Clases de Pilates Reformer supervisadas por kinesiólogos. Prevención,
              rehabilitación y fortalecimiento en un espacio sereno diseñado para tu
              bienestar integral.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.3}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={`https://wa.me/${SITE.phoneHref}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-bio-green px-7 py-4 text-base font-semibold text-white shadow-xl shadow-bio-green/30 transition hover:bg-bio-green-light hover:text-bio-charcoal"
              >
                Agendar evaluación
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/clases-y-evaluacion"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Play size={16} fill="currentColor" />
                Conocer las clases
              </Link>
            </div>
          </AnimateIn>
        </div>

        <AnimateIn delay={0.4} className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
          {[
            { value: "50 min", label: "Por sesión" },
            { value: "4–5", label: "Alumnos máx." },
            { value: "100%", label: "Supervisión kinésica" },
            { value: "La Reina", label: "Santiago, Chile" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
            >
              <p className="font-display text-2xl font-semibold text-white lg:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </AnimateIn>
      </div>
    </section>
  );
}
