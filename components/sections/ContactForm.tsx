"use client";

import { Paperclip } from "lucide-react";
import { EVENT_TYPES } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const inputClass =
  "w-full rounded-lg border border-brand-brown/15 bg-white px-4 py-3 font-sans text-sm text-brand-text placeholder:text-brand-text-muted/60 focus:border-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown";

export function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section id="orcamento" className="bg-brand-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <SectionHeading
          title="Inicie seu Sonho"
          description="Preencha o formulário e nossa equipe entrará em contato para criar a decoração perfeita para o seu evento."
        />

        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-card md:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted">
                Nome
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Seu nome completo"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="seu@email.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="date" className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted">
                Data do Evento
              </label>
              <input id="date" name="date" type="date" className={inputClass} />
            </div>
            <div>
              <label htmlFor="eventType" className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted">
                Tipo de Evento
              </label>
              <select id="eventType" name="eventType" className={inputClass} defaultValue="">
                <option value="" disabled>
                  Selecione
                </option>
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted">
              Referências / Mensagem
            </label>
            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Conte-nos sobre sua visão para o evento..."
                className={`${inputClass} resize-none pr-12`}
              />
              <button
                type="button"
                className="absolute bottom-3 right-3 text-brand-text-muted transition-colors hover:text-brand-brown"
                aria-label="Anexar arquivo"
              >
                <Paperclip className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button type="submit" variant="brown" className="w-full px-10 py-3 sm:w-auto">
              Enviar Solicitação
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
