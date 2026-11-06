export type User = {
  id: number;
  full_name: string;
  email: string;
  created_at: string;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  stock: number;
  price: number;
};

export type KitItem = {
  id: number;
  productId: number;
  quantity: number;
  product: Product;
};

export type Kit = {
  id: number;
  name: string;
  status: "Ativo" | "Inativo";
  price: number;
  items: KitItem[];
};

export type QuoteItem = {
  id: number;
  productId: number | null;
  kitId: number | null;
  description: string;
  quantity: number;
  unitPrice: number;
};

export type Quote = {
  id: number;
  clientName: string;
  status: "Pendente" | "Em Análise" | "Aprovado";
  created_at: string;
  total: number;
  items: QuoteItem[];
};

export type QuoteItemInput = {
  productId?: number;
  kitId?: number;
  quantity: number;
};
