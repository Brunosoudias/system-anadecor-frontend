import { AdminPageHeader, AdminShell } from "@/components/admin";
import { TrendingDown, TrendingUp } from "lucide-react";

const LANCAMENTOS = [
  {
    descricao: "Casamento Silva — sinal",
    tipo: "entrada" as const,
    valor: "R$ 4.250,00",
    data: "10/05/2026",
  },
  {
    descricao: "Compra de flores",
    tipo: "saida" as const,
    valor: "R$ 890,00",
    data: "08/05/2026",
  },
  {
    descricao: "Festa infantil — pagamento",
    tipo: "entrada" as const,
    valor: "R$ 1.400,00",
    data: "05/05/2026",
  },
];

export default function FinanceiroPage() {
  return (
    <AdminShell title="Financeiro" description="Receitas, despesas e fluxo de caixa">
      <AdminPageHeader
        title="Resumo financeiro"
        description="Acompanhe entradas e saídas do negócio"
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-sans text-sm text-brand-text-muted">Receitas</p>
            <TrendingUp className="h-4 w-4 text-green-600" aria-hidden />
          </div>
          <p className="mt-2 font-serif text-2xl text-brand-text">R$ 24.500</p>
          <p className="mt-1 font-sans text-xs text-green-600">+12% este mês</p>
        </div>
        <div className="rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-sans text-sm text-brand-text-muted">Despesas</p>
            <TrendingDown className="h-4 w-4 text-red-600" aria-hidden />
          </div>
          <p className="mt-2 font-serif text-2xl text-brand-text">R$ 8.320</p>
          <p className="mt-1 font-sans text-xs text-brand-text-muted">
            Materiais e fornecedores
          </p>
        </div>
        <div className="rounded-xl border border-brand-gold/30 bg-brand-gold/10 p-5 shadow-sm">
          <p className="font-sans text-sm text-brand-text-muted">Saldo</p>
          <p className="mt-2 font-serif text-2xl text-brand-text">R$ 16.180</p>
          <p className="mt-1 font-sans text-xs text-brand-text-muted">
            Maio 2026
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-brand-brown/10 bg-white shadow-sm">
        <div className="border-b border-brand-brown/10 px-5 py-4">
          <h3 className="font-serif text-lg text-brand-text">
            Últimos lançamentos
          </h3>
        </div>
        <ul className="divide-y divide-brand-brown/5">
          {LANCAMENTOS.map((item) => (
            <li
              key={item.descricao}
              className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-sans text-sm font-medium text-brand-text">
                  {item.descricao}
                </p>
                <p className="font-sans text-xs text-brand-text-muted">
                  {item.data}
                </p>
              </div>
              <p
                className={`font-sans text-sm font-semibold ${
                  item.tipo === "entrada" ? "text-green-700" : "text-red-600"
                }`}
              >
                {item.tipo === "entrada" ? "+" : "−"} {item.valor}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </AdminShell>
  );
}
