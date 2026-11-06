"use client";

import { FormEvent, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  EVENTO_AGENDA_STATUS,
  eventoToFormData,
  type EventoAgenda,
  type EventoAgendaFormData,
  type EventoAgendaStatus,
} from "@/lib/agenda";

const labelClass =
  "mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted";

const inputClass =
  "w-full rounded-lg border border-brand-brown/15 bg-white px-4 py-3 font-sans text-sm text-brand-text focus:border-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown";

type EditarEventoModalProps = {
  open: boolean;
  evento: EventoAgenda | null;
  onClose: () => void;
  onSubmit: (eventoId: string, data: EventoAgendaFormData) => void;
};

export function EditarEventoModal({
  open,
  evento,
  onClose,
  onSubmit,
}: EditarEventoModalProps) {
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

  if (!open || !evento) return null;

  const values = eventoToFormData(evento);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    onSubmit(evento.id, {
      titulo: String(formData.get("titulo") ?? "").trim(),
      data: String(formData.get("data") ?? ""),
      hora: String(formData.get("hora") ?? ""),
      local: String(formData.get("local") ?? "").trim(),
      status: String(formData.get("status") ?? "Orçamento") as EventoAgendaStatus,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editar-evento-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-brand-text/40"
        onClick={onClose}
        aria-label="Fechar"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-card">
        <div className="sticky top-0 flex items-center justify-between border-b border-brand-brown/10 bg-white px-6 py-4">
          <h2
            id="editar-evento-title"
            className="font-serif text-xl text-brand-text"
          >
            Editar evento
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

        <form
          key={evento.id}
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
        >
          <p className="font-sans text-xs text-brand-text-muted">
            Orçamento vinculado:{" "}
            <span className="font-medium text-brand-brown">
              {evento.orcamentoId}
            </span>
          </p>

          <div>
            <label htmlFor="titulo" className={labelClass}>
              Título *
            </label>
            <input
              id="titulo"
              name="titulo"
              type="text"
              required
              defaultValue={values.titulo}
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="data" className={labelClass}>
                Data *
              </label>
              <input
                id="data"
                name="data"
                type="date"
                required
                defaultValue={values.data}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="hora" className={labelClass}>
                Horário
              </label>
              <input
                id="hora"
                name="hora"
                type="time"
                defaultValue={values.hora}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="local" className={labelClass}>
              Local
            </label>
            <input
              id="local"
              name="local"
              type="text"
              defaultValue={values.local}
              placeholder="Endereço ou nome do espaço"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="status" className={labelClass}>
              Status *
            </label>
            <select
              id="status"
              name="status"
              required
              defaultValue={values.status}
              className={inputClass}
            >
              {EVENTO_AGENDA_STATUS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-brand-brown/10 pt-5 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="w-full sm:w-auto"
            >
              Cancelar
            </Button>
            <Button type="submit" variant="brown" className="w-full sm:w-auto">
              Salvar alterações
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
