"use client";

import { motion } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import { Badge } from "@/components/ui/badge";

interface FeatureShowcaseProps {
  title: string;
  description: React.ReactNode;
  image: StaticImageData | string;
  imagePosition: "left" | "right";
  badge: string;
}

const FeatureShowcase = ({ title, description, image, imagePosition, badge }: FeatureShowcaseProps) => {
  const imageVariants = {
    hidden: { opacity: 0, x: imagePosition === "left" ? -100 : 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const textVariants = {
    hidden: { opacity: 0, x: imagePosition === "left" ? 100 : -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } },
  };

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
            imagePosition === "right" ? "md:grid-flow-col-dense" : ""
          }`}
        >
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`order-1 ${imagePosition === "right" ? "md:order-2" : "md:order-1"}`}
          >
            <Image src={image} alt={title} width={600} height={400} className="rounded-lg shadow-xl" />
          </motion.div>
          <motion.div
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`order-2 ${imagePosition === "right" ? "md:order-1" : "md:order-2"}`}
          >
            <Badge className="mb-4 px-4 py-2 text-sm font-medium bg-axis-green/10 text-axis-green">{badge}</Badge>
            <h3 className="text-3xl font-bold text-axis-navy mb-4">{title}</h3>
            <div className="text-lg text-axis-gray space-y-4">{description}</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;
