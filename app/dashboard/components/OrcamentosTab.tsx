"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Filter, Plus, Search } from "lucide-react";
import { api } from "@/lib/api";
import { formatCurrency, formatDate, formatQuoteId } from "@/lib/format";
import type { Kit, Product, Quote, QuoteItemInput } from "@/lib/types";
import Modal, { fieldClass } from "./Modal";

type Props = {
  quotes: Quote[];
  products: Product[];
  kits: Kit[];
  onChanged: () => Promise<void>;
};

type DraftItem = {
  kind: "product" | "kit";
  refId: string;
  quantity: string;
};

const emptyItem = (): DraftItem => ({ kind: "product", refId: "", quantity: "1" });

export default function OrcamentosTab({ quotes, products, kits, onChanged }: Props) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Quote | null>(null);
  const [clientName, setClientName] = useState("");
  const [status, setStatus] = useState("Pendente");
  const [items, setItems] = useState<DraftItem[]>([emptyItem()]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const filtered = useMemo(() => {
    return quotes.filter((quote) => {
      const matchesQuery = `${quote.clientName} ${formatQuoteId(quote.id)}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = statusFilter === "Todos" || quote.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [quotes, query, statusFilter]);

  const openCreate = () => {
    setEditing(null);
    setClientName("");
    setStatus("Pendente");
    setItems([emptyItem()]);
    setError(null);
    setOpen(true);
  };

  const openEdit = (quote: Quote) => {
    setEditing(quote);
    setClientName(quote.clientName);
    setStatus(quote.status);
    setItems(
      quote.items.map((item) => ({
        kind: item.kitId ? "kit" : "product",
        refId: String(item.kitId ?? item.productId ?? ""),
        quantity: String(item.quantity),
      })),
    );
    setError(null);
    setOpen(true);
  };

  const buildItems = (): QuoteItemInput[] => {
    return items
      .filter((item) => item.refId)
      .map((item) => ({
        quantity: Number(item.quantity) || 1,
        ...(item.kind === "kit" ? { kitId: Number(item.refId) } : { productId: Number(item.refId) }),
      }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payloadItems = buildItems();
    if (!clientName.trim() || payloadItems.length === 0) {
      setError("Informe o cliente e pelo menos um item");
      return;
    }

    setBusy(true);
    setError(null);
    try {
      const payload = { clientName: clientName.trim(), status, items: payloadItems };
      if (editing) {
        await api.patch(`/quotes/${editing.id}`, payload);
      } else {
        await api.post("/quotes", payload);
      }
      setOpen(false);
      await onChanged();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Erro ao salvar");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (quote: Quote) => {
    if (!confirm(`Excluir o orçamento ${formatQuoteId(quote.id)}?`)) {
      return;
    }
    await api.delete(`/quotes/${quote.id}`);
    await onChanged();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-ink-900">Orçamentos</h2>
          <p className="text-ink-500">Crie, edite e acompanhe os orçamentos</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center rounded-md bg-ink-900 px-4 py-2 text-sm font-medium text-cream-200 transition-colors hover:bg-ink-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Novo Orçamento
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar orçamentos..."
            className="w-full rounded-md border border-ink-900/15 bg-cream-200 py-2 pl-10 pr-4 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200"
          />
        </div>
        <div className="relative">
          <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="appearance-none rounded-md border border-ink-900/15 bg-cream-200 py-2 pl-10 pr-8 text-ink-700"
          >
            <option>Todos</option>
            <option>Pendente</option>
            <option>Em Análise</option>
            <option>Aprovado</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-ink-900/10 bg-cream-200 shadow-sm">
        <div className="border-b border-ink-900/10 p-6">
          <h3 className="text-lg font-semibold text-ink-900">Lista de Orçamentos</h3>
        </div>
        <div className="space-y-4 p-6">
          {filtered.length === 0 && (
            <p className="text-sm text-ink-500">Nenhum orçamento encontrado.</p>
          )}
          {filtered.map((orcamento) => (
            <div
              key={orcamento.id}
              className="flex items-center justify-between rounded-lg border border-ink-900/10 p-4 hover:bg-cream-100"
            >
              <div>
                <p className="font-medium text-ink-900">{formatQuoteId(orcamento.id)}</p>
                <p className="text-sm text-ink-500">{orcamento.clientName}</p>
                <p className="mt-1 text-xs text-ink-400">
                  {orcamento.items.map((item) => `${item.quantity}x ${item.description}`).join(" · ")}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="font-medium text-ink-900">{formatCurrency(orcamento.total)}</p>
                  <p className="text-sm text-ink-500">{formatDate(orcamento.created_at)}</p>
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    orcamento.status === "Aprovado"
                      ? "bg-gold-100 text-gold-800"
                      : orcamento.status === "Pendente"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {orcamento.status}
                </span>
                <button
                  onClick={() => openEdit(orcamento)}
                  className="rounded-md border border-ink-900/15 px-3 py-1 text-sm text-ink-700 hover:bg-cream-100"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(orcamento)}
                  className="rounded-md border border-rose-200 px-3 py-1 text-sm text-rose-700 hover:bg-rose-50"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        open={open}
        title={editing ? "Editar orçamento" : "Novo orçamento"}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        error={error}
        busy={busy}
      >
        <label className="block text-sm font-medium text-ink-700">
          Cliente
          <input
            className={`${fieldClass} mt-1`}
            value={clientName}
            onChange={(event) => setClientName(event.target.value)}
            required
          />
        </label>
        <label className="block text-sm font-medium text-ink-700">
          Status
          <select
            className={`${fieldClass} mt-1`}
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option>Pendente</option>
            <option>Em Análise</option>
            <option>Aprovado</option>
          </select>
        </label>
        <div className="space-y-3">
          <p className="text-sm font-medium text-ink-700">Itens</p>
          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-12 gap-2">
              <select
                className={`${fieldClass} col-span-3`}
                value={item.kind}
                onChange={(event) => {
                  const next = [...items];
                  next[index] = { ...item, kind: event.target.value as DraftItem["kind"], refId: "" };
                  setItems(next);
                }}
              >
                <option value="product">Produto</option>
                <option value="kit">Kit</option>
              </select>
              <select
                className={`${fieldClass} col-span-6`}
                value={item.refId}
                onChange={(event) => {
                  const next = [...items];
                  next[index] = { ...item, refId: event.target.value };
                  setItems(next);
                }}
              >
                <option value="">Selecione</option>
                {(item.kind === "kit" ? kits : products).map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                className={`${fieldClass} col-span-2`}
                value={item.quantity}
                onChange={(event) => {
                  const next = [...items];
                  next[index] = { ...item, quantity: event.target.value };
                  setItems(next);
                }}
              />
              <button
                type="button"
                className="col-span-1 text-sm text-rose-600"
                onClick={() => setItems(items.filter((_, itemIndex) => itemIndex !== index))}
              >
                ×
              </button>
            </div>
          ))}
          <button
            type="button"
            className="text-sm font-medium text-gold-700"
            onClick={() => setItems([...items, emptyItem()])}
          >
            + Adicionar item
          </button>
        </div>
      </Modal>
    </div>
  );
}
