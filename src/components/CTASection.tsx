"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Clock, Shield, Zap, Phone, Mail, Calendar, Gift } from "lucide-react";

const CTASection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission
    alert("Obrigado pelo interesse! Em breve entraremos em contato.");
  };

  const benefits = [
    { icon: Gift, text: "Teste Grátis por 30 Dias" },
    { icon: CheckCircle, text: "Sem compromisso ou cartão de crédito" },
    { icon: Zap, text: "Setup em 24 horas" },
    { icon: Shield, text: "Suporte dedicado durante todo o período" },
  ];

  const steps = [
    {
      number: "1",
      title: "Agende uma Demonstração",
      description: "15 minutos para mostrar como funciona",
      icon: Calendar,
    },
    {
      number: "2",
      title: "Análise Gratuita",
      description: "Análise da sua situação atual",
      icon: CheckCircle,
    },
    {
      number: "3",
      title: "Implementação",
      description: "Setup completo em 24 horas",
      icon: Zap,
    },
  ];

  return (
    <section id="cta" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-blue/10 text-axis-blue">Comece Hoje Mesmo</Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-axis-navy mb-6">
            Pare de Perder Dinheiro com <span className="axis-gradient-text">Cobranças Ineficientes</span>
          </h2>
          <p className="text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            O AXIS garante que cada real seja recebido no prazo, automaticamente. Transforme sua operação financeira
            hoje mesmo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 shadow-2xl border-2 border-axis-blue/20">
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-axis-navy mb-4">Agende sua Demonstração Gratuita</h3>
                <p className="text-axis-gray text-lg">
                  Veja como o AXIS pode transformar sua cobrança em apenas 15 minutos.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-axis-navy mb-2">Nome Completo *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-axis-blue focus:border-transparent transition-all duration-200"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-axis-navy mb-2">E-mail Corporativo *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-axis-blue focus:border-transparent transition-all duration-200"
                    placeholder="seu@empresa.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-axis-navy mb-2">Empresa *</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-axis-blue focus:border-transparent transition-all duration-200"
                    placeholder="Nome da sua empresa"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-axis-navy mb-2">Telefone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-axis-blue focus:border-transparent transition-all duration-200"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full axis-gradient text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 py-4 text-lg font-semibold"
                >
                  Agendar Demonstração Gratuita
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3"
                    >
                      <benefit.icon className="w-5 h-5 text-axis-green shrink-0" />
                      <span className="text-sm text-axis-gray font-medium">{benefit.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Process Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-axis-navy mb-6">Como Funciona o Processo</h3>
              <p className="text-axis-gray text-lg mb-8">
                Em apenas 3 passos simples, você terá o AXIS funcionando na sua empresa:
              </p>
            </div>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 axis-gradient rounded-full flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-lg">{step.number}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-axis-navy mb-2">{step.title}</h4>
                    <p className="text-axis-gray">{step.description}</p>
                  </div>
                  <step.icon className="w-8 h-8 text-axis-blue shrink-0" />
                </motion.div>
              ))}
            </div>

            {/* Contact Options */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-axis-navy rounded-xl p-6 text-white"
            >
              <h4 className="text-xl font-bold mb-4">Prefere Falar Diretamente?</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-axis-green" />
                  <span>(11) 9999-9999</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-axis-green" />
                  <span>contato@axis.com.br</span>
                </div>
              </div>
              <p className="text-white/80 text-sm mt-4">Atendimento de segunda a sexta, das 9h às 18h</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="axis-gradient rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">O Futuro da Cobrança Inteligente Começa Aqui</h3>
            <p className="text-xl text-white/90 mb-6">
              Seja um dos primeiros a transformar sua operação financeira com o AXIS. Não deixe para amanhã o que pode
              resolver hoje.
            </p>
            <div className="flex items-center justify-center space-x-2 text-lg">
              <Clock className="w-6 h-6" />
              <span>Vagas limitadas para demonstração gratuita</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
