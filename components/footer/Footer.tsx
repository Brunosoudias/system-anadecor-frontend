import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { ABOUT_TEXT, FOOTER_NAV } from "@/lib/landing-data";
import { Logo } from "@/components/header/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-brown/10 bg-brand-footer">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="max-w-xs font-sans text-sm leading-relaxed text-brand-text-muted">
              {ABOUT_TEXT.slice(0, 120)}...
            </p>
            <div className="flex gap-4 text-xl text-brand-brown">
              <a
                href="https://www.instagram.com/ana.decorfesta/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-opacity hover:opacity-70"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/5561981353729"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-opacity hover:opacity-70"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">
              Navegação
            </h4>
            <ul className="space-y-2">
              {FOOTER_NAV.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-brand-text-muted transition-colors hover:text-brand-brown"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">
              Endereço
            </h4>
            <address className="not-italic font-sans text-sm leading-relaxed text-brand-text-muted">
              Abadiânia, GO
              <br />
              Atendemos toda a região metropolitana
            </address>
          </div>

          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">
              Contato
            </h4>
            <ul className="space-y-2 font-sans text-sm text-brand-text-muted">
              <li>
                <a
                  href="tel:+5562981353729"
                  className="transition-colors hover:text-brand-brown"
                >
                  (62) 98137-3529
                </a>
              </li>
              <li>
                <a
                  href="mailto:anadecor.financeiro@gmail.com"
                  className="transition-colors hover:text-brand-brown"
                >
                  anadecor.financeiro@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-brown/10 pt-8 sm:flex-row">
          <p className="font-sans text-xs text-brand-text-muted">
            © {currentYear} AnaDecor. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="font-sans text-xs text-brand-text-muted transition-colors hover:text-brand-brown"
            >
              Privacidade
            </Link>
            <Link
              href="#"
              className="font-sans text-xs text-brand-text-muted transition-colors hover:text-brand-brown"
            >
              Termos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
