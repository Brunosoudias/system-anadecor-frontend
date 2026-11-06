"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  DollarSign,
  FileText,
  Home,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Warehouse,
} from "lucide-react";
import { api } from "@/lib/api";
import { clearSession, getSession } from "@/lib/auth";
import { formatCurrency } from "@/lib/format";
import type { Kit, Product, Quote, User } from "@/lib/types";
import OrcamentosTab from "./components/OrcamentosTab";
import KitsTab from "./components/KitsTab";
import InventariosTab from "./components/InventariosTab";
import PainelAdmTab from "./components/PainelAdmTab";

const navItems = [
  { id: "inicio", label: "Início", icon: Home },
  { id: "orcamentos", label: "Orçamentos", icon: FileText },
  { id: "kits", label: "Kits", icon: Package },
  { id: "inventarios", label: "Inventários", icon: Warehouse },
  { id: "painel-adm", label: "Painel ADM", icon: Settings },
];

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("inicio");
  const [user, setUser] = useState<User | null>(null);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [kits, setKits] = useState<Kit[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    const [quotesData, kitsData, productsData, usersData] = await Promise.all([
      api.get<Quote[]>("/quotes"),
      api.get<Kit[]>("/kits"),
      api.get<Product[]>("/products"),
      api.get<User[]>("/auth/users"),
    ]);
    setQuotes(quotesData);
    setKits(kitsData);
    setProducts(productsData);
    setUsers(usersData);
  };

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace("/login");
      return;
    }

    setUser(session);
    loadData()
      .catch((loadError) => {
        setError(loadError instanceof Error ? loadError.message : "Erro ao carregar o dashboard");
      })
      .finally(() => setLoading(false));
  }, [router]);

  const approvedQuotes = quotes.filter((quote) => quote.status === "Aprovado");
  const approvedTotal = approvedQuotes.reduce((sum, quote) => sum + quote.total, 0);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-cream-100">
      <header className="border-b border-ink-900/10 bg-cream-200 shadow-sm">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900">
              <BarChart3 className="h-4 w-4 text-gold-400" />
            </div>
            <Link href="/home">
              <h1 className="font-serif text-xl font-semibold text-ink-900">Dashboard</h1>
            </Link>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <span className="text-sm text-ink-600">{user.full_name}</span>
            <button
              onClick={() => {
                clearSession();
                router.push("/login");
              }}
              className="inline-flex items-center rounded-md border border-ink-900/15 bg-cream-200 px-3 py-2 text-sm font-medium text-ink-700 hover:bg-cream-100"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="min-h-[calc(100vh-4rem)] w-64 border-r border-ink-900/10 bg-ink-900">
          <nav className="space-y-1 p-4">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  activeTab === id
                    ? "bg-gold-500 text-ink-900"
                    : "text-cream-200/70 hover:bg-cream-200/10 hover:text-cream-200"
                }`}
                onClick={() => setActiveTab(id)}
              >
                <Icon className="mr-2 h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6">
          {error && (
            <p className="mb-4 rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>
          )}
          {loading && <p className="text-sm text-ink-500">Carregando dados...</p>}

          {!loading && activeTab === "inicio" && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-ink-900">
                  Bem-vindo, {user.full_name}
                </h2>
                <p className="text-ink-500">Visão geral do seu negócio</p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-ink-500">Receita aprovada</h3>
                    <DollarSign className="h-4 w-4 text-ink-300" />
                  </div>
                  <div className="text-2xl font-bold text-ink-900">{formatCurrency(approvedTotal)}</div>
                </div>
                <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-ink-500">Orçamentos</h3>
                    <FileText className="h-4 w-4 text-ink-300" />
                  </div>
                  <div className="text-2xl font-bold text-ink-900">{quotes.length}</div>
                </div>
                <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-ink-500">Kits</h3>
                    <ShoppingCart className="h-4 w-4 text-ink-300" />
                  </div>
                  <div className="text-2xl font-bold text-ink-900">{kits.length}</div>
                </div>
                <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-ink-500">Produtos</h3>
                    <Warehouse className="h-4 w-4 text-ink-300" />
                  </div>
                  <div className="text-2xl font-bold text-ink-900">{products.length}</div>
                </div>
              </div>

              <div className="rounded-xl border border-ink-900/10 bg-cream-200 p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-ink-900">Últimos orçamentos</h3>
                <div className="space-y-3">
                  {quotes.slice(0, 5).map((quote) => (
                    <div key={quote.id} className="flex items-center justify-between rounded-lg bg-cream-100 p-4">
                      <div>
                        <p className="text-sm font-medium text-ink-900">{quote.clientName}</p>
                        <p className="text-xs text-ink-500">{quote.status}</p>
                      </div>
                      <p className="text-sm font-medium text-ink-900">{formatCurrency(quote.total)}</p>
                    </div>
                  ))}
                  {quotes.length === 0 && (
                    <p className="text-sm text-ink-500">Nenhum orçamento cadastrado ainda.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {!loading && activeTab === "orcamentos" && (
            <OrcamentosTab
              quotes={quotes}
              products={products}
              kits={kits}
              onChanged={loadData}
            />
          )}
          {!loading && activeTab === "kits" && (
            <KitsTab kits={kits} products={products} onChanged={loadData} />
          )}
          {!loading && activeTab === "inventarios" && (
            <InventariosTab products={products} onChanged={loadData} />
          )}
          {!loading && activeTab === "painel-adm" && (
            <PainelAdmTab users={users} quotes={quotes} products={products} />
          )}
        </main>
      </div>
    </div>
  );
}
