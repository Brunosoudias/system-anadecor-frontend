"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";
import {
  calcularStatsProdutos,
  formDataToProduto,
  formatProdutoPreco,
  generateProdutoId,
  getProdutoStatus,
  produtoStatusClass,
  produtoToFormData,
  type Produto,
  type ProdutoFormData,
} from "@/lib/produtos";
import { loadProdutos, saveProdutos } from "@/lib/produtos-storage";
import { Plus } from "lucide-react";
import { ProdutoModal } from "./ProdutoModal";

export function ProdutosContent() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editingProduto, setEditingProduto] = useState<Produto | null>(null);

  useEffect(() => {
    setProdutos(loadProdutos());
    setHydrated(true);
  }, []);

  const persistProdutos = (next: Produto[]) => {
    setProdutos(next);
    saveProdutos(next);
  };

  const stats = useMemo(() => calcularStatsProdutos(produtos), [produtos]);

  const openCreateModal = () => {
    setEditingProduto(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const openEditModal = (produto: Produto) => {
    setEditingProduto(produto);
    setModalMode("edit");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduto(null);
  };

  const handleSubmit = (data: ProdutoFormData) => {
    if (modalMode === "edit" && editingProduto) {
      persistProdutos(
        produtos.map((p) =>
          p.id === editingProduto.id
            ? formDataToProduto(data, editingProduto.id)
            : p
        )
      );
    } else {
      const novo = formDataToProduto(data, generateProdutoId(produtos.length));
      persistProdutos([novo, ...produtos]);
    }
    closeModal();
  };

  return (
    <AdminShell title="Produtos" description="Catálogo e estoque">
      <AdminPageHeader
        title="Catálogo de produtos"
        description="Itens usados em kits e decorações"
        action={
          <Button variant="brown" className="gap-2" onClick={openCreateModal}>
            <Plus className="h-4 w-4" />
            Novo produto
          </Button>
        }
      />

      {!hydrated ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-brown border-t-transparent" />
        </div>
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm">
              <p className="font-sans text-sm text-brand-text-muted">
                Total de produtos
              </p>
              <p className="mt-1 font-serif text-2xl text-brand-text">
                {stats.total}
              </p>
            </div>
            <div className="rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm">
              <p className="font-sans text-sm text-brand-text-muted">
                Estoque baixo
              </p>
              <p className="mt-1 font-serif text-2xl text-brand-text">
                {stats.estoqueBaixo}
              </p>
            </div>
            <div className="rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm">
              <p className="font-sans text-sm text-brand-text-muted">
                Valor em estoque
              </p>
              <p className="mt-1 font-serif text-2xl text-brand-text">
                {stats.valorEstoque}
              </p>
            </div>
          </div>

          {produtos.length === 0 ? (
            <div className="rounded-xl border border-brand-brown/10 bg-white p-12 text-center shadow-sm">
              <p className="font-sans text-sm text-brand-text-muted">
                Nenhum produto cadastrado. Clique em{" "}
                <strong className="text-brand-text">Novo produto</strong> para
                começar.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {produtos.map((produto) => {
                const status = getProdutoStatus(produto.estoque);
                return (
                  <article
                    key={produto.id}
                    className="rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg text-brand-text">
                        {produto.nome}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-sans text-xs font-medium ${produtoStatusClass(status)}`}
                      >
                        {status}
                      </span>
                    </div>
                    <p className="mt-1 font-sans text-sm text-brand-text-muted">
                      {produto.categoria} · {produto.id}
                    </p>
                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="font-serif text-xl text-brand-brown">
                          {formatProdutoPreco(produto.preco)}
                        </p>
                        <p className="font-sans text-xs text-brand-text-muted">
                          {produto.estoque} em estoque
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        className="px-4 py-2 text-[10px]"
                        onClick={() => openEditModal(produto)}
                      >
                        Editar
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      <ProdutoModal
        open={modalOpen}
        mode={modalMode}
        initialValues={
          editingProduto ? produtoToFormData(editingProduto) : undefined
        }
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </AdminShell>
  );
}
