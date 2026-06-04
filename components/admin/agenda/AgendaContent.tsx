"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";
import {
  applyFormToEvento,
  eventoFromOrcamento,
  eventoStatusClass,
  getOrcamentosDisponiveis,
  loadEventosAgenda,
  saveEventosAgenda,
  type EventoAgenda,
  type EventoAgendaFormData,
  type EventoAgendaStatus,
} from "@/lib/agenda";
import { loadOrcamentos } from "@/lib/orcamentos-storage";
import { Pencil, Plus } from "lucide-react";
import { EditarEventoModal } from "./EditarEventoModal";
import { NovoEventoModal } from "./NovoEventoModal";

export function AgendaContent() {
  const [eventos, setEventos] = useState<EventoAgenda[]>([]);
  const [orcamentos, setOrcamentos] = useState(() => loadOrcamentos());
  const [modalNovoOpen, setModalNovoOpen] = useState(false);
  const [modalEditOpen, setModalEditOpen] = useState(false);
  const [editingEvento, setEditingEvento] = useState<EventoAgenda | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const refreshData = useCallback(() => {
    setOrcamentos(loadOrcamentos());
    setEventos(loadEventosAgenda());
  }, []);

  useEffect(() => {
    refreshData();
    setHydrated(true);
  }, [refreshData]);

  useEffect(() => {
    const onStorage = () => refreshData();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refreshData]);

  const orcamentosDisponiveis = useMemo(
    () => getOrcamentosDisponiveis(orcamentos, eventos),
    [orcamentos, eventos]
  );

  const eventosOrdenados = useMemo(
    () =>
      [...eventos].sort((a, b) => a.dataISO.localeCompare(b.dataISO)),
    [eventos]
  );

  const handleNovoEvento = (
    orcamentoId: string,
    status: EventoAgendaStatus
  ) => {
    const orcamento = orcamentos.find((o) => o.id === orcamentoId);
    if (!orcamento) return;

    const novo = eventoFromOrcamento(orcamento, status);
    const atualizados = [...eventos, novo];
    setEventos(atualizados);
    saveEventosAgenda(atualizados);
    setModalNovoOpen(false);
  };

  const handleEditarEvento = (
    eventoId: string,
    data: EventoAgendaFormData
  ) => {
    const atualizados = eventos.map((e) =>
      e.id === eventoId ? applyFormToEvento(e, data) : e
    );
    setEventos(atualizados);
    saveEventosAgenda(atualizados);
    setModalEditOpen(false);
    setEditingEvento(null);
  };

  const openNovoModal = () => {
    refreshData();
    setModalNovoOpen(true);
  };

  const openEditModal = (evento: EventoAgenda) => {
    setEditingEvento(evento);
    setModalEditOpen(true);
  };

  const closeEditModal = () => {
    setModalEditOpen(false);
    setEditingEvento(null);
  };

  return (
    <AdminShell title="Agenda" description="Eventos e compromissos">
      <AdminPageHeader
        title="Calendário de eventos"
        description="Visualize montagens, festas e reuniões"
        action={
          <Button variant="brown" className="gap-2" onClick={openNovoModal}>
            <Plus className="h-4 w-4" />
            Novo evento
          </Button>
        }
      />

      {!hydrated ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-brown border-t-transparent" />
        </div>
      ) : eventosOrdenados.length === 0 ? (
        <div className="rounded-xl border border-brand-brown/10 bg-white p-12 text-center shadow-sm">
          <p className="font-sans text-sm text-brand-text-muted">
            Nenhum evento na agenda. Clique em{" "}
            <strong className="text-brand-text">Novo evento</strong> e selecione
            um orçamento disponível.
          </p>
          {orcamentosDisponiveis.length > 0 && (
            <p className="mt-2 font-sans text-xs text-brand-brown">
              {orcamentosDisponiveis.length} orçamento(s) disponível(is) para
              agendar.
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {eventosOrdenados.map((evento) => (
            <article
              key={evento.id}
              className="flex flex-col gap-4 rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-serif text-lg text-brand-text">
                  {evento.titulo}
                </h3>
                <p className="mt-1 font-sans text-sm text-brand-text-muted">
                  {evento.local}
                </p>
                <p className="mt-1 font-sans text-xs text-brand-text-muted">
                  Orçamento {evento.orcamentoId}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <div className="text-right font-sans text-sm">
                  <p className="font-medium text-brand-text">{evento.data}</p>
                  <p className="text-brand-text-muted">{evento.hora}</p>
                </div>
                <span
                  className={`inline-flex rounded-full px-3 py-1 font-sans text-xs font-medium ${eventoStatusClass(evento.status)}`}
                >
                  {evento.status}
                </span>
                <button
                  type="button"
                  onClick={() => openEditModal(evento)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-brown/20 px-3 py-1.5 font-sans text-xs font-medium text-brand-brown transition-colors hover:bg-brand-brown hover:text-white"
                  aria-label={`Editar evento ${evento.titulo}`}
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden />
                  Editar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <NovoEventoModal
        open={modalNovoOpen}
        orcamentosDisponiveis={orcamentosDisponiveis}
        onClose={() => setModalNovoOpen(false)}
        onSubmit={handleNovoEvento}
      />

      <EditarEventoModal
        open={modalEditOpen}
        evento={editingEvento}
        onClose={closeEditModal}
        onSubmit={handleEditarEvento}
      />
    </AdminShell>
  );
}
