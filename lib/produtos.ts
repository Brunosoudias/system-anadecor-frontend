import { formatCurrencyBRL } from "@/lib/orcamentos";

export type ProdutoStatus = "Ativo" | "Estoque baixo";

export type Produto = {
  id: string;
  nome: string;
  categoria: string;
  estoque: number;
  preco: number;
};

export const PRODUTO_CATEGORIAS = [
  "Kits",
  "Estruturas",
  "Acessórios",
  "Flores",
  "Iluminação",
  "Tecidos",
  "Outro",
] as const;

export const ESTOQUE_BAIXO_LIMITE = 5;

export type ProdutoFormData = {
  nome: string;
  categoria: string;
  estoque: string;
  preco: string;
};

export function getProdutoStatus(estoque: number): ProdutoStatus {
  return estoque <= ESTOQUE_BAIXO_LIMITE ? "Estoque baixo" : "Ativo";
}

export function produtoStatusClass(status: ProdutoStatus): string {
  if (status === "Estoque baixo") return "bg-red-100 text-red-800";
  return "bg-green-100 text-green-800";
}

export function formatProdutoPreco(preco: number): string {
  return formatCurrencyBRL(preco);
}

export function formDataToProduto(data: ProdutoFormData, id: string): Produto {
  return {
    id,
    nome: data.nome.trim(),
    categoria: data.categoria,
    estoque: Math.max(0, parseInt(data.estoque, 10) || 0),
    preco: Math.max(0, parseFloat(data.preco) || 0),
  };
}

export function produtoToFormData(produto: Produto): ProdutoFormData {
  return {
    nome: produto.nome,
    categoria: produto.categoria,
    estoque: String(produto.estoque),
    preco: String(produto.preco),
  };
}

export function calcularStatsProdutos(produtos: Produto[]) {
  const estoqueBaixo = produtos.filter(
    (p) => getProdutoStatus(p.estoque) === "Estoque baixo"
  ).length;
  const valorEstoque = produtos.reduce(
    (acc, p) => acc + p.preco * p.estoque,
    0
  );

  return {
    total: produtos.length,
    estoqueBaixo,
    valorEstoque: formatCurrencyBRL(valorEstoque),
  };
}

export function generateProdutoId(count: number): string {
  return `P${String(count + 1).padStart(3, "0")}`;
}
