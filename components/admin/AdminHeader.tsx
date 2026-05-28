"use client";

import { getAdminSession } from "@/lib/auth";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

type AdminHeaderProps = {
  title: string;
  description?: string;
  onMenuClick: () => void;
};

export function AdminHeader({
  title,
  description,
  onMenuClick,
}: AdminHeaderProps) {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const session = getAdminSession();
    if (session?.full_name) setUserName(session.full_name);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-brand-brown/10 bg-white/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-lg p-2 text-brand-text-muted hover:bg-brand-footer lg:hidden"
            onClick={onMenuClick}
            aria-label="Abrir menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-serif text-lg text-brand-text md:text-xl">
              {title}
            </h1>
            {description && (
              <p className="hidden font-sans text-sm text-brand-text-muted sm:block">
                {description}
              </p>
            )}
          </div>
        </div>
        {userName && (
          <p className="truncate font-sans text-sm text-brand-text-muted">
            Olá, <span className="font-medium text-brand-text">{userName}</span>
          </p>
        )}
      </div>
    </header>
  );
}
