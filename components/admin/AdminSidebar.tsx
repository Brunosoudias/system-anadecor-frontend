"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV } from "@/lib/admin-nav";
import { LogOut, X } from "lucide-react";
import { clearAdminSession } from "@/lib/auth";
import { useRouter } from "next/navigation";

type AdminSidebarProps = {
  open?: boolean;
  onClose?: () => void;
};

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname.startsWith(href);
}

export function AdminSidebar({ open = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    clearAdminSession();
    router.push("/admin/login");
  };

  const nav = (
    <>
      <div className="border-b border-brand-brown/10 px-6 py-6">
        <Link
          href="/admin"
          className="font-serif text-xl font-bold text-brand-brown"
          onClick={onClose}
        >
          AnaDecor
        </Link>
        <p className="mt-1 font-sans text-xs text-brand-text-muted">Painel Admin</p>
      </div>

      <nav className="flex-1 space-y-1 p-4" aria-label="Menu administrativo">
        {ADMIN_NAV.map(({ label, href, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={[
                "flex items-center gap-3 rounded-lg px-3 py-2.5 font-sans text-sm font-medium transition-colors",
                active
                  ? "bg-brand-brown text-white"
                  : "text-brand-text-muted hover:bg-brand-footer hover:text-brand-text",
              ].join(" ")}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-brand-brown/10 p-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 font-sans text-sm font-medium text-brand-text-muted transition-colors hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="h-4 w-4" aria-hidden />
          Sair
        </button>
      </div>
    </>
  );

  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-brand-text/40 lg:hidden"
          onClick={onClose}
          aria-label="Fechar menu"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-brand-brown/10 bg-white transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <button
          type="button"
          className="absolute right-3 top-5 rounded-md p-1 text-brand-text-muted hover:text-brand-brown lg:hidden"
          onClick={onClose}
          aria-label="Fechar menu"
        >
          <X className="h-5 w-5" />
        </button>
        {nav}
      </aside>
    </>
  );
}
