"use client";

import { motion } from "framer-motion";
import { 
  Cable, 
  Phone, 
  KeyRound, 
  ShieldAlert, 
  Video, 
  Link2, 
  Bell, 
  Settings, 
  Radio,
  ArrowUpRight
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { StaggerContainer, StaggerItem } from "@/components/motion";

const services = [
  {
    number: "01",
    title: "Structured Cabling",
    tag: "Withstand the elements",
    description:
      "Consultation, design and installation of copper, fiber optic, and wireless infrastructure. Design your datacentre.",
    icon: Cable,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  },
  {
    number: "02",
    title: "IP Phones & PBX Systems",
    tag: "24x7 Emergency Service",
    description:
      "Enterprise PBX VoIP solutions including call centers and hotels. Full communication system integration.",
    icon: Phone,
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80",
  },
  {
    number: "03",
    title: "Access Control Systems",
    tag: "Smart Buildings",
    description:
      "Multi-format credential readers, mobile credentials, wireless locks and more. Complete building access solutions.",
    icon: KeyRound,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80",
  },
  {
    number: "04",
    title: "Intrusion Systems",
    tag: "Access Control",
    description:
      "Commercial and Enterprise class security systems. Comprehensive intrusion detection and prevention.",
    icon: ShieldAlert,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    number: "05",
    title: "Surveillance Systems",
    tag: "Communications",
    description:
      "Cameras for all environments and applications leveraging AI searchability for intelligent monitoring.",
    icon: Video,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  },
  {
    number: "06",
    title: "System Integration",
    tag: "Centralized Control",
    description:
      "Combine systems and technologies into a single, unified platform for enhanced management and security.",
    icon: Link2,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
  },
  {
    number: "07",
    title: "Elevator & Fire Monitoring",
    tag: "Built to last",
    description:
      "Central Monitoring services for fire panels, elevators, and security systems. 24/7 protection.",
    icon: Bell,
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80",
  },
  {
    number: "08",
    title: "Managed Services",
    tag: "Keep an eye on things",
    description:
      "Network administration, security system administration, and phone services. Ongoing support and maintenance.",
    icon: Settings,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
  },
  {
    number: "09",
    title: "Alarm Monitoring",
    tag: "ULC Certified",
    description:
      "ULC certified Central Alarm Monitoring Stations ready to respond to your emergencies around the clock.",
    icon: Radio,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="font-mono text-sm text-muted-foreground uppercase tracking-widest">
              What We Do
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-mono font-bold">
            <span className="text-primary">[</span> SERVICES <span className="text-primary">]</span>
          </h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground max-w-2xl"
          >
            We offer a wide range of services. If you don&apos;t see what you&apos;re looking for, 
            give us a call to discuss. We&apos;d be happy to review your needs and see how we can add value to your project.
          </motion.p>
        </motion.div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.number}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Card className="h-full group cursor-pointer overflow-hidden relative">
                  <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${service.image})`,
                      }}
                      initial={{ scale: 1.1, opacity: 0 }}
                      whileHover={{ scale: 1.15, opacity: 0.15 }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  
                  <div className="relative z-10 p-6 lg:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <span className="font-mono text-5xl font-bold text-primary/30 group-hover:text-primary/50 transition-colors">
                        {service.number}
                      </span>
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    
                    <span className="inline-block px-2 py-1 text-xs font-mono uppercase tracking-wider bg-primary/10 text-primary mb-3">
                      {service.tag}
                    </span>
                    
                    <h3 className="font-mono text-xl uppercase tracking-wider mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                    
                    <motion.div
                      initial={{ x: -10, opacity: 0 }}
                      whileHover={{ x: 0, opacity: 1 }}
                      className="flex items-center gap-2 text-primary font-mono text-sm uppercase tracking-wider"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
