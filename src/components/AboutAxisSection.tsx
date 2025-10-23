"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import logoAxis from "@/assets/LOGO_AXIS-USE_IN_LIGHT_THEME.png";
import logoXimenes from "@/assets/LOGO_XIMENES_SERVICE.png";

const AboutAxisSection = () => {
  return (
    <section id="about-axis" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-blue/10 text-axis-blue">O que é a AXIS?</Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-axis-navy mb-6">
            Uma plataforma de cobrança inteligente e completa
          </h2>
          <p className="text-lg md:text-xl text-axis-gray max-w-3xl mx-auto leading-relaxed">
            Surgida de um projeto interno da gigante do mercado de cobranças extrajudicial, Ximenes Service, AXIS é
            desenvolvida e aprimorada constantemente para gerir cobranças em nível profissional para as fases pré
            inadimplência, focada para todos os tipos de empresas e com funcionalidade desejadas por todas as equipes
            financeiras!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8"
        >
          <Image src={logoAxis} alt="AXIS Logo" width={120} height={120} className="w-24 sm:w-32 md:w-auto" />
          <div className="text-2xl md:text-4xl font-bold text-axis-gray">+</div>
          <Image
            src={logoXimenes}
            alt="Ximenes Service Logo"
            width={120}
            height={120}
            className="w-24 sm:w-32 md:w-auto"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutAxisSection;
