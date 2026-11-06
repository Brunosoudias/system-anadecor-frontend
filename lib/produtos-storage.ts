import type { Produto } from "@/lib/produtos";

const STORAGE_KEY = "anadecor_produtos";

export const PRODUTOS_INICIAIS: Produto[] = [
  {
    id: "P001",
    nome: "Kit Mesa do Bolo Premium",
    categoria: "Kits",
    estoque: 12,
    preco: 450,
  },
  {
    id: "P002",
    nome: "Painel Floral 2x2m",
    categoria: "Estruturas",
    estoque: 4,
    preco: 280,
  },
  {
    id: "P003",
    nome: "Balões Temáticos (pacote)",
    categoria: "Acessórios",
    estoque: 2,
    preco: 89,
  },
];

export function loadProdutos(): Produto[] {
  if (typeof window === "undefined") return PRODUTOS_INICIAIS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return PRODUTOS_INICIAIS;
    return JSON.parse(raw) as Produto[];
  } catch {
    return PRODUTOS_INICIAIS;
  }
}

export function saveProdutos(produtos: Produto[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
}
