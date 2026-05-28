import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1920&q=80";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[85vh] flex items-center">
      <Image
        src={HERO_IMAGE}
        alt="Decoração elegante para evento"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-brand-text/50" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center md:px-10">
        <h1 className="font-serif text-4xl leading-tight text-white md:text-5xl lg:text-6xl text-balance">
          Transformamos momentos especiais em experiências inesquecíveis
        </h1>
        <div className="mt-10">
          <Button href="#orcamento" variant="gold" className="px-8 py-3 text-sm">
            Solicite Orçamento
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
