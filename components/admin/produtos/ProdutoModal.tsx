"use client";

import { FormEvent, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  ESTOQUE_BAIXO_LIMITE,
  PRODUTO_CATEGORIAS,
  type ProdutoFormData,
} from "@/lib/produtos";

const labelClass =
  "mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted";

const inputClass =
  "w-full rounded-lg border border-brand-brown/15 bg-white px-4 py-3 font-sans text-sm text-brand-text focus:border-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown";

type ProdutoModalProps = {
  open: boolean;
  mode: "create" | "edit";
  initialValues?: ProdutoFormData;
  onClose: () => void;
  onSubmit: (data: ProdutoFormData) => void;
};

const emptyForm: ProdutoFormData = {
  nome: "",
  categoria: PRODUTO_CATEGORIAS[0],
  estoque: "0",
  preco: "",
};

export function ProdutoModal({
  open,
  mode,
  initialValues,
  onClose,
  onSubmit,
}: ProdutoModalProps) {
  const values = mode === "edit" && initialValues ? initialValues : emptyForm;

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
      nome: String(formData.get("nome") ?? "").trim(),
      categoria: String(formData.get("categoria") ?? ""),
      estoque: String(formData.get("estoque") ?? "0"),
      preco: String(formData.get("preco") ?? ""),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="produto-modal-title"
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
            id="produto-modal-title"
            className="font-serif text-xl text-brand-text"
          >
            {mode === "edit" ? "Editar produto" : "Novo produto"}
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
          key={mode === "edit" ? `edit-${values.nome}` : "create"}
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
        >
          <div>
            <label htmlFor="nome" className={labelClass}>
              Nome do produto *
            </label>
            <input
              id="nome"
              name="nome"
              type="text"
              required
              defaultValue={values.nome}
              placeholder="Ex.: Kit Mesa do Bolo Premium"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="categoria" className={labelClass}>
              Categoria *
            </label>
            <select
              id="categoria"
              name="categoria"
              required
              defaultValue={values.categoria}
              className={inputClass}
            >
              {PRODUTO_CATEGORIAS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="preco" className={labelClass}>
                Preço (R$) *
              </label>
              <input
                id="preco"
                name="preco"
                type="number"
                required
                min="0"
                step="0.01"
                defaultValue={values.preco}
                placeholder="450.00"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="estoque" className={labelClass}>
                Quantidade em estoque *
              </label>
              <input
                id="estoque"
                name="estoque"
                type="number"
                required
                min="0"
                step="1"
                defaultValue={values.estoque}
                className={inputClass}
              />
              <p className="mt-1.5 font-sans text-xs text-brand-text-muted">
                Estoque baixo quando ≤ {ESTOQUE_BAIXO_LIMITE} unidades
              </p>
            </div>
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
              {mode === "edit" ? "Salvar alterações" : "Adicionar produto"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
