"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Clock, Heart, BarChart3, DollarSign, Target, Smile, Eye } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Aumento de Receita",
      color: "text-green-600",
      bgColor: "bg-green-50",
      items: [
        { stat: "25%", description: "mais recebimentos com cobrança inteligente" },
        { stat: "40%", description: "menos inadimplência com follow-up automático" },
        { stat: "100%", description: "dinheiro no caixa mais rapidamente" },
      ],
    },
    {
      icon: Clock,
      title: "Economia de Tempo",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      items: [
        { stat: "80%", description: "menos trabalho manual de cobrança" },
        { stat: "24/7", description: "automação completa do processo" },
        { stat: "100%", description: "foco no que importa: vender e crescer" },
      ],
    },
    {
      icon: Heart,
      title: "Redução de Estresse",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      items: [
        { stat: "0", description: "ligações constrangedoras necessárias" },
        { stat: "100%", description: "processo profissional e respeitoso" },
        { stat: "∞", description: "controle total sobre a situação" },
      ],
    },
    {
      icon: BarChart3,
      title: "Controle Total",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      items: [
        { stat: "360°", description: "visibilidade completa de todos os recebimentos" },
        { stat: "100%", description: "relatórios detalhados para tomada de decisão" },
        { stat: "∞", description: "histórico completo para auditoria" },
      ],
    },
  ];

  const mainStats = [
    {
      icon: DollarSign,
      number: "25%",
      label: "Mais Recebimentos",
      description: "Aumento médio na taxa de recebimento dos nossos clientes",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Target,
      number: "40%",
      label: "Menos Inadimplência",
      description: "Redução na taxa de inadimplência com automação inteligente",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Smile,
      number: "80%",
      label: "Menos Trabalho Manual",
      description: "Eliminação do trabalho repetitivo de cobrança",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Eye,
      number: "100%",
      label: "Visibilidade Total",
      description: "Controle completo sobre toda sua operação financeira",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <section id="benefits" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-green/10 text-axis-green">
            Benefícios Reais
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-axis-navy mb-6">Resultados que Transformam sua Empresa</h2>
          <p className="text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            Veja os benefícios reais que nossos clientes experimentam todos os dias com a automação inteligente do AXIS.
          </p>
        </motion.div>

        {/* Main Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {mainStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-axis-blue/20">
                <div
                  className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="text-4xl font-bold text-axis-navy mb-2 group-hover:text-axis-blue transition-colors duration-300">
                  {stat.number}
                </div>
                <h3 className="text-xl font-semibold text-axis-navy mb-3">{stat.label}</h3>
                <p className="text-axis-gray leading-relaxed">{stat.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Detailed Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card className="p-8 h-full hover:shadow-2xl transition-all duration-500 group border-2 border-transparent hover:border-axis-blue/20">
                <div className="flex items-center space-x-4 mb-6">
                  <div
                    className={`w-16 h-16 ${benefit.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-axis-navy group-hover:text-axis-blue transition-colors duration-300">
                    {benefit.title}
                  </h3>
                </div>

                <div className="space-y-6">
                  {benefit.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.2 + itemIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="text-3xl font-bold text-axis-blue min-w-[60px]">{item.stat}</div>
                      <div className="text-axis-gray font-medium leading-relaxed">{item.description}</div>
                    </motion.div>
                  ))}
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
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto border-2 border-axis-green/20">
            <h3 className="text-3xl font-bold text-axis-navy mb-4">ROI Comprovado em 3 Meses</h3>
            <p className="text-xl text-axis-gray mb-6">
              Nossos clientes recuperam o investimento em até 3 meses e continuam economizando tempo e aumentando
              receita mês após mês.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { period: "1º Mês", result: "Setup e Primeiros Resultados" },
                { period: "2º Mês", result: "Otimização e Melhorias" },
                { period: "3º Mês", result: "ROI Completo Atingido" },
              ].map((timeline, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center p-4 rounded-lg bg-axis-green/5"
                >
                  <div className="text-2xl font-bold text-axis-green mb-2">{timeline.period}</div>
                  <div className="text-axis-gray">{timeline.result}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;
