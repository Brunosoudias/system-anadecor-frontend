import Header from "../header/page";
import Footer from "../footer/page";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative bg-gradient-to-br from-emerald-50 to-rose-50 py-20"
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Transformando Momentos em
            <span className="text-indigo-700"> Memórias Inesquecíveis</span>
          </h1>
          <a href="https://wa.me/5561981353729" target="_blank" rel="noopener noreferrer">
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto text-pretty">
            Há mais de 2 anos criando decorações únicas para festas infantis,
            aniversários, casamentos e eventos especiais.
          </p>
          </a>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-indigo-700 text-white px-8 py-3 rounded-md hover:bg-indigo-900 transition-colors flex items-center justify-center gap-2">
              <svg
                className="h-5 w-5"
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
              Solicitar Orçamento
            </button>
            <button className="border border-indigo-600 text-indigo-600 px-8 py-3 rounded-md hover:bg-indigo-50 transition-colors">
              Ver Portfólio
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-pretty">
              Oferecemos decoração completa para todos os tipos de eventos,
              sempre com muito carinho e atenção aos detalhes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                    />
                  </svg>
                ),
                title: "Festas Infantis",
                description:
                  "Decorações temáticas que fazem os olhinhos das crianças brilharem de alegria.",
                features: [
                  "Temas personalizados",
                  "Cenários interativos",
                  "Mesa do bolo especial",
                ],
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                ),
                title: "Casamentos",
                description:
                  "Criamos o ambiente perfeito para o dia mais especial da sua vida.",
                features: [
                  "Decoração cerimônia",
                  "Festa de recepção",
                  "Arranjos florais",
                ],
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-6.364 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                    />
                  </svg>
                ),
                title: "Aniversários",
                description:
                  "Celebre mais um ano de vida com uma decoração única e especial.",
                features: [
                  "Temas adultos",
                  "Decoração elegante",
                  "Ambientação completa",
                ],
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                ),
                title: "Eventos Corporativos",
                description:
                  "Decoração profissional para seus eventos empresariais.",
                features: [
                  "Identidade visual",
                  "Decoração sóbria",
                  "Ambientes corporativos",
                ],
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10m6-10v10m-6-4h6"
                    />
                  </svg>
                ),
                title: "Batizados",
                description:
                  "Momentos sagrados merecem uma decoração delicada e especial.",
                features: [
                  "Decoração angelical",
                  "Cores suaves",
                  "Ambiente acolhedor",
                ],
              },
              {
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v13m0-13V6a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10m6-10v10m-6-4h6"
                    />
                  </svg>
                ),
                title: "Eventos Especiais",
                description: "Formaturas, chás de bebê, noivados e muito mais.",
                features: [
                  "Temas variados",
                  "Decoração personalizada",
                  "Atenção aos detalhes",
                ],
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="text-indigo-700 mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 text-pretty">
                  {service.description}
                </p>
                <ul className="space-y-1">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-gray-600 flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 bg-indigo-700 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nosso Portfólio
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-pretty">
              Veja alguns dos nossos trabalhos mais recentes e se inspire para
              sua próxima festa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Revelação",
                category: "Revelação",
                image: "/DSC_7018.jpg",
              },
              {
                title: "Aniversário 18 anos",
                category: "Aniversário",
                image: "/DSC_4492.jpg",
              },
              {
                title: "Casamento",
                category: "Casamento",
                image: "/DSC_8010.jpg",
              },
              {
                title: "Casamento",
                category: "Casamento",
                image: "/DSC_8393.jpg",
              },
              {
                title: "Revelação Infantil",
                category: "Infantil",
                image: "/DSC_8456.jpg",
              },
              {
                title: "Aniversario",
                category: "Aniversario Infantil",
                image: "/DSC_9783.jpg",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg"
              >
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full mb-2 inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="border border-indigo-600 text-indigo-600 px-8 py-3 rounded-md hover:bg-indigo-50 transition-colors">
              Ver Mais Trabalhos
            </button>
          </div>
        </div>
      </section>

      {/* Kits Section */}
      <section id="kits" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Kits de Festa
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-pretty">
              Pacotes completos com tudo que você precisa para uma festa
              perfeita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Kit Básico",
                price: "R$ 199",
                features: [
                  "Mesa do bolo decorada",
                  "Painel de fundo",
                  "10 balões temáticos",
                  "Toalha personalizada",
                  "Decoração de mesa",
                ],
              },
              {
                name: "Kit Completo",
                price: "R$ 399",
                features: [
                  "Tudo do Kit Básico",
                  "Cenário temático",
                  "30 balões variados",
                  "Decoração das mesas",
                  "Arranjos de mesa",
                ],
                popular: true,
              },
              {
                name: "Kit Premium",
                price: "R$ 799",
                features: [
                  "Tudo do Kit Completo",
                  "Decoração completa do ambiente",
                  "Iluminação especial",
                  "Personagens temáticos",
                  "Montagem e desmontagem",
                ],
              },
            ].map((kit, index) => (
              <div
                key={index}
                className={`relative bg-white border rounded-lg p-6 ${
                  kit.popular
                    ? "border-indigo-600 shadow-lg"
                    : "border-gray-200"
                }`}
              >
                {kit.popular && (
                  <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-indigo-600 text-white text-sm px-3 py-1 rounded-full">
                    Mais Popular
                  </span>
                )}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {kit.name}
                  </h3>
                  <div className="text-3xl font-bold text-indigo-600 mb-6">
                    {kit.price}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {kit.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-gray-600 flex items-center gap-2"
                      >
                        <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`w-full py-3 px-6 rounded-md transition-colors ${
                      kit.popular
                        ? "bg-indigo-600 text-white hover:bg-indigo-300"
                        : "border border-indigo-600 text-indigo-600 hover:bg-indigo-200"
                    }`}
                  >
                    Escolher Kit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Entre em Contato
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-pretty">
              Vamos conversar sobre sua festa dos sonhos. Entre em contato
              conosco!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Solicite seu Orçamento
              </h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Nome
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-500"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Tipo de Evento
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                    <option>Selecione o tipo de evento</option>
                    <option>Festa Infantil</option>
                    <option>Aniversário</option>
                    <option>Casamento</option>
                    <option>Batizado</option>
                    <option>Evento Corporativo</option>
                    <option>Outro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-950 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Conte-nos mais sobre sua festa..."
                  ></textarea>
                </div>
                <button className="w-full bg-indigo-600 text-white py-3 px-6 rounded-md hover:bg-indigo-800 transition-colors flex items-center justify-center gap-2">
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
                  Enviar Mensagem
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                  Informações de Contato
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="h-6 w-6 text-indigo-600"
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
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Telefone</p>
                      <p className="text-gray-600">(62) 98137-3529</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="h-6 w-6 text-indigo-600"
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
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Email</p>
                      <p className="text-gray-600">
                        anadecor.financeiro@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="h-6 w-6 text-indigo-600"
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
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Localização</p>
                      <p className="text-gray-600">
                        Abadinia, GO
                        <br />
                        Atendemos toda a região metropolitana
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-200 p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Horário de Atendimento
                </h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Segunda a Sexta: 9h às 18h</p>
                  <p>Sábado: 9h às 14h</p>
                  <p>Domingo: Fechado</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
