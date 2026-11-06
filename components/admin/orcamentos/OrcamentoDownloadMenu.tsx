"use client";

import { useEffect, useRef, useState } from "react";
import { Download, FileImage, FileText, Loader2 } from "lucide-react";
import type { Orcamento } from "@/lib/orcamentos";
import {
  downloadOrcamentoAsPdf,
  downloadOrcamentoAsPng,
} from "@/lib/export-orcamento";

type OrcamentoDownloadMenuProps = {
  orcamento: Orcamento;
};

export function OrcamentoDownloadMenu({ orcamento }: OrcamentoDownloadMenuProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<"pdf" | "png" | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleDownload = async (format: "pdf" | "png") => {
    if (!orcamento.descritivo?.trim()) {
      alert(
        "Adicione o descritivo dos serviços antes de baixar. Edite o orçamento e preencha o campo obrigatório."
      );
      setOpen(false);
      return;
    }

    setLoading(format);
    try {
      if (format === "pdf") {
        await downloadOrcamentoAsPdf(orcamento);
      } else {
        await downloadOrcamentoAsPng(orcamento);
      }
      setOpen(false);
    } catch {
      alert("Não foi possível gerar o arquivo. Tente novamente.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="relative inline-block" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={loading !== null}
        className="inline-flex items-center gap-1.5 rounded-lg border border-brand-brown/20 px-3 py-1.5 font-sans text-xs font-medium text-brand-brown transition-colors hover:bg-brand-brown hover:text-white disabled:opacity-60"
        aria-label={`Baixar orçamento ${orcamento.id}`}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
        ) : (
          <Download className="h-3.5 w-3.5" aria-hidden />
        )}
        Baixar
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-20 mt-1 min-w-[140px] overflow-hidden rounded-lg border border-brand-brown/10 bg-white py-1 shadow-card"
        >
          <button
            type="button"
            role="menuitem"
            disabled={loading !== null}
            onClick={() => handleDownload("pdf")}
            className="flex w-full items-center gap-2 px-3 py-2 font-sans text-xs text-brand-text transition-colors hover:bg-brand-footer disabled:opacity-50"
          >
            <FileText className="h-3.5 w-3.5 text-brand-brown" aria-hidden />
            PDF
          </button>
          <button
            type="button"
            role="menuitem"
            disabled={loading !== null}
            onClick={() => handleDownload("png")}
            className="flex w-full items-center gap-2 px-3 py-2 font-sans text-xs text-brand-text transition-colors hover:bg-brand-footer disabled:opacity-50"
          >
            <FileImage className="h-3.5 w-3.5 text-brand-brown" aria-hidden />
            Imagem (PNG)
          </button>
        </div>
      )}
    </div>
  );
}
