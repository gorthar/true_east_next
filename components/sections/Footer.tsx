"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden border-t-2 border-border">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-mono text-3xl font-bold mb-4">
              TRUEEAST<span className="text-primary">.</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Fire & Security Systems Integration Specialists. Consultation, design and 
              installation services for low voltage systems throughout the Maritimes.
            </p>
            <div className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider">
              <span className="px-2 py-1 bg-primary text-primary-foreground">BICSI</span>
              <span className="text-muted-foreground">RCDD Certified</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium">TrueEast Communications</div>
                  <div className="text-muted-foreground">140 Bell Street</div>
                  <div className="text-muted-foreground">East Preston, NS B2Z 1M9</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div>
                    <span className="text-xs text-muted-foreground uppercase">Toll-Free:</span>
                    <a
                      href="tel:+18008173278"
                      className="hover:text-primary transition-colors ml-1"
                    >
                      1-800-817-3278
                    </a>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase">Local:</span>
                    <a
                      href="tel:+19025930595"
                      className="hover:text-primary transition-colors ml-1"
                    >
                      (902) 593-0595
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="text-muted-foreground">Mon - Fri: 9am - 4pm</div>
                  <div className="text-xs text-muted-foreground mt-1">24/7 Emergency Service</div>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-6">
              Get Started
            </h4>
            <p className="text-muted-foreground text-sm mb-6">
              With over 2 decades of experience, our certified RCDD and professional 
              technicians will tailor solutions to fit your budget. No matter how simple 
              or extravagant your needs are, we&apos;ll work with you.
            </p>
            <Link href="/contact">
              <Button className="w-full sm:w-auto">
                Contact Us
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
            
            <div className="mt-8 flex flex-wrap gap-4 text-xs font-mono text-muted-foreground uppercase tracking-wider">
              <span>Division 25</span>
              <span className="text-primary">/</span>
              <span>Division 27</span>
              <span className="text-primary">/</span>
              <span>Division 28</span>
            </div>
          </motion.div>
        </div>

        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground font-mono">
            © {currentYear} TrueEast Communications. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm font-mono uppercase tracking-wider">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/#services" className="text-muted-foreground hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
