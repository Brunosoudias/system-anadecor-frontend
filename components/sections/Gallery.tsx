import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gallery() {
  return (
    <section id="projetos" className="bg-brand-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <SectionHeading
          align="left"
          eyebrow="Portfólio"
          title="Nossa Galeria de Sonhos"
          description="Cada projeto é uma obra de arte. Conheça alguns dos ambientes que criamos para tornar celebrações ainda mais especiais."
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:grid-rows-2">
          {GALLERY_IMAGES.small.map((src, index) => (
            <div
              key={src}
              className="relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={src}
                alt={`Projeto AnaDecor ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          ))}
          <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-2xl lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-full">
            <Image
              src={GALLERY_IMAGES.large}
              alt="Destaque da galeria AnaDecor"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
