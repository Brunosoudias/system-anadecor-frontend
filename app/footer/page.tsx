import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-indigo-700">AnaDecor</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Transformando momentos especiais em memórias inesquecíveis há mais
              de 10 anos.
            </p>
            <div className=" flex space-x-4 text-2xl">
              <a
                className="text-indigo-700"
                href="https://www.instagram.com/ana.decorfesta/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                className="text-indigo-700"
                href="https://wa.me/5561981353729"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Serviços</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-indigo-700 transition-colors">
                  Festas Infantis
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-700 transition-colors">
                  Aniversários
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-700 transition-colors">
                  Casamentos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-700 transition-colors">
                  Eventos Corporativos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-700 transition-colors">
                  Batizados
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a
                  href="#inicio"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#servicos"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Portfólio
                </a>
              </li>
              <li>
                <a
                  href="#kits"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Kits
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="hover:text-indigo-700 transition-colors"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Contato</h4>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>(61) 98135-3729</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>anadecor.financeiro@gmail.com</span>
              </div>
              <div className="flex items-start gap-2">
                <svg
                  className="h-4 w-4 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>
                  Abadiania, GO
                  <br />
                  Atendemos toda a região
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-600">
          <p className="flex items-center justify-center gap-1">
            © 2024 AnaDecor. Feito com
            <svg
              className="h-4 w-4 text-red-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            para você.
          </p>
        </div>
      </div>
    </footer>
  );
}
