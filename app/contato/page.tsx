export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8">
        {/* Título */}
        <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">
          Entre em Contato
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Preencha o formulário abaixo e entraremos em contato o mais breve possível.
        </p>

        {/* Formulário */}
        <form className="space-y-6">
          {/* Nome */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Nome</label>
            <input
              type="text"
              placeholder="Digite seu nome"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              placeholder="Digite seu email"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Mensagem */}
          <div>
            <label className="block text-gray-800 font-medium mb-2">Mensagem</label>
            <textarea
              placeholder="Digite sua mensagem"
              rows={5}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            ></textarea>
          </div>

          {/* Botão */}
          <button
            type="submit"
            className="w-full bg-blue-800 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
          >
            Enviar
          </button>
        </form>
      </div>

      {/* Informações de contato */}
      <div className="mt-10 text-center">
        <p className="text-gray-700 font-medium">📍 Endereço: Rua Exemplo, 123 - São Paulo, SP</p>
        <p className="text-gray-700 font-medium">📞 Telefone: (61) 99000-9999</p>
        <p className="text-gray-700 font-medium">📧 Email: anadecor.financeiro@gmail.com</p>
      </div>
    </div>
  );
}
