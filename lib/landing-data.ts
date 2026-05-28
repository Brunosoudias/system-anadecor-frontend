import { Cake, Heart, PartyPopper, type LucideIcon } from "lucide-react";

export type ServiceItem = {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
};

export type ProcessStep = {
  title: string;
  description: string;
  filled?: boolean;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export const SERVICES: ServiceItem[] = [
  {
    title: "Casamentos",
    description:
      "Criamos ambientes românticos e sofisticados que refletem a história do casal, do altar à recepção.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    icon: Heart,
  },
  {
    title: "Festas Infantis",
    description:
      "Decorações temáticas cheias de magia, com cenários que encantam crianças e adultos.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    icon: PartyPopper,
  },
  {
    title: "Aniversários",
    description:
      "Celebrações personalizadas com elegância e criatividade para todas as idades.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
    icon: Cake,
  },
];

export const GALLERY_IMAGES = {
  large:
    "https://images.unsplash.com/photo-1478146896981-b573fe065b92?w=900&q=80",
  small: [
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80",
    "https://images.unsplash.com/photo-1465495976277-4037a8e0e7c3?w=600&q=80",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
  ],
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Consulta",
    description: "Entendemos sua visão, estilo e expectativas para o evento.",
    filled: true,
  },
  {
    title: "Proposta",
    description: "Apresentamos conceito visual, materiais e investimento.",
    filled: false,
  },
  {
    title: "Planejamento",
    description: "Definimos cada detalhe com curadoria e cronograma.",
    filled: true,
  },
  {
    title: "Montagem",
    description: "Nossa equipe transforma o espaço com precisão e cuidado.",
    filled: false,
  },
  {
    title: "Celebração",
    description: "Seu evento acontece com a magia que você sonhou.",
    filled: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Mariana Silva",
    role: "Noiva",
    quote:
      "A AnaDecor transformou nosso casamento em um conto de fadas. Cada detalhe foi pensado com carinho e elegância.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
  },
  {
    name: "Carlos Mendes",
    role: "Pai de festa infantil",
    quote:
      "A festa da minha filha superou todas as expectativas. O cenário era mágico e as crianças amaram cada canto.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
  },
  {
    name: "Patricia Lima",
    role: "Aniversariante",
    quote:
      "Profissionalismo impecável do início ao fim. Recebi elogios de todos os convidados pela decoração.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
  },
];

export const EVENT_TYPES = [
  "Casamento",
  "Festa Infantil",
  "Aniversário",
  "Batizado",
  "Evento Corporativo",
  "Outro",
];

export const ABOUT_TEXT =
  "Há mais de 10 anos transformando momentos especiais em experiências inesquecíveis. Com curadoria exclusiva e atenção a cada detalhe, a AnaDecor cria ambientes que contam histórias e emocionam.";

export const FOOTER_NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Orçamento", href: "#orcamento" },
];
