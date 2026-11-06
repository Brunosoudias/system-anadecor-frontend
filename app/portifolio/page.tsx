"use client";

import { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SectionHeading from "../components/ui/SectionHeading";

const portfolioItems = [
  { title: "Revelação", category: "Revelação", image: "/DSC_7018.jpg" },
  { title: "Aniversário 18 anos", category: "Aniversário", image: "/DSC_4492.jpg" },
  { title: "Casamento", category: "Casamento", image: "/DSC_8010.jpg" },
  { title: "Casamento", category: "Casamento", image: "/DSC_8393.jpg" },
  { title: "Revelação Infantil", category: "Infantil", image: "/DSC_8456.jpg" },
  { title: "Aniversario", category: "Aniversario Infantil", image: "/DSC_9783.jpg" },
];

const categories = ["Todos", ...Array.from(new Set(portfolioItems.map((item) => item.category)))];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredItems = useMemo(
    () =>
      activeCategory === "Todos"
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <>
      <Header />
      <div className="bg-cream-200 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            kicker="Nossos trabalhos"
            title="Portfólio Completo"
            description="Uma seleção de eventos que decoramos com muito carinho e atenção aos detalhes."
          />

          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "border-ink-900 bg-ink-900 text-cream-200"
                    : "border-ink-900/15 text-ink-600 hover:border-gold-500 hover:text-gold-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/0 to-ink-900/0 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="absolute bottom-4 left-4 text-cream-200">
                    <span className="mb-2 inline-block rounded-full bg-gold-500/90 px-3 py-1 text-xs font-medium text-ink-900">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg font-semibold">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
