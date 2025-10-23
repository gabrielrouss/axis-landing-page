"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Zap, Shield, TrendingUp } from "lucide-react";
import { useMemo } from "react";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Floating icons with improved positions:
  // - Left center
  // - Center bottom
  // - Top right
  const floatingIcons = useMemo(
    () => [
      // Left middle
      {
        Icon: Zap,
        delay: 0,
        pos: {
          top: "40%",
          left: "10%",
          translate: "-50%, -50%",
        },
        motionAnim: {
          x: [0, 32, -56, 32, 0],
          y: [0, 26, -18, 26, 0],
        },
      },
      // Bottom center
      {
        Icon: Shield,
        delay: 0.5,
        pos: {
          top: "75%",
          left: "50%",
          translate: "-50%, -50%",
        },
        motionAnim: {
          x: [0, -64, 120, -64, 0],
          y: [0, -48, 32, -48, 0],
        },
      },
      // Top right
      {
        Icon: TrendingUp,
        delay: 1,
        pos: {
          top: "12%",
          left: "90%",
          translate: "-50%, -50%",
        },
        motionAnim: {
          x: [0, -36, 48, -36, 0],
          y: [0, 28, -54, 28, 0],
        },
      },
    ],
    []
  );

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 axis-gradient opacity-95" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingIcons.map(({ Icon, delay, pos, motionAnim }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0.01, scale: 0.5, x: 0, y: 0 }}
            animate={{
              opacity: 0.1,
              scale: 1.2,
              x: motionAnim.x,
              y: motionAnim.y,
            }}
            transition={{
              delay,
              duration: 18,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              top: pos.top,
              left: pos.left,
              transform: `translate(${pos.translate})`,
              zIndex: 0,
              pointerEvents: "none",
            }}
          >
            <Icon className="w-28 h-28 md:w-40 md:h-40 text-white opacity-80" />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-8"
          >
            <Zap className="w-4 h-4 mr-2" />A Solução Definitiva para Cobranças Inteligentes
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Nunca mais se preocupe com{" "}
            <span className="relative">
              <span className="relative z-10">clientes</span>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-white/30 -z-10"
              />
            </span>{" "}
            que não pagam
          </motion.h1>

          {/* Elevator Pitch */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed"
          >
            O AXIS é a plataforma que transforma a cobrança em um processo automático e eficiente, aumentando seus
            recebimentos e eliminando o estresse de cobrar clientes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              onClick={() => scrollToSection("cta")}
              size="lg"
              className="bg-white text-axis-blue hover:bg-white/90 transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg font-semibold hover:text-axis-blue"
            >
              Teste Grátis por 30 Dias
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              onClick={() => scrollToSection("solution")}
              variant="outline"
              size="lg"
              className="bg-white text-axis-blue hover:bg-white/90 transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg font-semibold hover:text-axis-blue"
            >
              <Play className="mr-2 w-5 h-5" />
              Ver Como Funciona
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20"
          >
            {[
              { number: "25%", label: "Mais Recebimentos" },
              { number: "40%", label: "Menos Inadimplência" },
              { number: "80%", label: "Menos Trabalho Manual" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + index * 0.2, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-white/80 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
