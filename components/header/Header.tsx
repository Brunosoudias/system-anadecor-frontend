"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { Navbar } from "./Navbar";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-brown/5 bg-brand-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5 md:px-10 lg:px-12">
        <Logo />

        <div className="hidden flex-1 justify-center lg:flex">
          <Navbar />
        </div>

        <div className="flex items-center gap-3">
          <Button
            href="#orcamento"
            variant="brown"
            className="hidden whitespace-nowrap md:inline-flex"
          >
            Solicite Orçamento
          </Button>

          <button
            type="button"
            className="rounded-md p-2 text-brand-text-muted transition-colors hover:text-brand-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-brand-brown/10 bg-brand-surface px-6 pb-6 pt-4 lg:hidden">
          <Navbar orientation="vertical" onNavigate={closeMenu} />
          <Button
            href="#orcamento"
            variant="brown"
            className="mt-6 w-full"
            onClick={closeMenu}
          >
            Solicite Orçamento
          </Button>
        </div>
      )}
    </header>
  );
}
