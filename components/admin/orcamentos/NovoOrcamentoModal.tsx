"use client";

import { X } from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  ORCAMENTO_EVENTOS,
  calcularStatusPorEntrada,
  formatCurrencyBRL,
  statusClass,
  type OrcamentoFormData,
  type OrcamentoStatus,
} from "@/lib/orcamentos";

export type { OrcamentoFormData as NovoOrcamentoFormData };

const inputClass =
  "w-full rounded-lg border border-brand-brown/15 bg-white px-4 py-3 font-sans text-sm text-brand-text placeholder:text-brand-text-muted/60 focus:border-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown";

const labelClass =
  "mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted";

type OrcamentoFormModalProps = {
  open: boolean;
  mode: "create" | "edit";
  formId?: string;
  initialValues?: OrcamentoFormData;
  onClose: () => void;
  onSubmit: (data: OrcamentoFormData) => void;
};

const emptyForm: OrcamentoFormData = {
  cliente: "",
  email: "",
  telefone: "",
  evento: ORCAMENTO_EVENTOS[0],
  valor: "",
  valorEntrada: "",
  data: "",
  horario: "",
  local: "",
  descritivo: "",
  observacoes: "",
};

export function NovoOrcamentoModal({
  open,
  mode,
  formId = "new",
  initialValues,
  onClose,
  onSubmit,
}: OrcamentoFormModalProps) {
  const baseValues =
    mode === "edit" && initialValues ? initialValues : emptyForm;

  const [valor, setValor] = useState(baseValues.valor);
  const [valorEntrada, setValorEntrada] = useState(baseValues.valorEntrada);

  useEffect(() => {
    if (open) {
      setValor(baseValues.valor);
      setValorEntrada(baseValues.valorEntrada);
    }
  }, [open, formId, baseValues.valor, baseValues.valorEntrada]);

  const valorNum = parseFloat(valor) || 0;
  const entradaNum = parseFloat(valorEntrada) || 0;
  const saldo = Math.max(0, valorNum - entradaNum);

  const statusCalculado = useMemo(
    () => calcularStatusPorEntrada(valorNum, entradaNum),
    [valorNum, entradaNum]
  );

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    onSubmit({
      cliente: String(formData.get("cliente") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      telefone: String(formData.get("telefone") ?? "").trim(),
      evento: String(formData.get("evento") ?? ""),
      valor: String(formData.get("valor") ?? ""),
      valorEntrada: String(formData.get("valorEntrada") ?? "0"),
      data: String(formData.get("data") ?? ""),
      horario: String(formData.get("horario") ?? ""),
      local: String(formData.get("local") ?? "").trim(),
      descritivo: String(formData.get("descritivo") ?? "").trim(),
      observacoes: String(formData.get("observacoes") ?? "").trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="orcamento-form-title"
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
            id="orcamento-form-title"
            className="font-serif text-xl text-brand-text"
          >
            {mode === "edit" ? "Editar orçamento" : "Novo orçamento"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-brand-text-muted transition-colors hover:bg-brand-footer hover:text-brand-brown"
            aria-label="Fechar formulário"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div>
            <label htmlFor="cliente" className={labelClass}>
              Cliente *
            </label>
            <input
              id="cliente"
              name="cliente"
              type="text"
              required
              defaultValue={baseValues.cliente}
              placeholder="Nome completo"
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className={labelClass}>
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                defaultValue={baseValues.email}
                placeholder="cliente@email.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="telefone" className={labelClass}>
                Telefone
              </label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                defaultValue={baseValues.telefone}
                placeholder="(62) 99999-9999"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="evento" className={labelClass}>
                Tipo de evento *
              </label>
              <select
                id="evento"
                name="evento"
                required
                defaultValue={baseValues.evento}
                className={inputClass}
              >
                {ORCAMENTO_EVENTOS.map((tipo) => (
                  <option key={tipo} value={tipo}>
                    {tipo}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="data" className={labelClass}>
                Data do evento *
              </label>
              <input
                id="data"
                name="data"
                type="date"
                required
                defaultValue={baseValues.data}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="horario" className={labelClass}>
                Horário
              </label>
              <input
                id="horario"
                name="horario"
                type="time"
                defaultValue={baseValues.horario}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="local" className={labelClass}>
                Local
              </label>
              <input
                id="local"
                name="local"
                type="text"
                defaultValue={baseValues.local}
                placeholder="Endereço ou nome do espaço"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="valor" className={labelClass}>
                Valor total (R$) *
              </label>
              <input
                id="valor"
                name="valor"
                type="number"
                required
                min="0"
                step="0.01"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                placeholder="8500.00"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="valorEntrada" className={labelClass}>
                Valor da entrada (R$)
              </label>
              <input
                id="valorEntrada"
                name="valorEntrada"
                type="number"
                min="0"
                step="0.01"
                max={valorNum > 0 ? valorNum : undefined}
                value={valorEntrada}
                onChange={(e) => setValorEntrada(e.target.value)}
                placeholder="0.00"
                className={inputClass}
              />
            </div>
          </div>

          <div className="rounded-lg border border-brand-brown/10 bg-brand-footer/40 p-4">
            <p className="mb-3 font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted">
              Resumo do pagamento
            </p>
            <div className="grid gap-2 font-sans text-sm sm:grid-cols-3">
              <div>
                <span className="text-brand-text-muted">Entrada</span>
                <p className="font-medium text-brand-text">
                  {formatCurrencyBRL(entradaNum)}
                </p>
              </div>
              <div>
                <span className="text-brand-text-muted">Saldo restante</span>
                <p className="font-medium text-brand-text">
                  {formatCurrencyBRL(saldo)}
                </p>
              </div>
              <div>
                <span className="text-brand-text-muted">Status</span>
                <p className="mt-0.5">
                  <StatusBadge status={statusCalculado} />
                </p>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="descritivo" className={labelClass}>
              Descritivo dos serviços *
            </label>
            <textarea
              id="descritivo"
              name="descritivo"
              rows={5}
              required
              defaultValue={baseValues.descritivo}
              placeholder="Descreva o que será realizado: itens de decoração, montagem, tema, quantidades..."
              className={`${inputClass} resize-none`}
            />
            <p className="mt-1.5 font-sans text-xs text-brand-text-muted">
              Este texto aparecerá no PDF e na imagem do orçamento enviado ao
              cliente.
            </p>
          </div>

          <div>
            <label htmlFor="observacoes" className={labelClass}>
              Observações internas
            </label>
            <textarea
              id="observacoes"
              name="observacoes"
              rows={2}
              defaultValue={baseValues.observacoes}
              placeholder="Anotações internas (não aparecem no download)"
              className={`${inputClass} resize-none`}
            />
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
              {mode === "edit" ? "Salvar alterações" : "Salvar orçamento"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: OrcamentoStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(status)}`}
    >
      {status}
    </span>
  );
}
