"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Layout,
  MessageSquare,
  CreditCard,
  BarChart3,
  Eye,
  CheckCircle,
  Clock,
  History,
  Smartphone,
  Mail,
  MessageCircle,
  Zap,
  QrCode,
  FileText,
  RefreshCw,
  PieChart,
  TrendingUp,
  AlertTriangle,
  FileBarChart,
} from "lucide-react";

const SolutionSection = () => {
  const features = [
    {
      icon: Layout,
      title: "Organização Visual Inteligente",
      description: "Todas suas cobranças organizadas em um painel visual claro e intuitivo",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      items: [
        { icon: Eye, text: "Todas suas cobranças ficam organizadas em um painel visual" },
        { icon: CheckCircle, text: "Status claro de cada cliente: em dia, atrasado, pago" },
        { icon: Clock, text: "Próximos vencimentos sempre visíveis" },
        { icon: History, text: "Histórico completo de cada cobrança" },
      ],
    },
    {
      icon: MessageSquare,
      title: "Cobrança Automática Multicanal",
      description: "Automatize cobranças via WhatsApp, e-mail e SMS no horário ideal",
      color: "text-green-600",
      bgColor: "bg-green-50",
      items: [
        { icon: Smartphone, text: "WhatsApp: Mensagens automáticas para clientes" },
        { icon: Mail, text: "E-mail: Lembretes personalizados e profissionais" },
        { icon: MessageCircle, text: "SMS: Avisos urgentes para cobranças atrasadas" },
        { icon: Zap, text: "Horário comercial: Respeita os melhores horários para contato" },
      ],
    },
    {
      icon: CreditCard,
      title: "Integração Bancária Completa",
      description: "PIX automático, boletos e reconciliação de pagamentos em tempo real",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      items: [
        { icon: QrCode, text: "PIX automático: Gera e envia códigos instantaneamente" },
        { icon: FileText, text: "Boleto bancário: Criação e envio automático" },
        { icon: RefreshCw, text: "Reconciliação: Confirma pagamentos automaticamente" },
        { icon: PieChart, text: "Relatórios: Controle total de entradas e saídas" },
      ],
    },
    {
      icon: BarChart3,
      title: "Dashboard Executivo",
      description: "Visão completa da saúde financeira com relatórios e alertas inteligentes",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      items: [
        { icon: TrendingUp, text: "Visão geral da saúde financeira da empresa" },
        { icon: BarChart3, text: "Gráficos de recebimentos e inadimplência" },
        { icon: AlertTriangle, text: "Alertas para situações que precisam de atenção" },
        { icon: FileBarChart, text: "Relatórios para apresentar aos sócios" },
      ],
    },
  ];

  return (
    <section id="solution" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-blue/10 text-axis-blue">
            Como o AXIS Funciona
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-axis-navy mb-6">4 Pilares da Cobrança Inteligente</h2>
          <p className="text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            Nossa plataforma combina tecnologia avançada com simplicidade de uso, oferecendo uma solução completa para
            suas cobranças.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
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
                    className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-axis-navy mb-3 group-hover:text-axis-blue transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-axis-gray text-lg leading-relaxed">{feature.description}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {feature.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.2 + itemIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div
                        className={`w-8 h-8 ${feature.bgColor} rounded-lg flex items-center justify-center shrink-0`}
                      >
                        <item.icon className={`w-4 h-4 ${feature.color}`} />
                      </div>
                      <span className="text-axis-gray font-medium">{item.text}</span>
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
          <div className="axis-gradient rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Tudo Integrado em Uma Única Plataforma</h3>
            <p className="text-xl text-white/90 mb-6">
              Não perca mais tempo alternando entre diferentes sistemas. O AXIS centraliza toda sua operação de cobrança
              em um só lugar.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {[
                { number: "24/7", label: "Funcionamento Automático" },
                { number: "100%", label: "Integração Bancária" },
                { number: "3min", label: "Setup Inicial" },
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

export default SolutionSection;
