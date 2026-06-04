export type OrcamentoStatus = "Pendente" | "Em análise" | "Aprovado";

export type Orcamento = {
  id: string;
  cliente: string;
  evento: string;
  valor: string;
  valorEntrada: string;
  status: OrcamentoStatus;
  data: string;
  horario?: string;
  local?: string;
  email?: string;
  telefone?: string;
  /** Descrição dos serviços e itens incluídos no orçamento */
  descritivo: string;
  observacoes?: string;
};

/** Calcula status com base no valor total e na entrada paga */
export function calcularStatusPorEntrada(
  valorTotal: number,
  valorEntrada: number
): OrcamentoStatus {
  if (valorEntrada <= 0 || valorTotal <= 0) return "Pendente";
  if (valorEntrada >= valorTotal) return "Aprovado";
  return "Em análise";
}

export const ORCAMENTO_STATUS: OrcamentoStatus[] = [
  "Pendente",
  "Em análise",
  "Aprovado",
];

export const ORCAMENTO_EVENTOS = [
  "Casamento",
  "Festa Infantil",
  "Aniversário",
  "Batizado",
  "Evento Corporativo",
  "Outro",
] as const;

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatDateBR(date: Date): string {
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function generateOrcamentoId(existingCount: number): string {
  return `#${String(existingCount + 1).padStart(3, "0")}`;
}

export function statusClass(status: OrcamentoStatus): string {
  if (status === "Aprovado") return "bg-green-100 text-green-800";
  if (status === "Pendente") return "bg-amber-100 text-amber-800";
  return "bg-blue-100 text-blue-800";
}

export function parseValorToNumber(valor: string): number {
  const cleaned = valor
    .replace(/R\$\s?/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  return parseFloat(cleaned) || 0;
}

export function parseDateBRToInput(data: string): string {
  const [dia, mes, ano] = data.split("/");
  if (!dia || !mes || !ano) return "";
  return `${ano}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;
}

export type OrcamentoFormData = {
  cliente: string;
  email: string;
  telefone: string;
  evento: string;
  valor: string;
  valorEntrada: string;
  data: string;
  horario: string;
  local: string;
  descritivo: string;
  observacoes: string;
};

export function formatHorarioBR(horario: string): string {
  if (!horario) return "";
  const [h, m] = horario.split(":");
  if (!h || m === undefined) return horario;
  return `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
}

export function orcamentoToFormData(orcamento: Orcamento): OrcamentoFormData {
  return {
    cliente: orcamento.cliente,
    email: orcamento.email ?? "",
    telefone: orcamento.telefone ?? "",
    evento: orcamento.evento,
    valor: String(parseValorToNumber(orcamento.valor)),
    valorEntrada: String(parseValorToNumber(orcamento.valorEntrada)),
    data: parseDateBRToInput(orcamento.data),
    horario: orcamento.horario ?? "",
    local: orcamento.local ?? "",
    descritivo: orcamento.descritivo ?? "",
    observacoes: orcamento.observacoes ?? "",
  };
}

export function formDataToOrcamento(
  data: OrcamentoFormData,
  id: string
): Orcamento {
  const valorNumerico = parseFloat(data.valor) || 0;
  const entradaNumerica = parseFloat(data.valorEntrada) || 0;
  const dataEvento = new Date(data.data + "T12:00:00");
  const status = calcularStatusPorEntrada(valorNumerico, entradaNumerica);

  return {
    id,
    cliente: data.cliente,
    evento: data.evento,
    valor: formatCurrencyBRL(valorNumerico),
    valorEntrada: formatCurrencyBRL(entradaNumerica),
    status,
    data: formatDateBR(dataEvento),
    horario: data.horario ? formatHorarioBR(data.horario) : undefined,
    local: data.local.trim() || undefined,
    email: data.email || undefined,
    telefone: data.telefone || undefined,
    descritivo: data.descritivo.trim(),
    observacoes: data.observacoes || undefined,
  };
}
