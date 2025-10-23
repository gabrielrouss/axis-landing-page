"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const WhatsAppSection = () => {
  return (
    <section id="whatsapp" className="py-12 md:py-16 axis-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Fale Conosco Pelo WhatsApp</h2>
          <p className="text-base md:text-lg text-white/90 mb-8">
            Clique no botão abaixo para iniciar uma conversa com nossa equipe.
          </p>
          <Button
            size="lg"
            className="bg-green-500 text-white hover:bg-green-600 transition-all duration-300 transform hover:scale-105 py-4 text-lg font-semibold w-full sm:w-auto hover:cursor-pointer"
            onClick={() =>
              window.open(
                "https://wa.me/558581817243?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20o%20AXIS%20e%20gostaria%20de%20conhecer%20mais%20sobre%20a%20solu%C3%A7%C3%A3o.",
                "_blank"
              )
            }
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
