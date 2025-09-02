"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-indigo-700">
              <img src="/logo.png" alt="AnaDecor" width={200} height={72} sizes="100vh" className="w-32 h-auto" />
            </Link>
          </div>

          {/* Menu e botão */}
          <div className="flex items-center gap-4">
            {/* Botão para abrir menu em mobile */}
            <button
              className="md:hidden text-gray-900 focus:outline-none"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Nav para desktop */}
            <nav className="hidden md:flex items-center gap-9">
              <Link
                href="#inicio"
                className="text-gray-900 hover:text-indigo-700 transition-colors"
              >
                Início
              </Link>
              <Link
                href="#servicos"
                className="text-gray-900 hover:text-indigo-700 transition-colors"
              >
                Serviços
              </Link>
              <Link
                href="#portfolio"
                className="text-gray-900 hover:text-indigo-700 transition-colors"
              >
                Portfólio
              </Link>
              <Link
                href="#kits"
                className="text-gray-900 hover:text-indigo-700 transition-colors"
              >
                Kits
              </Link>
              <Link
                href="#contato"
                className="text-gray-900 hover:text-indigo-700 transition-colors"
              >
                Contato
              </Link>
            </nav>

            {/* Botão de login */}
            <Link
              href="/login"
              className="bg-violet-800 text-white px-6 py-2 rounded-md hover:bg-violet-950 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Nav para mobile */}
        {menuOpen && (
          <nav className="md:hidden flex flex-col gap-4 pb-4">
            <a
              href="#inicio"
              className="text-gray-900 hover:text-indigo-700 transition-colors"
            >
              Início
            </a>
            <a
              href="#servicos"
              className="text-gray-900 hover:text-indigo-700 transition-colors"
            >
              Serviços
            </a>
            <a
              href="#portfolio"
              className="text-gray-900 hover:text-indigo-700 transition-colors"
            >
              Portfólio
            </a>
            <a
              href="#kits"
              className="text-gray-900 hover:text-indigo-700 transition-colors"
            >
              Kits
            </a>
            <a
              href="#contato"
              className="text-gray-900 hover:text-indigo-700 transition-colors"
            >
              Contato
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
