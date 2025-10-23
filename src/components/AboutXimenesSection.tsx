"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import logoXimenes from "@/assets/LOGO_XIMENES_SERVICE.png";

const AboutXimenesSection = () => {
  return (
    <section id="about-ximenes" className="py-12 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-navy/10 text-axis-navy">
            Conheça a Empresa por Trás da AXIS
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-axis-navy mb-6">
            Ximenes Service: 20 Anos de Experiência em Cobranças
          </h2>
          <p className="text-lg md:text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            A AXIS é uma inovação da Ximenes Service, uma empresa com mais de duas décadas de experiência no mercado de
            cobranças extrajudiciais, garantindo a solidez e a confiança que seu negócio precisa.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Image
            src={logoXimenes}
            alt="Ximenes Service Logo"
            width={160}
            height={160}
            className="mx-auto mb-8 w-32 sm:w-40 md:w-auto"
          />
          <Button
            size="lg"
            className="axis-gradient text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 py-4 text-lg font-semibold w-full sm:w-auto hover:cursor-pointer"
            onClick={() => window.open("https://ximenesservice.com.br", "_blank")}
          >
            Visite o Site da Ximenes Service
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutXimenesSection;
