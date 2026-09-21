export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR");
}

export function formatQuoteId(id: number) {
  return `#${String(id).padStart(3, "0")}`;
}
