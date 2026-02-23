"use client";

import { motion, useAnimationControls } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const industries = [
  {
    title: "Industrial",
    description: "Hardened installations that stand up to weather and harsh environments. Built to withstand the elements.",
    image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&q=80",
  },
  {
    title: "Educational",
    description: "Campus networks with high user capacity and security sensitive installations for schools and universities.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80",
  },
  {
    title: "Data / Technology",
    description: "Building data centers and operations centers for high availability and mission-critical infrastructure.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  },
  {
    title: "Healthcare",
    description: "High availability of critical and essential services with fully redundant design for medical facilities.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
  },
  {
    title: "Retail",
    description: "Asset detection, surveillance analytics and retail specific systems for loss prevention and security.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
  },
  {
    title: "Government / Military",
    description: "Highly integrated systems with security sensitive and mission critical installations.",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600&q=80",
  },
  {
    title: "Warehouse / Logistics",
    description: "24/7 operations with wide area coverage of service and remote installations across large facilities.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
  },
  {
    title: "Commercial",
    description: "Multi-use and multi-tenant buildings with unique requirements for access control and monitoring.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
];

const IndustriesMarquee = ({ reversed = false }: { reversed?: boolean }) => {
  const [isPaused, setIsPaused] = useState(false);
  const controls = useAnimationControls();

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => {
        setIsPaused(true);
        controls.stop();
      }}
      onMouseLeave={() => {
        setIsPaused(false);
        controls.start({
          x: reversed ? ["0%", "-50%"] : ["-50%", "0%"],
          transition: {
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          },
        });
      }}
    >
      <motion.div
        animate={controls}
        initial={{
          x: reversed ? "0%" : "-50%",
        }}
        className="flex gap-6"
        style={{ width: "fit-content" }}
      >
        {[...industries, ...industries].map((industry, i) => (
          <IndustryCard key={i} industry={industry} index={i % industries.length} />
        ))}
      </motion.div>
    </div>
  );
};

const IndustryCard = ({
  industry,
  index,
}: {
  industry: (typeof industries)[0];
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative flex-shrink-0 w-72 h-80 cursor-pointer group"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 border-2 border-border overflow-hidden bg-card">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={industry.image}
            alt={industry.title}
            fill
            className="object-cover grayscale contrast-110 brightness-50"
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
          >
            <span className="font-mono text-6xl font-bold text-primary/20 absolute top-4 right-4">
              {String(index + 1).padStart(2, "0")}
            </span>
            
            <h3 className="font-mono text-lg uppercase tracking-wider mb-2 group-hover:text-primary transition-colors">
              {industry.title}
            </h3>
            
            <motion.p
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: isHovered ? "auto" : 0,
                opacity: isHovered ? 1 : 0,
              }}
              className="text-sm text-muted-foreground overflow-hidden"
            >
              {industry.description}
            </motion.p>
          </motion.div>
        </div>
        
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-primary"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ originX: 0 }}
        />
      </div>
    </motion.div>
  );
};

export function Industries() {
  return (
    <section id="industries" className="py-24 lg:py-32 relative overflow-hidden bg-card/50">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10 mb-12">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="font-mono text-sm text-muted-foreground uppercase tracking-widest">
              Who We Serve
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-mono font-bold">
            <span className="text-primary">[</span> INDUSTRIES <span className="text-primary">]</span>
          </h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground max-w-2xl"
          >
            Nestled down the Eastern Shore of Nova Scotia, we service areas throughout the Maritimes. 
            Our professional staff ensures the job is done right the first time.
          </motion.p>
        </motion.div>
      </div>

      <div className="space-y-6">
        <IndustriesMarquee />
        <IndustriesMarquee reversed />
      </div>

      <div className="container mx-auto px-4 mt-16 relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          {industries.map((industry, i) => (
            <motion.div
              key={industry.title}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, type: "spring" }}
              className="px-4 py-2 border border-border bg-background font-mono text-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              {industry.title}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
