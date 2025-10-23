"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission logic
    alert("Mensagem enviada com sucesso!");
  };

  return (
    <section id="contact" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-blue/10 text-axis-blue">Entre em Contato</Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-axis-navy mb-6">Vamos Conversar?</h2>
          <p className="text-lg md:text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            Tem alguma dúvida ou gostaria de saber mais sobre a AXIS? Preencha o formulário abaixo e nossa equipe
            entrará em contato.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="p-6 md:p-8 shadow-lg border-2 border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-axis-navy mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-axis-blue transition-all"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-axis-navy mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-axis-blue transition-all"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-axis-navy mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-axis-blue transition-all"
                ></textarea>
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full axis-gradient text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 py-4 text-lg font-semibold"
              >
                Enviar Mensagem
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
