import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Heart, Mail, MapPin, Phone } from "lucide-react";

const services = [
  "Festas Infantis",
  "Aniversários",
  "Casamentos",
  "Eventos Corporativos",
  "Batizados",
];

const quickLinks = [
  { href: "/#inicio", label: "Início" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#portfolio", label: "Portfólio" },
  { href: "/#kits", label: "Kits" },
  { href: "/#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gold-900/40 bg-ink-900 text-cream-200">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-gold-400">AnaDecor</h3>
            <p className="text-sm leading-relaxed text-cream-200/70">
              Transformando momentos especiais em memórias inesquecíveis há mais
              de 10 anos.
            </p>
            <div className="flex gap-4 text-xl text-gold-400">
              <a
                href="https://www.instagram.com/ana.decorfesta/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold-300"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/5561981353729"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold-300"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Serviços
            </h4>
            <ul className="space-y-2 text-sm text-cream-200/70">
              {services.map((service) => (
                <li key={service} className="transition-colors hover:text-cream-200">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Links Rápidos
            </h4>
            <ul className="space-y-2 text-sm text-cream-200/70">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-cream-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Contato
            </h4>
            <div className="space-y-3 text-sm text-cream-200/70">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold-400" />
                <span>(61) 98135-3729</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-400" />
                <span>anadecor.financeiro@gmail.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-gold-400" />
                <span>
                  Abadiânia, GO
                  <br />
                  Atendemos toda a região metropolitana
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center gap-1.5 border-t border-cream-200/10 pt-6 text-center text-xs text-cream-200/50">
          © {new Date().getFullYear()} AnaDecor. Feito com
          <Heart className="h-3.5 w-3.5 fill-current text-rose-400" />
          para você.
        </div>
      </div>
    </footer>
  );
}
