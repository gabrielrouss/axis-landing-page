"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import logoDark from "@/assets/LOGO_AXIS-USE_IN_DARK_THEME.png";
import logoLight from "@/assets/LOGO_AXIS-USE_IN_LIGHT_THEME.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: "Início", id: "hero" },
    { label: "Sobre", id: "about-axis" },
    { label: "Funcionalidades", id: "features" },
    { label: "Contato", id: "contact" },
    { label: "Ximenes", id: "about-ximenes" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-2">
            <div className="h-12 w-auto">
              <Image
                src={isScrolled ? logoLight : logoDark}
                alt="AXIS"
                width={840}
                height={390}
                className="h-full w-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`${
                  isScrolled ? "text-axis-navy" : "text-white/50"
                } hover:text-axis-blue transition-colors duration-200 font-medium cursor-pointer`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              onClick={() =>
                window.open("https://wa.me/558581817243?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida", "_blank")
              }
              className={`${
                isScrolled ? "axis-gradient text-white" : "bg-white text-axis-navy"
              } hover:opacity-90 transition-opacity hover:cursor-pointer`}
            >
              <MessageCircle className="mr-2 w-4 h-4" />
              WhatsApp
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-axis-navy" />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-axis-navy" : "text-white"}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4 border-t border-gray-200 bg-white rounded-b-lg shadow-xl"
            >
              <nav className="flex flex-col space-y-4 pt-4 p-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left text-axis-gray hover:text-axis-blue transition-colors duration-200 font-medium py-2 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
                <Button
                  onClick={() =>
                    window.open(
                      "https://wa.me/558581817243?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20o%20AXIS%20e%20gostaria%20de%20conhecer%20mais%20sobre%20a%20solu%C3%A7%C3%A3o.",
                      "_blank"
                    )
                  }
                  className="axis-gradient text-white hover:opacity-90 transition-opacity w-full mt-4 hover:cursor-pointer"
                >
                  <MessageCircle className="mr-2 w-4 h-4" />
                  WhatsApp
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
