import { AdminPageHeader, AdminShell } from "@/components/admin";
import { Button } from "@/components/ui/Button";
import { Plus, Search } from "lucide-react";

const ORCAMENTOS = [
  {
    id: "#001",
    cliente: "João Silva",
    evento: "Casamento",
    valor: "R$ 8.500,00",
    status: "Pendente",
    data: "15/05/2026",
  },
  {
    id: "#002",
    cliente: "Maria Santos",
    evento: "Festa Infantil",
    valor: "R$ 2.800,00",
    status: "Aprovado",
    data: "14/05/2026",
  },
  {
    id: "#003",
    cliente: "Pedro Costa",
    evento: "Aniversário",
    valor: "R$ 3.200,00",
    status: "Em análise",
    data: "12/05/2026",
  },
];

function statusClass(status: string) {
  if (status === "Aprovado") return "bg-green-100 text-green-800";
  if (status === "Pendente") return "bg-amber-100 text-amber-800";
  return "bg-blue-100 text-blue-800";
}

export default function OrcamentosPage() {
  return (
    <AdminShell
      title="Orçamentos"
      description="Gerencie solicitações e propostas"
    >
      <AdminPageHeader
        title="Lista de orçamentos"
        description="Acompanhe o status de cada solicitação"
        action={
          <Button variant="brown" className="gap-2">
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
            placeholder="Buscar por cliente ou código..."
            className="w-full rounded-lg border border-brand-brown/15 bg-white py-2.5 pl-10 pr-4 font-sans text-sm focus:border-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-brand-brown/10 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left font-sans text-sm">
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
                  Data
                </th>
                <th className="px-4 py-3 font-medium text-brand-text-muted">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {ORCAMENTOS.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-brand-brown/5 last:border-0 hover:bg-brand-surface/80"
                >
                  <td className="px-4 py-4 font-medium text-brand-text">
                    {item.id}
                  </td>
                  <td className="px-4 py-4 text-brand-text">{item.cliente}</td>
                  <td className="px-4 py-4 text-brand-text-muted">
                    {item.evento}
                  </td>
                  <td className="px-4 py-4 font-medium text-brand-text">
                    {item.valor}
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
