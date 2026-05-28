import { AdminPageHeader, AdminShell } from "@/components/admin";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";

const EVENTOS = [
  {
    titulo: "Casamento Silva",
    data: "28 Mai 2026",
    hora: "18:00",
    local: "Chácara Bela Vista",
    status: "Confirmado",
  },
  {
    titulo: "Festa Infantil — Pedro",
    data: "02 Jun 2026",
    hora: "15:00",
    local: "Salão Festa & Cia",
    status: "Montagem",
  },
  {
    titulo: "Aniversário 15 anos",
    data: "10 Jun 2026",
    hora: "20:00",
    local: "Espaço Garden",
    status: "Orçamento",
  },
];

export default function AgendaPage() {
  return (
    <AdminShell title="Agenda" description="Eventos e compromissos">
      <AdminPageHeader
        title="Calendário de eventos"
        description="Visualize montagens, festas e reuniões"
        action={
          <Button variant="brown" className="gap-2">
            <Plus className="h-4 w-4" />
            Novo evento
          </Button>
        }
      />

      <div className="space-y-4">
        {EVENTOS.map((evento) => (
          <article
            key={evento.titulo}
            className="flex flex-col gap-4 rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="font-serif text-lg text-brand-text">
                {evento.titulo}
              </h3>
              <p className="mt-1 font-sans text-sm text-brand-text-muted">
                {evento.local}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="text-right font-sans text-sm">
                <p className="font-medium text-brand-text">{evento.data}</p>
                <p className="text-brand-text-muted">{evento.hora}</p>
              </div>
              <span className="inline-flex rounded-full bg-brand-brown/10 px-3 py-1 font-sans text-xs font-medium text-brand-brown">
                {evento.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
