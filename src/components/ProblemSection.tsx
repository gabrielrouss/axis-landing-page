"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { AlertCircle, Clock, DollarSign, Frown, BarChart3 } from "lucide-react";

const ProblemSection = () => {
  const problems = [
    {
      icon: AlertCircle,
      title: 'Clientes que "esquecem" de pagar',
      description: "Você perde tempo e dinheiro com clientes que sempre têm uma desculpa para não pagar em dia.",
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      icon: Clock,
      title: "Horas perdidas ligando e enviando e-mails",
      description: "Sua equipe gasta horas preciosas fazendo cobranças manuais que poderiam ser automatizadas.",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      icon: DollarSign,
      title: 'Dinheiro "preso" em contas a receber',
      description: "Seu fluxo de caixa sofre com pagamentos atrasados que afetam toda a operação da empresa.",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      icon: Frown,
      title: "Estresse constante com inadimplência",
      description: "A preocupação com cobranças tira seu foco do que realmente importa: fazer a empresa crescer.",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: BarChart3,
      title: "Falta de controle sobre quem deve o quê",
      description: "Sem visibilidade clara, você não sabe exatamente a situação financeira real da empresa.",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-axis-navy mb-6">Você já passou por isso?</h2>
          <p className="text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            Sabemos exatamente os problemas que você enfrenta todos os dias. Estes são os principais desafios que nossos
            clientes tinham antes do AXIS:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="h-full"
            >
              <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-l-4 border-l-transparent hover:border-l-axis-blue group">
                <div
                  className={`w-16 h-16 ${problem.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <problem.icon className={`w-8 h-8 ${problem.color}`} />
                </div>

                <h3 className="text-xl font-semibold text-axis-navy mb-4 group-hover:text-axis-blue transition-colors duration-300">
                  {problem.title}
                </h3>

                <p className="text-axis-gray leading-relaxed">{problem.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto border-2 border-axis-blue/20">
            <h3 className="text-3xl font-bold axis-gradient-text mb-4">
              O AXIS resolve tudo isso de uma vez por todas.
            </h3>
            <p className="text-xl text-axis-gray">
              Nossa plataforma elimina todos esses problemas com automação inteligente, deixando você livre para focar
              no crescimento da sua empresa.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
