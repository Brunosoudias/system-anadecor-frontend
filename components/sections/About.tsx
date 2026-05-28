import { ABOUT_TEXT } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="sobre" className="bg-brand-footer/50 py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <SectionHeading
          eyebrow="Quem Somos"
          title="Paixão por criar memórias"
          description={ABOUT_TEXT}
        />
      </div>
    </section>
  );
}
