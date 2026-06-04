"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Orcamento } from "@/lib/orcamentos";
import {
  EVENTO_AGENDA_STATUS,
  statusEventoPadrao,
  type EventoAgendaStatus,
} from "@/lib/agenda";

const labelClass =
  "mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted";

const inputClass =
  "w-full rounded-lg border border-brand-brown/15 bg-white px-4 py-3 font-sans text-sm text-brand-text focus:border-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown";

type NovoEventoModalProps = {
  open: boolean;
  orcamentosDisponiveis: Orcamento[];
  onClose: () => void;
  onSubmit: (orcamentoId: string, status: EventoAgendaStatus) => void;
};

export function NovoEventoModal({
  open,
  orcamentosDisponiveis,
  onClose,
  onSubmit,
}: NovoEventoModalProps) {
  const [orcamentoId, setOrcamentoId] = useState("");
  const [status, setStatus] = useState<EventoAgendaStatus>("Orçamento");

  const selecionado = useMemo(
    () => orcamentosDisponiveis.find((o) => o.id === orcamentoId),
    [orcamentosDisponiveis, orcamentoId]
  );

  useEffect(() => {
    if (!open) return;
    const primeiro = orcamentosDisponiveis[0];
    if (primeiro) {
      setOrcamentoId(primeiro.id);
      setStatus(statusEventoPadrao(primeiro.status));
    } else {
      setOrcamentoId("");
    }
  }, [open, orcamentosDisponiveis]);

  useEffect(() => {
    if (selecionado) {
      setStatus(statusEventoPadrao(selecionado.status));
    }
  }, [selecionado?.id, selecionado?.status]);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!orcamentoId) return;
    onSubmit(orcamentoId, status);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="novo-evento-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-brand-text/40"
        onClick={onClose}
        aria-label="Fechar"
      />

      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white shadow-card">
        <div className="flex items-center justify-between border-b border-brand-brown/10 px-6 py-4">
          <h2
            id="novo-evento-title"
            className="font-serif text-xl text-brand-text"
          >
            Novo evento
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-brand-text-muted hover:text-brand-brown"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {orcamentosDisponiveis.length === 0 ? (
            <p className="font-sans text-sm text-brand-text-muted">
              Não há orçamentos disponíveis. Todos já foram agendados ou a lista
              está vazia. Crie um orçamento em{" "}
              <strong className="text-brand-brown">Orçamentos</strong> primeiro.
            </p>
          ) : (
            <>
              <div>
                <label htmlFor="orcamento" className={labelClass}>
                  Orçamento disponível *
                </label>
                <select
                  id="orcamento"
                  required
                  value={orcamentoId}
                  onChange={(e) => setOrcamentoId(e.target.value)}
                  className={inputClass}
                >
                  {orcamentosDisponiveis.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.id} — {o.cliente} ({o.evento}) — {o.data}
                    </option>
                  ))}
                </select>
              </div>

              {selecionado && (
                <div className="rounded-lg border border-brand-brown/10 bg-brand-footer/40 p-4 font-sans text-sm">
                  <p className="font-medium text-brand-text">
                    {selecionado.cliente}
                  </p>
                  <p className="mt-1 text-brand-text-muted">
                    {selecionado.evento} · {selecionado.data}
                    {selecionado.horario ? ` às ${selecionado.horario}` : ""}
                  </p>
                  {selecionado.local && (
                    <p className="mt-1 text-brand-text-muted">
                      {selecionado.local}
                    </p>
                  )}
                  <p className="mt-2 text-brand-text">
                    Valor: {selecionado.valor} · Status do orçamento:{" "}
                    {selecionado.status}
                  </p>
                </div>
              )}

              <div>
                <label htmlFor="statusEvento" className={labelClass}>
                  Status do evento na agenda
                </label>
                <select
                  id="statusEvento"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as EventoAgendaStatus)
                  }
                  className={inputClass}
                >
                  {EVENTO_AGENDA_STATUS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-brand-brown/10 pt-5 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="w-full sm:w-auto"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="brown"
              disabled={orcamentosDisponiveis.length === 0}
              className="w-full sm:w-auto"
            >
              Adicionar à agenda
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
