import {
  CalendarDays,
  DollarSign,
  FileText,
  LayoutDashboard,
  Package,
  type LucideIcon,
} from "lucide-react";

export type AdminNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "Visão geral", href: "/admin", icon: LayoutDashboard },
  { label: "Orçamentos", href: "/admin/orcamentos", icon: FileText },
  { label: "Agenda", href: "/admin/agenda", icon: CalendarDays },
  { label: "Produtos", href: "/admin/produtos", icon: Package },
  { label: "Financeiro", href: "/admin/financeiro", icon: DollarSign },
];
