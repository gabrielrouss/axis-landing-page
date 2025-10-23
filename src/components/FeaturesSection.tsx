"use client";

import { motion } from "framer-motion";
import FeatureShowcase from "./FeatureShowcase";

const features = [
  {
    badge: "Dashboard",
    title: "Uma Visão Completa e Intuitiva do seu Negócio",
    description: (
      <>
        <p>
          Tenha acesso a um dashboard que centraliza todas as informações cruciais. Acompanhe métricas de faturamento,
          inadimplência e performance das suas cobranças em tempo real, permitindo decisões mais rápidas e estratégicas.
        </p>
        <ul className="list-disc list-inside mt-4 space-y-2">
          <li>Gráficos interativos de faturamento e inadimplência.</li>
          <li>Relatórios detalhados para uma análise profunda.</li>
          <li>Histórico completo de atividades e interações.</li>
        </ul>
      </>
    ),
    image: "/placeholder.svg",
    imagePosition: "left",
  },
  {
    badge: "Automação",
    title: "Cobranças Automatizadas: Configure e Esqueça",
    description: (
      <p>
        Crie réguas de cobrança personalizadas para cada perfil de cliente. Uma vez configurado, o AXIS assume o
        controle, enviando as cobranças nos momentos certos e liberando sua equipe para focar no que realmente importa.
      </p>
    ),
    image: "/placeholder.svg",
    imagePosition: "right",
  },
  {
    badge: "Comunicação",
    title: "Lembretes Automáticos via WhatsApp e E-mail",
    description: (
      <p>
        Reduza a inadimplência com lembretes amigáveis e eficazes. Nossas mensagens automáticas por WhatsApp e e-mail
        são projetadas para manter um bom relacionamento com o cliente, enquanto garantem que os pagamentos sejam feitos
        em dia.
      </p>
    ),
    image: "/placeholder.svg",
    imagePosition: "left",
  },
  {
    badge: "Pagamentos",
    title: "Geração de Links de Pagamento: Dinheiro na Sua Conta",
    description: (
      <p>
        Facilite a vida do seu cliente com links de pagamento simples e diretos. O dinheiro cai na sua conta sem
        intermediários. Nada de esperar pelo dinheiro que já é seu!
      </p>
    ),
    image: "/placeholder.svg",
    imagePosition: "right",
  },
  {
    badge: "Recuperação",
    title: "Gestão Inteligente de Inadimplentes",
    description: (
      <p>
        Para os clientes que não pagam, o AXIS oferece um arsenal de recursos. Desde a negativação automática até
        propostas de acordo, você terá as ferramentas certas para cobrar ou recuperar valores de forma eficiente.
      </p>
    ),
    image: "/placeholder.svg",
    imagePosition: "left",
  },
  {
    badge: "Histórico",
    title: "Visualize o Histórico Completo de Ações por Cliente",
    description: (
      <p>
        Tenha um registro detalhado de cada interação. Saiba quais mensagens foram enviadas, quando foram lidas e quais
        ações foram tomadas. Um histórico completo para auditoria e para entender o comportamento de cada cliente.
      </p>
    ),
    image: "/placeholder.svg",
    imagePosition: "right",
  },
  {
    badge: "Personalização",
    title: "Personalize Tudo com a Identidade da Sua Marca",
    description: (
      <p>
        Mantenha a comunicação alinhada com a sua marca. Adapte nossos modelos de e-mails e mensagens de WhatsApp para
        que eles tenham a cara da sua empresa, fortalecendo a confiança e o reconhecimento do cliente.
      </p>
    ),
    image: "/placeholder.svg",
    imagePosition: "left",
  },
  {
    badge: "Parceria Estratégica",
    title: "Conectado à Expertise da Ximenes Service",
    description: (
      <p>
        Precisa de uma abordagem mais robusta? O AXIS é totalmente integrado à Ximenes Service. Terceirize suas
        cobranças extrajudiciais com uma empresa que tem mais de 20 anos de experiência e sucesso no mercado.
      </p>
    ),
    image: "/placeholder.svg",
    imagePosition: "right",
  },
];

const FeaturesSection = () => {
  // Floating geometric shapes for background animation
  const floatingShapes = [
    { size: 60, delay: 0, duration: 20 * 2, x: "10%", y: "20%" },
    { size: 40, delay: 2, duration: 25 * 2, x: "85%", y: "15%" },
    { size: 80, delay: 4, duration: 30 * 2, x: "15%", y: "60%" },
    { size: 50, delay: 6, duration: 22 * 2, x: "90%", y: "70%" },
    { size: 35, delay: 8, duration: 28 * 2, x: "5%", y: "85%" },
    { size: 65, delay: 10, duration: 26 * 2, x: "80%", y: "40%" },
    { size: 45, delay: 12, duration: 24 * 2, x: "25%", y: "10%" },
    { size: 70, delay: 14, duration: 32 * 2, x: "70%", y: "25%" },
    { size: 55, delay: 16, duration: 27 * 2, x: "40%", y: "80%" },
    { size: 30, delay: 18, duration: 21 * 2, x: "95%", y: "50%" },
    { size: 75, delay: 20, duration: 29 * 2, x: "30%", y: "35%" },
  ];

  return (
    <div id="features" className="bg-gray-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-axis-blue/5 via-transparent to-axis-green/5" />

        {/* Floating Geometric Shapes */}
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-linear-to-br from-axis-blue/10 to-axis-green/10 backdrop-blur-sm"
            style={{
              width: shape.size,
              height: shape.size,
              left: shape.x,
              top: shape.y,
            }}
            animate={{
              y: [0, -400, 0],
              x: [0, 600, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: shape.duration,
              delay: shape.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Animated Grid Pattern */}
        <motion.div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(27, 103, 176, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(27, 103, 176, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
          animate={{
            backgroundPosition: ["0px 0px", "50px 50px"],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Pulsing Dots */}
        {[...Array(14)].map((_, index) => (
          <motion.div
            key={`dot-${index}`}
            className="absolute w-2 h-2 bg-axis-blue/10 rounded-full"
            style={{
              left: `${15 + index * 10}%`,
              top: `${20 + (index % 3) * 25}%`,
            }}
            animate={{
              scale: [0.2, 1.5, 0.2],
              opacity: [0.05, 0.8, 0.05],
            }}
            transition={{
              duration: 6,
              delay: index * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Features Content */}
      <div className="relative z-10">
        {features.map((feature, index) => (
          <FeatureShowcase
            key={index}
            badge={feature.badge}
            title={feature.title}
            description={feature.description}
            image={feature.image}
            imagePosition={feature.imagePosition as "left" | "right"}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturesSection;
