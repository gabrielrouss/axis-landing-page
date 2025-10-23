"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  ShoppingCart,
  Monitor,
  CreditCard,
  Users,
  Building,
  Stethoscope,
  Scale,
  Package,
  Repeat,
  Smartphone,
  TrendingUp,
} from "lucide-react";

const CompaniesSection = () => {
  const companyTypes = [
    {
      icon: Briefcase,
      title: "Empresas de Serviços",
      description: "Consultorias, escritórios de advocacia, clínicas",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      useCases: [
        "Cobrança de honorários e consultas",
        "Gestão de contratos mensais",
        "Follow-up automático de pagamentos",
        "Relatórios para clientes",
      ],
      examples: [
        { icon: Scale, name: "Escritórios de Advocacia" },
        { icon: Stethoscope, name: "Clínicas e Consultórios" },
        { icon: Users, name: "Consultorias" },
        { icon: Building, name: "Empresas de Contabilidade" },
      ],
    },
    {
      icon: ShoppingCart,
      title: "E-commerce e Varejo",
      description: "Gestão de vendas parceladas e recuperação de carrinho",
      color: "text-green-600",
      bgColor: "bg-green-50",
      useCases: [
        "Gestão de vendas parceladas",
        "Recuperação de carrinho abandonado",
        "Cobrança de pedidos pendentes",
        "Automação de follow-up pós-venda",
      ],
      examples: [
        { icon: Package, name: "Lojas Online" },
        { icon: Building, name: "Varejo Físico" },
        { icon: Repeat, name: "Marketplaces" },
        { icon: Users, name: "Dropshipping" },
      ],
    },
    {
      icon: Monitor,
      title: "Empresas SaaS",
      description: "Cobrança de assinaturas mensais e renovações",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      useCases: [
        "Cobrança de assinaturas mensais",
        "Gestão de upgrades e downgrades",
        "Renovação automática de contratos",
        "Recuperação de churn",
      ],
      examples: [
        { icon: Smartphone, name: "Apps e Softwares" },
        { icon: Monitor, name: "Plataformas Web" },
        { icon: Building, name: "Sistemas Empresariais" },
        { icon: Users, name: "Ferramentas de Produtividade" },
      ],
    },
    {
      icon: CreditCard,
      title: "Fintechs e Financeiras",
      description: "Gestão de empréstimos e recuperação de crédito",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      useCases: [
        "Gestão de empréstimos e financiamentos",
        "Cobrança de parcelas",
        "Recuperação de crédito",
        "Negociação automática",
      ],
      examples: [
        { icon: CreditCard, name: "Cartões de Crédito" },
        { icon: TrendingUp, name: "Investimentos" },
        { icon: Building, name: "Bancos Digitais" },
        { icon: Users, name: "Crédito Pessoal" },
      ],
    },
  ];

  return (
    <section id="companies" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-navy/10 text-axis-navy">
            Para Que Tipo de Empresa
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-axis-navy mb-6">
            Soluções Personalizadas para Cada Segmento
          </h2>
          <p className="text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            O AXIS se adapta perfeitamente às necessidades específicas do seu tipo de negócio, oferecendo
            funcionalidades otimizadas para cada segmento.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {companyTypes.map((company, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card className="p-8 h-full hover:shadow-2xl transition-all duration-500 group border-2 border-transparent hover:border-axis-blue/20">
                <div className="flex items-start space-x-4 mb-6">
                  <div
                    className={`w-16 h-16 ${company.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <company.icon className={`w-8 h-8 ${company.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-axis-navy mb-3 group-hover:text-axis-blue transition-colors duration-300">
                      {company.title}
                    </h3>
                    <p className="text-axis-gray text-lg leading-relaxed">{company.description}</p>
                  </div>
                </div>

                {/* Use Cases */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-axis-navy mb-4">Casos de Uso:</h4>
                  <div className="space-y-3">
                    {company.useCases.map((useCase, useCaseIndex) => (
                      <motion.div
                        key={useCaseIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.2 + useCaseIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                      >
                        <div className={`w-2 h-2 ${company.color.replace("text-", "bg-")} rounded-full shrink-0`} />
                        <span className="text-axis-gray font-medium">{useCase}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Examples */}
                <div>
                  <h4 className="text-lg font-semibold text-axis-navy mb-4">Exemplos de Empresas:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {company.examples.map((example, exampleIndex) => (
                      <motion.div
                        key={exampleIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.2 + exampleIndex * 0.1 }}
                        viewport={{ once: true }}
                        className={`flex items-center space-x-2 p-3 ${company.bgColor} rounded-lg hover:scale-105 transition-transform duration-200`}
                      >
                        <example.icon className={`w-4 h-4 ${company.color} shrink-0`} />
                        <span className="text-sm font-medium text-axis-navy">{example.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="axis-gradient rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Não Encontrou Seu Segmento?</h3>
            <p className="text-xl text-white/90 mb-6">
              O AXIS é flexível e se adapta a qualquer tipo de negócio que precise automatizar cobranças. Entre em
              contato e vamos criar uma solução personalizada.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {[
                { number: "50+", label: "Segmentos Atendidos" },
                { number: "1000+", label: "Empresas Ativas" },
                { number: "24h", label: "Implementação Rápida" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompaniesSection;
