"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Zap, Shield, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const tagline = ["Fire", "Security", "Communications"];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden grid-pattern"
    >
      <div className="absolute inset-0 noise-overlay" />
      
      <motion.div style={{ y, opacity }} className="relative z-10">
        <div className="container mx-auto px-4 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full py-20">
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="h-px w-12 bg-primary" />
                <span className="font-mono text-sm text-muted-foreground uppercase tracking-widest">
                  Systems Integration Specialists
                </span>
              </motion.div>

              <motion.h1
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-mono font-bold leading-tight tracking-tight mb-6"
              >
                <span className="block">TRUEEAST</span>
                <span className="block text-primary">COMMUNICATIONS</span>
              </motion.h1>

              <div className="flex flex-wrap gap-3 mb-8">
                {tagline.map((word, i) => (
                  <motion.div
                    key={word}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.6 + i * 0.15,
                      type: "spring",
                      stiffness: 200,
                    }}
                    className="inline-flex items-center gap-2 border-2 border-border px-4 py-2 bg-card"
                  >
                    {word === "Fire" && <Zap className="w-4 h-4 text-primary" />}
                    {word === "Security" && <Shield className="w-4 h-4 text-primary" />}
                    {word === "Communications" && <Phone className="w-4 h-4 text-primary" />}
                    <span className="font-mono text-sm uppercase tracking-wider">
                      {word}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="text-lg text-muted-foreground max-w-lg mb-10 leading-relaxed"
              >
                Consultation, design and installation of low voltage systems under Division 25, 27, and 28 
                of the MasterFormat. All projects overseen by a BICSI certified RCDD.
              </motion.p>

              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <Link href="#services">
                  <Button size="lg">Our Services</Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-16 flex items-center gap-6 text-muted-foreground"
              >
                <div className="flex flex-col">
                  <span className="font-mono text-3xl font-bold text-foreground">20+</span>
                  <span className="text-sm uppercase tracking-wider">Years Experience</span>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="flex flex-col">
                  <span className="font-mono text-3xl font-bold text-foreground">BICSI</span>
                  <span className="text-sm uppercase tracking-wider">RCDD Certified</span>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="flex flex-col">
                  <span className="font-mono text-3xl font-bold text-foreground">NS</span>
                  <span className="text-sm uppercase tracking-wider">Maritimes</span>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative aspect-[4/3] lg:aspect-square">
                <div className="absolute inset-0 border-2 border-primary translate-x-4 translate-y-4" />
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80"
                    alt="Network infrastructure"
                    fill
                    className="object-cover grayscale contrast-125 brightness-75"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-background/20 to-transparent" />
                </div>
                
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, type: "spring" }}
                  className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground px-6 py-4 font-mono"
                >
                  <div className="text-sm uppercase tracking-wider opacity-80">MasterFormat</div>
                  <div className="text-2xl font-bold">Div. 25-27-28</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
