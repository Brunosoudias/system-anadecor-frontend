"use client"

import { useState } from "react"
import {
  Home,
  FileText,
  Package,
  Warehouse,
  Settings,
  TrendingUp,
  DollarSign,
  Users,
  ShoppingCart,
  BarChart3,
  Plus,
  Search,
  Filter,
} from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("inicio")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <BarChart3 className="h-4 w-4 text-white" />
              </div>
              <a href="/home">
              <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
              </a>
            </div>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Settings className="h-4 w-4 mr-2" />
              Configurações
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-white min-h-[calc(100vh-4rem)] shadow-sm">
          <nav className="p-4 space-y-2">
            <button
              className={`w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "inicio" ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab("inicio")}
            >
              <Home className="h-4 w-4 mr-2" />
              Início
            </button>
            <button
              className={`w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "orcamentos" ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab("orcamentos")}
            >
              <FileText className="h-4 w-4 mr-2" />
              Orçamentos
            </button>
            <button
              className={`w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "kits" ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab("kits")}
            >
              <Package className="h-4 w-4 mr-2" />
              Kits
            </button>
            <button
              className={`w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "inventarios" ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab("inventarios")}
            >
              <Warehouse className="h-4 w-4 mr-2" />
              Inventários
            </button>
            <button
              className={`w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "painel-adm" ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab("painel-adm")}
            >
              <Settings className="h-4 w-4 mr-2" />
              Painel ADM
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Início */}
          {activeTab === "inicio" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo ao Dashboard</h2>
                <p className="text-gray-600">Visão geral do seu negócio</p>
              </div>

              {/* KPIs */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-600">Receita Total</h3>
                    <DollarSign className="h-4 w-4 text-gray-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">R$ 45.231,89</div>
                  <p className="text-xs text-gray-600 mt-1">
                    <span className="text-indigo-600">+20.1%</span> em relação ao mês passado
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-600">Orçamentos</h3>
                    <FileText className="h-4 w-4 text-gray-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">+2350</div>
                  <p className="text-xs text-gray-600 mt-1">
                    <span className="text-indigo-600">+180.1%</span> em relação ao mês passado
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-600">Vendas</h3>
                    <ShoppingCart className="h-4 w-4 text-gray-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">+12,234</div>
                  <p className="text-xs text-gray-600 mt-1">
                    <span className="text-indigo-600">+19%</span> em relação ao mês passado
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-600">Usuários Ativos</h3>
                    <Users className="h-4 w-4 text-gray-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">+573</div>
                  <p className="text-xs text-gray-600 mt-1">
                    <span className="text-indigo-600">+201</span> desde a última hora
                  </p>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Atividade Recente</h3>
                    <p className="text-sm text-gray-600">Últimas ações no sistema</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Novo orçamento criado</p>
                        <p className="text-xs text-gray-500">há 2 minutos</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Kit atualizado no inventário</p>
                        <p className="text-xs text-gray-500">há 5 minutos</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Relatório mensal gerado</p>
                        <p className="text-xs text-gray-500">há 1 hora</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Status do Sistema</h3>
                    <p className="text-sm text-gray-600">Monitoramento em tempo real</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Servidor</span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        Online
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Banco de Dados</span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        Conectado
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">API</span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Manutenção
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Orçamentos */}
          {activeTab === "orcamentos" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Orçamentos</h2>
                  <p className="text-gray-600">Gerencie todos os orçamentos</p>
                </div>
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Orçamento
                </button>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Buscar orçamentos..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtros
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">Lista de Orçamentos</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {[
                      {
                        id: "#001",
                        cliente: "João Silva",
                        valor: "R$ 2.500,00",
                        status: "Pendente",
                        data: "15/12/2024",
                      },
                      {
                        id: "#002",
                        cliente: "Maria Santos",
                        valor: "R$ 1.800,00",
                        status: "Aprovado",
                        data: "14/12/2024",
                      },
                      {
                        id: "#003",
                        cliente: "Pedro Costa",
                        valor: "R$ 3.200,00",
                        status: "Em Análise",
                        data: "13/12/2024",
                      },
                    ].map((orcamento) => (
                      <div
                        key={orcamento.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center space-x-4">
                          <div>
                            <p className="font-medium text-gray-900">{orcamento.id}</p>
                            <p className="text-sm text-gray-600">{orcamento.cliente}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="font-medium text-gray-900">{orcamento.valor}</p>
                            <p className="text-sm text-gray-600">{orcamento.data}</p>
                          </div>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              orcamento.status === "Aprovado"
                                ? "bg-indigo-100 text-indigo-800"
                                : orcamento.status === "Pendente"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {orcamento.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Kits */}
          {activeTab === "kits" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Kits</h2>
                  <p className="text-gray-600">Gerencie seus kits de produtos</p>
                </div>
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Kit
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { nome: "Kit Básico", produtos: 5, preco: "R$ 299,00", status: "Ativo" },
                  { nome: "Kit Premium", produtos: 8, preco: "R$ 599,00", status: "Ativo" },
                  { nome: "Kit Empresarial", produtos: 12, preco: "R$ 999,00", status: "Inativo" },
                ].map((kit, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{kit.nome}</h3>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          kit.status === "Ativo" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {kit.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{kit.produtos} produtos inclusos</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-blue-600">{kit.preco}</span>
                      <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
                        Editar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Inventários */}
          {activeTab === "inventarios" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Inventários</h2>
                  <p className="text-gray-600">Controle de estoque e produtos</p>
                </div>
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Produto
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Total de Produtos</h3>
                  <div className="text-2xl font-bold text-gray-900">1,234</div>
                  <p className="text-xs text-gray-600 mt-1">+12% este mês</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Estoque Baixo</h3>
                  <div className="text-2xl font-bold text-red-600">23</div>
                  <p className="text-xs text-gray-600 mt-1">Requer atenção</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Valor Total</h3>
                  <div className="text-2xl font-bold text-gray-900">R$ 89.432</div>
                  <p className="text-xs text-gray-600 mt-1">Em estoque</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">Produtos em Estoque</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {[
                      { nome: "Produto A", categoria: "Eletrônicos", estoque: 45, preco: "R$ 299,00" },
                      { nome: "Produto B", categoria: "Acessórios", estoque: 12, preco: "R$ 89,00" },
                      { nome: "Produto C", categoria: "Ferramentas", estoque: 3, preco: "R$ 159,00" },
                    ].map((produto, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div>
                          <p className="font-medium text-gray-900">{produto.nome}</p>
                          <p className="text-sm text-gray-600">{produto.categoria}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="font-medium text-gray-900">{produto.preco}</p>
                            <p className={`text-sm ${produto.estoque < 10 ? "text-red-600" : "text-gray-600"}`}>
                              {produto.estoque} unidades
                            </p>
                          </div>
                          <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
                            Editar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Painel ADM */}
          {activeTab === "painel-adm" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Painel Administrativo</h2>
                <p className="text-gray-600">Configurações e relatórios do sistema</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Configurações do Sistema</h3>
                    <p className="text-sm text-gray-600">Gerencie as configurações gerais</p>
                  </div>
                  <div className="space-y-3">
                    <button className="w-full flex items-center px-4 py-3 border border-indigo-200 rounded-md text-indigo-700 hover:bg-indigo-50 transition-colors">
                      <Settings className="h-4 w-4 mr-3" />
                      Configurações Gerais
                    </button>
                    <button className="w-full flex items-center px-4 py-3 border border-indigo-200 rounded-md text-indigo-700 hover:bg-indigo-50 transition-colors">
                      <Users className="h-4 w-4 mr-3" />
                      Gerenciar Usuários
                    </button>
                    <button className="w-full flex items-center px-4 py-3 border border-indigo-200 rounded-md text-indigo-700 hover:bg-indigo-50 transition-colors">
                      <FileText className="h-4 w-4 mr-3" />
                      Backup de Dados
                    </button>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-indigo-900">Relatórios</h3>
                    <p className="text-sm text-indigo-600">Gere relatórios detalhados</p>
                  </div>
                  <div className="space-y-3">
                    <button className="w-full flex items-center px-4 py-3 border border-indigo-200 rounded-md text-indigo-700 hover:bg-indigo-50 transition-colors">
                      <TrendingUp className="h-4 w-4 mr-3" />
                      Relatório de Vendas
                    </button>
                    <button className="w-full flex items-center px-4 py-3 border border-indigo-200 rounded-md text-indigo-700 hover:bg-indigo-50 transition-colors">
                      <BarChart3 className="h-4 w-4 mr-3" />
                      Análise de Performance
                    </button>
                    <button className="w-full flex items-center px-4 py-3 border border-indigo-200 rounded-md text-indigo-700 hover:bg-indigo-50 transition-colors">
                      <DollarSign className="h-4 w-4 mr-3" />
                      Relatório Financeiro
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Logs do Sistema</h3>
                  <p className="text-sm text-gray-600">Últimas atividades administrativas</p>
                </div>
                <div className="space-y-3">
                  {[
                    { acao: "Backup realizado com sucesso", usuario: "Sistema", tempo: "2 horas atrás" },
                    { acao: "Usuário admin fez login", usuario: "admin@empresa.com", tempo: "3 horas atrás" },
                    { acao: "Configuração de email atualizada", usuario: "admin@empresa.com", tempo: "1 dia atrás" },
                  ].map((log, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{log.acao}</p>
                        <p className="text-xs text-gray-600">{log.usuario}</p>
                      </div>
                      <span className="text-xs text-gray-500">{log.tempo}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
