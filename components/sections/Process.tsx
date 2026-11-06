import { PROCESS_STEPS } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  return (
    <section id="processo" className="bg-brand-footer/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <SectionHeading
          title="Como criamos sua experiência"
          description="Um processo transparente e colaborativo, do primeiro contato à celebração."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, index) => (
            <div key={step.title} className="flex flex-col items-center text-center">
              <div
                className={[
                  "mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 font-serif text-lg",
                  step.filled
                    ? "border-brand-brown bg-brand-brown text-white"
                    : "border-brand-brown bg-transparent text-brand-brown",
                ].join(" ")}
              >
                {index + 1}
              </div>
              <h3 className="font-serif text-lg text-brand-text">{step.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-brand-text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
