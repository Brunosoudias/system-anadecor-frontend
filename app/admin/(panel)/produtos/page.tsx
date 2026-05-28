import { AdminPageHeader, AdminShell } from "@/components/admin";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";

const PRODUTOS = [
  {
    nome: "Kit Mesa do Bolo Premium",
    categoria: "Kits",
    estoque: 12,
    preco: "R$ 450,00",
    status: "Ativo",
  },
  {
    nome: "Painel Floral 2x2m",
    categoria: "Estruturas",
    estoque: 4,
    preco: "R$ 280,00",
    status: "Ativo",
  },
  {
    nome: "Balões Temáticos (pacote)",
    categoria: "Acessórios",
    estoque: 2,
    preco: "R$ 89,00",
    status: "Estoque baixo",
  },
];

export default function ProdutosPage() {
  return (
    <AdminShell title="Produtos" description="Catálogo e estoque">
      <AdminPageHeader
        title="Catálogo de produtos"
        description="Itens usados em kits e decorações"
        action={
          <Button variant="brown" className="gap-2">
            <Plus className="h-4 w-4" />
            Novo produto
          </Button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total de produtos", value: "48" },
          { label: "Estoque baixo", value: "3" },
          { label: "Valor em estoque", value: "R$ 12.400" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm"
          >
            <p className="font-sans text-sm text-brand-text-muted">
              {stat.label}
            </p>
            <p className="mt-1 font-serif text-2xl text-brand-text">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {PRODUTOS.map((produto) => (
          <article
            key={produto.nome}
            className="rounded-xl border border-brand-brown/10 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-serif text-lg text-brand-text">
                {produto.nome}
              </h3>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 font-sans text-xs font-medium ${
                  produto.status === "Estoque baixo"
                    ? "bg-red-100 text-red-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {produto.status}
              </span>
            </div>
            <p className="mt-1 font-sans text-sm text-brand-text-muted">
              {produto.categoria}
            </p>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="font-serif text-xl text-brand-brown">
                  {produto.preco}
                </p>
                <p className="font-sans text-xs text-brand-text-muted">
                  {produto.estoque} em estoque
                </p>
              </div>
              <Button variant="outline" className="px-4 py-2 text-[10px]">
                Editar
              </Button>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
