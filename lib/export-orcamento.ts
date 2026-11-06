import type { Orcamento } from "@/lib/orcamentos";
import { formatCurrencyBRL, parseValorToNumber } from "@/lib/orcamentos";

const PAGE_WIDTH_PX = 794;
const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const SERIF_FONT = "Georgia, 'Times New Roman', Times, serif";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatMultiline(text: string): string {
  return escapeHtml(text).replace(/\n/g, "<br>");
}

function sanitizeFilename(id: string): string {
  return id.replace(/#/g, "").trim();
}

function row(label: string, value: string): string {
  return `
    <tr>
      <td style="padding:12px 16px 12px 0;width:32%;vertical-align:top;color:#6B635F;font-size:13px;font-family:${FONT};border-bottom:1px solid #EAE7E4;">${label}</td>
      <td style="padding:12px 0;vertical-align:top;color:#332D2B;font-size:14px;font-weight:600;font-family:${FONT};border-bottom:1px solid #EAE7E4;word-break:break-word;">${value}</td>
    </tr>`;
}

function paymentRow(label: string, value: string, highlight = false): string {
  const valueStyle = highlight
    ? "font-size:20px;font-weight:700;color:#7B5C4E;"
    : "font-size:14px;font-weight:600;color:#332D2B;";
  return `
    <tr>
      <td style="padding:10px 0;font-size:14px;color:#6B635F;font-family:${FONT};">${label}</td>
      <td style="padding:10px 0;text-align:right;${valueStyle}font-family:${FONT};">${value}</td>
    </tr>`;
}

function buildOrcamentoElement(orcamento: Orcamento): HTMLDivElement {
  const total = parseValorToNumber(orcamento.valor);
  const entrada = parseValorToNumber(orcamento.valorEntrada);
  const saldo = formatCurrencyBRL(Math.max(0, total - entrada));

  const dataEvento = orcamento.horario
    ? `${escapeHtml(orcamento.data)} às ${escapeHtml(orcamento.horario)}`
    : escapeHtml(orcamento.data);

  const descritivo =
    orcamento.descritivo?.trim() ||
    "Serviços de decoração conforme combinado com o cliente.";

  const rows = [
    row("Cliente", escapeHtml(orcamento.cliente)),
    row("Evento", escapeHtml(orcamento.evento)),
    row("Data do evento", dataEvento),
    orcamento.local ? row("Local", escapeHtml(orcamento.local)) : "",
    orcamento.email ? row("E-mail", escapeHtml(orcamento.email)) : "",
    orcamento.telefone ? row("Telefone", escapeHtml(orcamento.telefone)) : "",
    row("Status", escapeHtml(orcamento.status)),
  ].join("");

  const wrapper = document.createElement("div");
  wrapper.style.cssText = [
    "position:fixed",
    "left:0",
    "top:0",
    "width:" + PAGE_WIDTH_PX + "px",
    "background:#FDFBF9",
    "color:#332D2B",
    "box-sizing:border-box",
    "z-index:-9999",
    "opacity:0",
    "pointer-events:none",
  ].join(";");

  wrapper.innerHTML = `
    <div style="padding:56px 56px 64px;box-sizing:border-box;font-family:${FONT};">
      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin-bottom:32px;">
        <tr>
          <td style="border-bottom:3px solid #7B5C4E;padding-bottom:20px;">
            <div style="font-family:${SERIF_FONT};font-size:32px;font-weight:700;color:#7B5C4E;line-height:1.2;">AnaDecor</div>
            <div style="margin-top:8px;font-size:13px;color:#6B635F;">Orçamento de decoração para eventos</div>
          </td>
        </tr>
      </table>

      <div style="margin-bottom:28px;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#6B635F;margin-bottom:6px;">Código do orçamento</div>
        <div style="font-family:${SERIF_FONT};font-size:26px;font-weight:700;color:#332D2B;">${escapeHtml(orcamento.id)}</div>
      </div>

      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin-bottom:28px;">
        ${rows}
      </table>

      <div style="background:#FFFFFF;border:1px solid #E0D8D0;border-radius:12px;padding:24px;margin-bottom:24px;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#7B5C4E;font-weight:700;margin-bottom:14px;">Descritivo dos serviços</div>
        <div style="font-size:14px;line-height:1.75;color:#332D2B;word-break:break-word;white-space:pre-wrap;">${formatMultiline(descritivo)}</div>
      </div>

      <div style="background:#FFFFFF;border:1px solid #E0D8D0;border-radius:12px;padding:24px;margin-bottom:32px;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#7B5C4E;font-weight:700;margin-bottom:16px;">Resumo financeiro</div>
        <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;">
          ${paymentRow("Valor total", escapeHtml(orcamento.valor), true)}
          ${paymentRow("Entrada paga", escapeHtml(orcamento.valorEntrada))}
          <tr><td colspan="2" style="padding:8px 0;"><div style="border-top:1px solid #EAE7E4;"></div></td></tr>
          ${paymentRow("Saldo restante", saldo)}
        </table>
      </div>

      <div style="text-align:center;font-size:11px;color:#6B635F;padding-top:16px;border-top:1px solid #EAE7E4;">
        Documento gerado em ${new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })} — AnaDecor
      </div>
    </div>
  `;

  document.body.appendChild(wrapper);
  return wrapper;
}

async function waitForLayout(element: HTMLElement): Promise<void> {
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
  void element.offsetHeight;
}

async function captureElement(element: HTMLElement) {
  await waitForLayout(element);
  const html2canvas = (await import("html2canvas")).default;
  return html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#FDFBF9",
    logging: false,
    width: PAGE_WIDTH_PX,
    windowWidth: PAGE_WIDTH_PX,
  });
}

function addCanvasToPdf(
  pdf: import("jspdf").jsPDF,
  canvas: HTMLCanvasElement,
  margin: number
) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const contentWidth = pageWidth - margin * 2;
  const contentHeight = pageHeight - margin * 2;

  const imgWidth = contentWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(
    canvas.toDataURL("image/png"),
    "PNG",
    margin,
    margin + position,
    imgWidth,
    imgHeight
  );
  heightLeft -= contentHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(
      canvas.toDataURL("image/png"),
      "PNG",
      margin,
      margin + position,
      imgWidth,
      imgHeight
    );
    heightLeft -= contentHeight;
  }
}

export async function downloadOrcamentoAsPng(orcamento: Orcamento): Promise<void> {
  const element = buildOrcamentoElement(orcamento);
  try {
    const canvas = await captureElement(element);
    const link = document.createElement("a");
    link.download = `orcamento-${sanitizeFilename(orcamento.id)}.png`;
    link.href = canvas.toDataURL("image/png", 1.0);
    link.click();
  } finally {
    element.remove();
  }
}

export async function downloadOrcamentoAsPdf(orcamento: Orcamento): Promise<void> {
  const element = buildOrcamentoElement(orcamento);
  try {
    const canvas = await captureElement(element);
    const { jsPDF } = await import("jspdf");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    addCanvasToPdf(pdf, canvas, 12);
    pdf.save(`orcamento-${sanitizeFilename(orcamento.id)}.pdf`);
  } finally {
    element.remove();
  }
}
