import { Mail, MapPin, Phone } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Button from "../components/ui/Button";
import SectionHeading from "../components/ui/SectionHeading";

export default function ContactPage() {
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-73px)] bg-cream-100 px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            kicker="Fale conosco"
            title="Entre em Contato"
            description="Preencha o formulário abaixo e entraremos em contato o mais breve possível."
          />

          <div className="rounded-2xl border border-ink-900/10 bg-cream-200 p-8 shadow-sm">
            <form className="space-y-6">
              <div>
                <label className="mb-2 block font-medium text-ink-700">Nome</label>
                <input
                  type="text"
                  placeholder="Digite seu nome"
                  className="w-full rounded-xl border border-ink-900/15 px-4 py-3 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-ink-700">Email</label>
                <input
                  type="email"
                  placeholder="Digite seu email"
                  className="w-full rounded-xl border border-ink-900/15 px-4 py-3 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-ink-700">Mensagem</label>
                <textarea
                  placeholder="Digite sua mensagem"
                  rows={5}
                  className="w-full resize-none rounded-xl border border-ink-900/15 px-4 py-3 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200"
                ></textarea>
              </div>

              <Button type="submit" className="w-full">
                Enviar
              </Button>
            </form>
          </div>

          <div className="mt-10 flex flex-col items-center gap-2 text-center text-ink-600">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold-600" />
              Endereço: Rua Exemplo, 123 - São Paulo, SP
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold-600" />
              Telefone: (61) 99000-9999
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold-600" />
              Email: anadecor.financeiro@gmail.com
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
