import Image from "next/image";

export function PageHero({
  title,
  description,
  image,
}: {
  title: string;
  description?: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[min(50svh,420px)] lg:min-h-[380px]">
        <Image
          src={image}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bio-charcoal/90 via-bio-charcoal/70 to-bio-charcoal/40" />
        <div className="relative mx-auto flex min-h-[min(50svh,420px)] max-w-7xl flex-col justify-center px-5 pb-12 pt-[calc(var(--header-height)+2.5rem)] lg:min-h-[380px] lg:px-8 lg:pb-16 lg:pt-[calc(var(--header-height)+3rem)]">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-bio-green-light">
            BioPilates
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-xl text-lg text-white/75">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
