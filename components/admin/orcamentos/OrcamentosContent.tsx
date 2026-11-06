"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";
import {
  formDataToOrcamento,
  generateOrcamentoId,
  orcamentoToFormData,
  statusClass,
  type Orcamento,
  type OrcamentoFormData,
} from "@/lib/orcamentos";
import {
  loadOrcamentos,
  saveOrcamentos,
} from "@/lib/orcamentos-storage";
import { Pencil, Plus, Search } from "lucide-react";
import { NovoOrcamentoModal } from "./NovoOrcamentoModal";
import { OrcamentoDownloadMenu } from "./OrcamentoDownloadMenu";

export function OrcamentosContent() {
  const [orcamentos, setOrcamentos] = useState<Orcamento[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setOrcamentos(loadOrcamentos());
    setHydrated(true);
  }, []);

  const persistOrcamentos = (next: Orcamento[]) => {
    setOrcamentos(next);
    saveOrcamentos(next);
  };
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editingOrcamento, setEditingOrcamento] = useState<Orcamento | null>(
    null
  );
  const [busca, setBusca] = useState("");

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return orcamentos;
    return orcamentos.filter(
      (o) =>
        o.cliente.toLowerCase().includes(termo) ||
        o.id.toLowerCase().includes(termo) ||
        o.evento.toLowerCase().includes(termo)
    );
  }, [orcamentos, busca]);

  const openCreateModal = () => {
    setEditingOrcamento(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const openEditModal = (orcamento: Orcamento) => {
    setEditingOrcamento(orcamento);
    setModalMode("edit");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingOrcamento(null);
  };

  const handleSubmit = (data: OrcamentoFormData) => {
    if (modalMode === "edit" && editingOrcamento) {
      const atualizado = formDataToOrcamento(data, editingOrcamento.id);
      persistOrcamentos(
        orcamentos.map((o) =>
          o.id === editingOrcamento.id ? atualizado : o
        )
      );
    } else {
      const novo = formDataToOrcamento(
        data,
        generateOrcamentoId(orcamentos.length)
      );
      persistOrcamentos([novo, ...orcamentos]);
    }
    closeModal();
  };

  return (
    <AdminShell
      title="Orçamentos"
      description="Gerencie solicitações e propostas"
    >
      <AdminPageHeader
        title="Lista de orçamentos"
        description="Acompanhe o status de cada solicitação"
        action={
          <Button
            variant="brown"
            className="gap-2"
            onClick={openCreateModal}
          >
            <Plus className="h-4 w-4" />
            Novo orçamento
          </Button>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-text-muted" />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por cliente ou código..."
            className="w-full rounded-lg border border-brand-brown/15 bg-white py-2.5 pl-10 pr-4 font-sans text-sm focus:border-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-brand-brown/10 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left font-sans text-sm">
            <thead className="border-b border-brand-brown/10 bg-brand-footer/50">
              <tr>
                <th className="px-4 py-3 font-medium text-brand-text-muted">
                  Código
                </th>
                <th className="px-4 py-3 font-medium text-brand-text-muted">
                  Cliente
                </th>
                <th className="px-4 py-3 font-medium text-brand-text-muted">
                  Evento
                </th>
                <th className="px-4 py-3 font-medium text-brand-text-muted">
                  Valor
                </th>
                <th className="px-4 py-3 font-medium text-brand-text-muted">
                  Entrada
                </th>
                <th className="px-4 py-3 font-medium text-brand-text-muted">
                  Data
                </th>
                <th className="px-4 py-3 font-medium text-brand-text-muted">
                  Status
                </th>
                <th className="px-4 py-3 text-right font-medium text-brand-text-muted">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {filtrados.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center font-sans text-sm text-brand-text-muted"
                  >
                    Nenhum orçamento encontrado.
                  </td>
                </tr>
              ) : (
                filtrados.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-brand-brown/5 last:border-0 hover:bg-brand-surface/80"
                  >
                    <td className="px-4 py-4 font-medium text-brand-text">
                      {item.id}
                    </td>
                    <td className="px-4 py-4 text-brand-text">
                      {item.cliente}
                    </td>
                    <td className="px-4 py-4 text-brand-text-muted">
                      {item.evento}
                    </td>
                    <td className="px-4 py-4 font-medium text-brand-text">
                      {item.valor}
                    </td>
                    <td className="px-4 py-4 text-brand-text-muted">
                      {item.valorEntrada}
                    </td>
                    <td className="px-4 py-4 text-brand-text-muted">
                      {item.data}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <OrcamentoDownloadMenu orcamento={item} />
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-brand-brown/20 px-3 py-1.5 font-sans text-xs font-medium text-brand-brown transition-colors hover:bg-brand-brown hover:text-white"
                          aria-label={`Editar orçamento ${item.id}`}
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden />
                          Editar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <NovoOrcamentoModal
        open={modalOpen}
        mode={modalMode}
        formId={editingOrcamento?.id ?? "new"}
        initialValues={
          editingOrcamento ? orcamentoToFormData(editingOrcamento) : undefined
        }
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </AdminShell>
  );
}
