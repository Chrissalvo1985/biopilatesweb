"use client";

import { SITE } from "@/lib/constants";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const message = data.get("message") as string;
    const text = `Hola, soy ${name}. ${message}`;
    window.open(
      `https://wa.me/${SITE.phoneHref}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
    setSent(true);
    form.reset();
  };

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contacto"
          title="¿Listo para empezar?"
          description="Escríbenos y te ayudamos a agendar tu clase de evaluación o resolver cualquier duda."
          align="center"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <AnimateIn className="space-y-5 lg:col-span-2">
            {[
              { icon: Phone, label: "Teléfono", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
              { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
              { icon: MapPin, label: "Dirección", value: SITE.address, href: "https://maps.google.com/?q=Aguas+Claras+1593+La+Reina+Santiago" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.label === "Dirección" ? "_blank" : undefined}
                  rel={item.label === "Dirección" ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 rounded-2xl border border-bio-green/10 bg-bio-cream p-5 transition hover:border-bio-green/30 hover:shadow-md"
                >
                  <div className="rounded-xl bg-bio-green/10 p-3 text-bio-green">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-bio-grey">{item.label}</p>
                    <p className="mt-1 font-medium text-bio-charcoal">{item.value}</p>
                  </div>
                </Link>
              );
            })}
          </AnimateIn>

          <AnimateIn delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-bio-green/10 bg-white p-8 shadow-xl lg:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-bio-charcoal">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-xl border border-bio-green/15 bg-bio-cream px-4 py-3 outline-none transition focus:border-bio-green focus:ring-2 focus:ring-bio-green/20"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-bio-charcoal">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-bio-green/15 bg-bio-cream px-4 py-3 outline-none transition focus:border-bio-green focus:ring-2 focus:ring-bio-green/20"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-bio-charcoal">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-bio-green/15 bg-bio-cream px-4 py-3 outline-none transition focus:border-bio-green focus:ring-2 focus:ring-bio-green/20"
                  placeholder="Me gustaría agendar una clase de evaluación..."
                />
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-bio-green px-6 py-4 font-semibold text-white transition hover:bg-bio-green-dark sm:w-auto"
              >
                <Send size={18} />
                Enviar mensaje
              </button>
              {sent && (
                <p className="mt-4 text-sm font-medium text-bio-green-dark">
                  ¡Gracias! Te redirigimos a WhatsApp para continuar la conversación.
                </p>
              )}
            </form>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
