import Image from "next/image";
import { SERVICES } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="servicos" className="bg-brand-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <SectionHeading
          eyebrow="Nossos Serviços"
          title="Curadoria Exclusiva"
          description="Cada evento é único. Oferecemos decoração personalizada com atenção aos mínimos detalhes para criar ambientes que emocionam."
        />

        <div className="grid gap-10 md:grid-cols-3">
          {SERVICES.map(({ title, description, image, icon: Icon }) => (
            <article key={title} className="group">
              <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="mb-3 text-brand-brown">
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
              </div>
              <h3 className="font-serif text-xl text-brand-text">{title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-brand-text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
