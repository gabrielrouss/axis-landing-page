"use client";

import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Shield, Lock, Award } from "lucide-react";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const footerSections = [
    {
      title: "Produto",
      links: [
        { label: "Como Funciona", action: () => scrollToSection("solution") },
        { label: "Benefícios", action: () => scrollToSection("benefits") },
        { label: "Empresas", action: () => scrollToSection("companies") },
        { label: "Depoimentos", action: () => scrollToSection("testimonials") },
      ],
    },
    {
      title: "Empresa",
      links: [
        { label: "Sobre Nós", action: () => {} },
        { label: "Carreiras", action: () => {} },
        { label: "Blog", action: () => {} },
        { label: "Imprensa", action: () => {} },
      ],
    },
    {
      title: "Suporte",
      links: [
        { label: "Central de Ajuda", action: () => {} },
        { label: "Documentação", action: () => {} },
        { label: "Status do Sistema", action: () => {} },
        { label: "Contato", action: () => scrollToSection("cta") },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Termos de Uso", action: () => {} },
        { label: "Política de Privacidade", action: () => {} },
        { label: "LGPD", action: () => {} },
        { label: "Cookies", action: () => {} },
      ],
    },
  ];

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  const certifications = [
    { icon: Shield, text: "ISO 27001" },
    { icon: Lock, text: "SSL Seguro" },
    { icon: Award, text: "PCI DSS" },
  ];

  return (
    <footer className="bg-axis-navy text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 axis-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-2xl font-bold">AXIS</span>
            </div>

            <p className="text-white/80 mb-6 leading-relaxed">
              A plataforma que transforma a cobrança em um processo automático e eficiente, aumentando seus recebimentos
              e eliminando o estresse de cobrar clientes.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-axis-green" />
                <span className="text-white/80">contato@axis.com.br</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-axis-green" />
                <span className="text-white/80">(11) 9999-9999</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-axis-green" />
                <span className="text-white/80">São Paulo, SP - Brasil</span>
              </div>
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-6">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={link.action}
                      className="text-white/80 hover:text-white transition-colors duration-200 text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <Separator className="my-12 bg-white/20" />

        <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center space-x-6"
          >
            <span className="text-white/80">Siga-nos:</span>
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-axis-blue transition-colors duration-200"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center space-x-6"
          >
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center space-x-2">
                <cert.icon className="w-5 h-5 text-axis-green" />
                <span className="text-white/80 text-sm">{cert.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <Separator className="my-8 bg-white/20" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-white/60 text-sm">© 2024 AXIS. Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
          <p className="text-white/60 text-sm mt-2">
            Desenvolvido com ❤️ para transformar a gestão de cobranças no Brasil
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
