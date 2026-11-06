"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/format";
import type { Kit, Product } from "@/lib/types";
import Modal, { fieldClass } from "./Modal";

type Props = {
  kits: Kit[];
  products: Product[];
  onChanged: () => Promise<void>;
};

type DraftItem = { productId: string; quantity: string };

const emptyItem = (): DraftItem => ({ productId: "", quantity: "1" });

export default function KitsTab({ kits, products, onChanged }: Props) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Kit | null>(null);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("Ativo");
  const [items, setItems] = useState<DraftItem[]>([emptyItem()]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setStatus("Ativo");
    setItems([emptyItem()]);
    setError(null);
    setOpen(true);
  };

  const openEdit = (kit: Kit) => {
    setEditing(kit);
    setName(kit.name);
    setStatus(kit.status);
    setItems(
      kit.items.map((item) => ({
        productId: String(item.productId),
        quantity: String(item.quantity),
      })),
    );
    setError(null);
    setOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payloadItems = items
      .filter((item) => item.productId)
      .map((item) => ({
        productId: Number(item.productId),
        quantity: Number(item.quantity) || 1,
      }));

    if (!name.trim() || payloadItems.length === 0) {
      setError("Informe o nome e pelo menos um produto");
      return;
    }

    setBusy(true);
    setError(null);
    try {
      const payload = { name: name.trim(), status, items: payloadItems };
      if (editing) {
        await api.patch(`/kits/${editing.id}`, payload);
      } else {
        await api.post("/kits", payload);
      }
      setOpen(false);
      await onChanged();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Erro ao salvar");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (kit: Kit) => {
    if (!confirm(`Excluir o ${kit.name}?`)) {
      return;
    }
    await api.delete(`/kits/${kit.id}`);
    await onChanged();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-ink-900">Kits</h2>
          <p className="text-ink-500">Monte e edite kits a partir do inventário</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center rounded-md bg-ink-900 px-4 py-2 text-sm font-medium text-cream-200 transition-colors hover:bg-ink-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Novo Kit
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {kits.length === 0 && (
          <p className="text-sm text-ink-500">Nenhum kit cadastrado.</p>
        )}
        {kits.map((kit) => (
          <div
            key={kit.id}
            className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-ink-900">{kit.name}</h3>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  kit.status === "Ativo"
                    ? "bg-gold-100 text-gold-800"
                    : "bg-ink-100 text-ink-600"
                }`}
              >
                {kit.status}
              </span>
            </div>
            <p className="mb-2 text-sm text-ink-500">{kit.items.length} produtos inclusos</p>
            <ul className="mb-4 space-y-1 text-sm text-ink-500">
              {kit.items.map((item) => (
                <li key={item.id}>
                  {item.quantity}x {item.product.name}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-gold-600">{formatCurrency(kit.price)}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => openEdit(kit)}
                  className="rounded-md border border-ink-900/15 px-3 py-1 text-sm text-ink-700 hover:bg-cream-100"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(kit)}
                  className="rounded-md border border-rose-200 px-3 py-1 text-sm text-rose-700 hover:bg-rose-50"
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        title={editing ? "Editar kit" : "Novo kit"}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        error={error}
        busy={busy}
      >
        <label className="block text-sm font-medium text-ink-700">
          Nome
          <input
            className={`${fieldClass} mt-1`}
            value={name}
            onChange={(event) => setName(event.target.value)}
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
            <option>Ativo</option>
            <option>Inativo</option>
          </select>
        </label>
        <div className="space-y-3">
          <p className="text-sm font-medium text-ink-700">Produtos</p>
          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-12 gap-2">
              <select
                className={`${fieldClass} col-span-8`}
                value={item.productId}
                onChange={(event) => {
                  const next = [...items];
                  next[index] = { ...item, productId: event.target.value };
                  setItems(next);
                }}
              >
                <option value="">Selecione um produto</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                className={`${fieldClass} col-span-3`}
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
            + Adicionar produto
          </button>
        </div>
      </Modal>
    </div>
  );
}
