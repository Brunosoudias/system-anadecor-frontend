"use client";

import { formatCurrency, formatDate } from "@/lib/format";
import type { Product, Quote, User } from "@/lib/types";
import { Users } from "lucide-react";

type Props = {
  users: User[];
  quotes: Quote[];
  products: Product[];
};

export default function PainelAdmTab({ users, quotes, products }: Props) {
  const approved = quotes.filter((quote) => quote.status === "Aprovado");
  const approvedTotal = approved.reduce((sum, quote) => sum + quote.total, 0);
  const lowStock = products.filter((product) => product.stock < 10);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-semibold text-ink-900">Painel Administrativo</h2>
        <p className="text-ink-500">Resumo operacional e usuários do sistema</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
          <p className="text-sm text-ink-500">Orçamentos aprovados</p>
          <p className="mt-2 text-2xl font-bold text-ink-900">{approved.length}</p>
          <p className="mt-1 text-sm text-gold-700">{formatCurrency(approvedTotal)}</p>
        </div>
        <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
          <p className="text-sm text-ink-500">Usuários</p>
          <p className="mt-2 text-2xl font-bold text-ink-900">{users.length}</p>
        </div>
        <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
          <p className="text-sm text-ink-500">Alertas de estoque</p>
          <p className="mt-2 text-2xl font-bold text-rose-600">{lowStock.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-4 w-4 text-ink-400" />
            <h3 className="text-lg font-semibold text-ink-900">Usuários</h3>
          </div>
          <div className="space-y-3">
            {users.map((user) => (
              <div key={user.id} className="rounded-lg bg-cream-100 p-4">
                <p className="text-sm font-medium text-ink-900">{user.full_name}</p>
                <p className="text-xs text-ink-500">{user.email}</p>
                <p className="mt-1 text-xs text-ink-400">Desde {formatDate(user.created_at)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-ink-900">Estoque baixo</h3>
          <div className="space-y-3">
            {lowStock.length === 0 && (
              <p className="text-sm text-ink-500">Nenhum produto crítico no momento.</p>
            )}
            {lowStock.map((product) => (
              <div key={product.id} className="flex items-center justify-between rounded-lg bg-cream-100 p-4">
                <div>
                  <p className="text-sm font-medium text-ink-900">{product.name}</p>
                  <p className="text-xs text-ink-500">{product.category}</p>
                </div>
                <span className="text-sm font-medium text-rose-600">{product.stock} un.</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
