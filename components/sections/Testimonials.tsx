import Image from "next/image";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-brand-footer/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <SectionHeading
          eyebrow="Depoimentos"
          title="O que nossos clientes dizem"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map(({ name, role, quote, avatar }) => (
            <article
              key={name}
              className="rounded-2xl bg-white p-8 shadow-card"
            >
              <div className="mb-4 flex gap-1 text-brand-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <blockquote className="font-serif text-lg leading-relaxed text-brand-text">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image
                    src={avatar}
                    alt={name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-brand-text">
                    {name}
                  </p>
                  <p className="font-sans text-xs text-brand-text-muted">{role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
