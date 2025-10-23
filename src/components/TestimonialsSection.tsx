"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote:
        "O AXIS transformou nossa cobrança. Antes perdíamos 3 horas por dia ligando para clientes. Agora é tudo automático e nossa inadimplência caiu 50%!",
      author: "Maria Silva",
      position: "Diretora Financeira",
      company: "TechConsult",
      rating: 5,
      results: [
        { metric: "50%", description: "Redução na inadimplência" },
        { metric: "3h/dia", description: "Tempo economizado" },
        { metric: "25%", description: "Aumento nos recebimentos" },
      ],
    },
    {
      quote:
        "Finalmente conseguimos ter controle total sobre nossos recebimentos. O dashboard é incrível e nos dá visibilidade completa da situação financeira.",
      author: "João Santos",
      position: "CEO",
      company: "InnovaTech",
      rating: 5,
      results: [
        { metric: "100%", description: "Visibilidade dos recebimentos" },
        { metric: "30%", description: "Melhoria no fluxo de caixa" },
        { metric: "2min", description: "Para gerar relatórios" },
      ],
    },
    {
      quote:
        "A integração com PIX e boleto é perfeita. Nossos clientes adoram a facilidade e nós adoramos a automação!",
      author: "Ana Costa",
      position: "Gerente Comercial",
      company: "E-commerce Plus",
      rating: 5,
      results: [
        { metric: "80%", description: "Pagamentos via PIX" },
        { metric: "60%", description: "Redução no tempo de cobrança" },
        { metric: "95%", description: "Satisfação dos clientes" },
      ],
    },
    {
      quote:
        "Implementamos o AXIS em nossa fintech e os resultados foram imediatos. A recuperação de crédito melhorou drasticamente.",
      author: "Carlos Mendes",
      position: "Diretor de Operações",
      company: "FinanceFlow",
      rating: 5,
      results: [
        { metric: "70%", description: "Melhoria na recuperação" },
        { metric: "5x", description: "Mais eficiência" },
        { metric: "24h", description: "Implementação completa" },
      ],
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-green/10 text-axis-green">
            Depoimentos de Clientes
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-axis-navy mb-6">Veja o que Nossos Clientes Dizem</h2>
          <p className="text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            Empresas de todos os tamanhos já transformaram suas cobranças com o AXIS. Conheça alguns dos resultados
            reais alcançados.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-8 md:p-12 shadow-2xl border-2 border-axis-blue/10">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Testimonial Content */}
                    <div>
                      <div className="flex items-center mb-6">
                        <Quote className="w-12 h-12 text-axis-blue/20 mr-4" />
                        <div className="flex space-x-1">
                          {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>

                      <blockquote className="text-xl md:text-2xl text-axis-navy leading-relaxed mb-8 font-medium">
                        &quot;{testimonials[currentTestimonial].quote}&quot;
                      </blockquote>

                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 axis-gradient rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-xl">
                            {testimonials[currentTestimonial].author.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-bold text-axis-navy text-lg">
                            {testimonials[currentTestimonial].author}
                          </div>
                          <div className="text-axis-gray">{testimonials[currentTestimonial].position}</div>
                          <div className="text-axis-blue font-medium">{testimonials[currentTestimonial].company}</div>
                        </div>
                      </div>
                    </div>

                    {/* Results */}
                    <div className="space-y-6">
                      <h4 className="text-2xl font-bold text-axis-navy mb-6">Resultados Alcançados:</h4>
                      {testimonials[currentTestimonial].results.map((result, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm"
                        >
                          <div className="text-4xl font-bold text-axis-blue min-w-[80px]">{result.metric}</div>
                          <div className="text-axis-gray font-medium">{result.description}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center space-x-4 mt-8">
              <Button
                variant="outline"
                size="lg"
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full p-0 border-axis-blue text-axis-blue hover:bg-axis-blue hover:text-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial ? "bg-axis-blue scale-125" : "bg-axis-gray/30 hover:bg-axis-gray/50"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="lg"
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full p-0 border-axis-blue text-axis-blue hover:bg-axis-blue hover:text-white"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-axis-navy mb-6">
              Junte-se a Mais de 1.000 Empresas que Confiam no AXIS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { number: "1000+", label: "Empresas Ativas" },
                { number: "98%", label: "Satisfação dos Clientes" },
                { number: "24/7", label: "Suporte Disponível" },
                { number: "99.9%", label: "Uptime Garantido" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-axis-blue mb-2">{stat.number}</div>
                  <div className="text-axis-gray">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
