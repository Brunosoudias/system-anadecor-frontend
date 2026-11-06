"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/format";
import type { Product } from "@/lib/types";
import Modal, { fieldClass } from "./Modal";

type Props = {
  products: Product[];
  onChanged: () => Promise<void>;
};

export default function InventariosTab({ products, onChanged }: Props) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("0");
  const [price, setPrice] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const lowStock = products.filter((product) => product.stock < 10).length;
  const totalValue = products.reduce((sum, product) => sum + product.price * product.stock, 0);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setCategory("");
    setStock("0");
    setPrice("");
    setError(null);
    setOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setName(product.name);
    setCategory(product.category);
    setStock(String(product.stock));
    setPrice(String(product.price));
    setError(null);
    setOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const payload = {
        name: name.trim(),
        category: category.trim(),
        stock: Number(stock) || 0,
        price: Number(price) || 0,
      };
      if (editing) {
        await api.patch(`/products/${editing.id}`, payload);
      } else {
        await api.post("/products", payload);
      }
      setOpen(false);
      await onChanged();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Erro ao salvar");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (product: Product) => {
    if (!confirm(`Excluir ${product.name}?`)) {
      return;
    }
    try {
      await api.delete(`/products/${product.id}`);
      await onChanged();
    } catch (deleteError) {
      alert(deleteError instanceof Error ? deleteError.message : "Erro ao excluir");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-ink-900">Inventários</h2>
          <p className="text-ink-500">Controle de estoque e produtos</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center rounded-md bg-ink-900 px-4 py-2 text-sm font-medium text-cream-200 transition-colors hover:bg-ink-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Adicionar Produto
        </button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
          <h3 className="mb-2 text-sm font-medium text-ink-500">Total de Produtos</h3>
          <div className="text-2xl font-bold text-ink-900">{products.length}</div>
        </div>
        <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
          <h3 className="mb-2 text-sm font-medium text-ink-500">Estoque Baixo</h3>
          <div className="text-2xl font-bold text-rose-600">{lowStock}</div>
          <p className="mt-1 text-xs text-ink-500">Abaixo de 10 unidades</p>
        </div>
        <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
          <h3 className="mb-2 text-sm font-medium text-ink-500">Valor Total</h3>
          <div className="text-2xl font-bold text-ink-900">{formatCurrency(totalValue)}</div>
          <p className="mt-1 text-xs text-ink-500">Em estoque</p>
        </div>
      </div>

      <div className="rounded-xl border border-ink-900/10 bg-cream-200 shadow-sm">
        <div className="border-b border-ink-900/10 p-6">
          <h3 className="text-lg font-semibold text-ink-900">Produtos em Estoque</h3>
        </div>
        <div className="space-y-4 p-6">
          {products.length === 0 && (
            <p className="text-sm text-ink-500">Nenhum produto cadastrado.</p>
          )}
          {products.map((produto) => (
            <div
              key={produto.id}
              className="flex items-center justify-between rounded-lg border border-ink-900/10 p-4 hover:bg-cream-100"
            >
              <div>
                <p className="font-medium text-ink-900">{produto.name}</p>
                <p className="text-sm text-ink-500">{produto.category}</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="font-medium text-ink-900">{formatCurrency(produto.price)}</p>
                  <p className={`text-sm ${produto.stock < 10 ? "text-rose-600" : "text-ink-500"}`}>
                    {produto.stock} unidades
                  </p>
                </div>
                <button
                  onClick={() => openEdit(produto)}
                  className="rounded-md border border-ink-900/15 px-3 py-1 text-sm text-ink-700 hover:bg-cream-100"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(produto)}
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
        title={editing ? "Editar produto" : "Novo produto"}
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
          Categoria
          <input
            className={`${fieldClass} mt-1`}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-medium text-ink-700">
            Estoque
            <input
              type="number"
              min={0}
              className={`${fieldClass} mt-1`}
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              required
            />
          </label>
          <label className="block text-sm font-medium text-ink-700">
            Preço
            <input
              type="number"
              min={0}
              step="0.01"
              className={`${fieldClass} mt-1`}
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              required
            />
          </label>
        </div>
      </Modal>
    </div>
  );
}
