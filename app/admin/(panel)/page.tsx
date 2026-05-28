import Link from "next/link";
import { AdminShell } from "@/components/admin";
import { ADMIN_NAV } from "@/lib/admin-nav";
import {
  CalendarDays,
  DollarSign,
  FileText,
  Package,
} from "lucide-react";

const stats = [
  {
    label: "Orçamentos pendentes",
    value: "12",
    href: "/admin/orcamentos",
    icon: FileText,
  },
  {
    label: "Eventos esta semana",
    value: "5",
    href: "/admin/agenda",
    icon: CalendarDays,
  },
  {
    label: "Produtos ativos",
    value: "48",
    href: "/admin/produtos",
    icon: Package,
  },
  {
    label: "Receita do mês",
    value: "R$ 24.500",
    href: "/admin/financeiro",
    icon: DollarSign,
  },
];

export default function AdminDashboardPage() {
  return (
    <AdminShell
      title="Visão geral"
      description="Resumo do seu negócio"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="rounded-xl border border-brand-brown/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-card"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-sans text-sm text-brand-text-muted">
                {label}
              </span>
              <Icon className="h-4 w-4 text-brand-brown" aria-hidden />
            </div>
            <p className="font-serif text-2xl text-brand-text">{value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-brand-brown/10 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg text-brand-text">Acesso rápido</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ADMIN_NAV.filter((item) => item.href !== "/admin").map(
            ({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 rounded-lg border border-brand-brown/10 px-4 py-3 font-sans text-sm text-brand-text transition-colors hover:bg-brand-footer"
              >
                <Icon className="h-4 w-4 text-brand-brown" aria-hidden />
                {label}
              </Link>
            )
          )}
        </div>
      </div>
    </AdminShell>
  );
}
