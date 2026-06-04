import type { Orcamento, OrcamentoStatus } from "@/lib/orcamentos";
import { parseDateBRToInput } from "@/lib/orcamentos";

export type EventoAgendaStatus = "Confirmado" | "Montagem" | "Orçamento";

export type EventoAgenda = {
  id: string;
  orcamentoId: string;
  titulo: string;
  data: string;
  dataISO: string;
  hora: string;
  local: string;
  status: EventoAgendaStatus;
};

export const EVENTO_AGENDA_STATUS: EventoAgendaStatus[] = [
  "Confirmado",
  "Montagem",
  "Orçamento",
];

const AGENDA_STORAGE_KEY = "anadecor_agenda_eventos";

export function formatDataAgenda(dataBR: string): string {
  const iso = parseDateBRToInput(dataBR);
  if (!iso) return dataBR;
  const date = new Date(iso + "T12:00:00");
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function statusEventoPadrao(
  statusOrcamento: OrcamentoStatus
): EventoAgendaStatus {
  if (statusOrcamento === "Aprovado") return "Confirmado";
  return "Orçamento";
}

export function eventoFromOrcamento(
  orcamento: Orcamento,
  status: EventoAgendaStatus
): EventoAgenda {
  return {
    id: `evt-${Date.now()}`,
    orcamentoId: orcamento.id,
    titulo: `${orcamento.evento} — ${orcamento.cliente}`,
    data: formatDataAgenda(orcamento.data),
    dataISO: parseDateBRToInput(orcamento.data),
    hora: orcamento.horario || "—",
    local: orcamento.local || "Local não informado",
    status,
  };
}

export function loadEventosAgenda(): EventoAgenda[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(AGENDA_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as EventoAgenda[];
  } catch {
    return [];
  }
}

export function saveEventosAgenda(eventos: EventoAgenda[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(AGENDA_STORAGE_KEY, JSON.stringify(eventos));
}

export function getOrcamentosDisponiveis(
  orcamentos: Orcamento[],
  eventos: EventoAgenda[]
): Orcamento[] {
  const idsAgendados = new Set(eventos.map((e) => e.orcamentoId));
  return orcamentos.filter((o) => !idsAgendados.has(o.id));
}

export function eventoStatusClass(status: EventoAgendaStatus): string {
  if (status === "Confirmado") return "bg-green-100 text-green-800";
  if (status === "Montagem") return "bg-brand-brown/10 text-brand-brown";
  return "bg-blue-100 text-blue-800";
}

export type EventoAgendaFormData = {
  titulo: string;
  data: string;
  hora: string;
  local: string;
  status: EventoAgendaStatus;
};

export function eventoToFormData(evento: EventoAgenda): EventoAgendaFormData {
  return {
    titulo: evento.titulo,
    data: evento.dataISO,
    hora: evento.hora === "—" ? "" : evento.hora,
    local: evento.local === "Local não informado" ? "" : evento.local,
    status: evento.status,
  };
}

export function applyFormToEvento(
  evento: EventoAgenda,
  data: EventoAgendaFormData
): EventoAgenda {
  const dataISO = data.data;
  const date = dataISO ? new Date(dataISO + "T12:00:00") : null;
  const dataFormatada = date
    ? date.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : evento.data;

  return {
    ...evento,
    titulo: data.titulo.trim(),
    data: dataFormatada,
    dataISO,
    hora: data.hora.trim() ? data.hora : "—",
    local: data.local.trim() || "Local não informado",
    status: data.status,
  };
}
