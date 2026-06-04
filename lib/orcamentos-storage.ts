import type { Orcamento } from "@/lib/orcamentos";

const STORAGE_KEY = "anadecor_orcamentos";

export const ORCAMENTOS_INICIAIS: Orcamento[] = [
  {
    id: "#001",
    cliente: "João Silva",
    evento: "Casamento",
    valor: "R$ 8.500,00",
    valorEntrada: "R$ 0,00",
    status: "Pendente",
    data: "15/05/2026",
    horario: "18:00",
    local: "Chácara Bela Vista — Abadiânia, GO",
    descritivo:
      "Decoração completa para cerimônia e recepção: altar floral, passarela, arranjos nas mesas dos convidados (20 unidades), painel de fundo personalizado, iluminação ambiente e montagem/desmontagem no local.",
  },
  {
    id: "#002",
    cliente: "Maria Santos",
    evento: "Festa Infantil",
    valor: "R$ 2.800,00",
    valorEntrada: "R$ 2.800,00",
    status: "Aprovado",
    data: "14/05/2026",
    horario: "15:00",
    local: "Salão Festa & Cia — Goiânia, GO",
    descritivo:
      "Tema unicórnio: painel cenográfico, mesa do bolo decorada, 30 balões orgânicos, centro de mesa (10 unidades), backdrop para fotos e painel de boas-vindas.",
  },
  {
    id: "#003",
    cliente: "Pedro Costa",
    evento: "Aniversário",
    valor: "R$ 3.200,00",
    valorEntrada: "R$ 1.600,00",
    status: "Em análise",
    data: "12/05/2026",
    horario: "20:00",
    local: "Espaço Garden — Trindade, GO",
    descritivo:
      "Decoração elegante para aniversário de 50 anos: mesa principal, arranjos florais, iluminação em velas LED, toalhas e sousplats, arco de balões na entrada.",
  },
];

export function loadOrcamentos(): Orcamento[] {
  if (typeof window === "undefined") return ORCAMENTOS_INICIAIS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return ORCAMENTOS_INICIAIS;
    return JSON.parse(raw) as Orcamento[];
  } catch {
    return ORCAMENTOS_INICIAIS;
  }
}

export function saveOrcamentos(orcamentos: Orcamento[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orcamentos));
}
