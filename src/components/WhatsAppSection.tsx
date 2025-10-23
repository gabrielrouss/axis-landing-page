"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const WhatsAppSection = () => {
  return (
    <section id="whatsapp" className="py-16 axis-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Fale Conosco Pelo WhatsApp</h2>
          <p className="text-lg text-white/90 mb-8">
            Clique no botão abaixo para iniciar uma conversa com nossa equipe.
          </p>
          <Button
            size="lg"
            className="bg-green-500 text-white hover:bg-green-600 transition-all duration-300 transform hover:scale-105 py-4 text-lg font-semibold"
            onClick={() => window.open("https://wa.me/5511999999999", "_blank")}
          >
            <MessageCircle className="mr-2 w-6 h-6" />
            Iniciar Conversa
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatsAppSection;
