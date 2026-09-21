"use client";

import type { FormEvent, ReactNode } from "react";

type ModalProps = {
  title: string;
  open: boolean;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
  submitLabel?: string;
  error?: string | null;
  busy?: boolean;
};

export default function Modal({
  title,
  open,
  onClose,
  onSubmit,
  children,
  submitLabel = "Salvar",
  error,
  busy,
}: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 px-4">
      <div className="w-full max-w-lg rounded-2xl border border-ink-900/10 bg-cream-200 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-serif text-2xl font-semibold text-ink-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-ink-500 hover:text-ink-900"
          >
            Fechar
          </button>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          {children}
          {error && (
            <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
          )}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-ink-900/15 px-4 py-2 text-sm text-ink-700 hover:bg-cream-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={busy}
              className="rounded-md bg-ink-900 px-4 py-2 text-sm font-medium text-cream-200 hover:bg-ink-700 disabled:opacity-50"
            >
              {busy ? "Salvando..." : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export const fieldClass =
  "w-full rounded-md border border-ink-900/15 bg-cream-100 px-3 py-2 text-sm text-ink-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200";
