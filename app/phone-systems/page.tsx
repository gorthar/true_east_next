"use client";

import { motion } from "framer-motion";
import { 
  Phone, 
  Video, 
  MessageSquare, 
  Link2, 
  DollarSign, 
  Settings, 
  Shield, 
  Smartphone,
  Monitor,
  Users,
  Globe,
  Mail,
  Calendar,
  BarChart3,
  Headphones,
  Clock,
  KeyRound,
  Building,
  ChevronRight,
  ArrowUpRight,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Navigation } from "@/components/sections/Navigation";

const appsFeatures = [
  {
    title: "Android & iOS Apps",
    icon: Smartphone,
    features: [
      "Make and take calls from anywhere",
      "Video Conferencing",
      "Instant Messaging and Chat",
      "Answer WhatsApp messages",
      "Conference Calls",
      "Free VoIP calls with smartphone",
      "Encrypted and Secure"
    ]
  },
  {
    title: "Web Client & Desktop",
    icon: Monitor,
    features: [
      "Work from anywhere - multifunctional web app",
      "Call from browser, control IP phone or smartphone",
      "Answer customer queries from live chat, WhatsApp, SMS",
      "Video conferencing at the click of a button",
      "Native Desktop App for calls",
      "Launch calls directly from CRM",
      "Integrate with Microsoft 365",
      "View colleague status"
    ]
  }
];

const communicationFeatures = [
  {
    title: "Live Chat",
    icon: MessageSquare,
    description: "Chat with customers on your website, create queues, transfer chats, elevate to call or video.",
    features: ["Chat queues", "Transfer chats", "Elevate to call/video", "Reporting & monitoring"]
  },
  {
    title: "WhatsApp Integration",
    icon: Globe,
    description: "Manage WhatsApp messages from one platform with centralized logging.",
    features: ["Centralized management", "Policy compliance", "Staff privacy", "Queue distribution"]
  },
  {
    title: "Business SMS/MMS",
    icon: Mail,
    description: "Send and receive business SMS/MMS while keeping personal numbers private.",
    features: ["SMS/MMS to customers", "Route to agents", "Privacy protection"]
  }
];

const videoFeatures = [
  "Free for up to 250 participants",
  "Initiate with a single click",
  "Video conference dial-in",
  "Create as conference or webinar",
  "Remote control assistance",
  "Pre-upload PDFs before meetings",
  "Includes whiteboard",
  "Screen sharing",
  "Polling tool",
  "Record videos",
  "Includes chat"
];

const callCenterFeatures = [
  { icon: Users, title: "Switchboard & Wallboard" },
  { icon: BarChart3, title: "Call Center Reporting" },
  { icon: Clock, title: "Queue Strategies & Statistics" },
  { icon: Headphones, title: "Call & Chat Monitoring" },
  { icon: Calendar, title: "Microsoft 365 Integration" },
  { icon: Link2, title: "CRM Integration" },
  { icon: KeyRound, title: "Call Recordings" },
  { icon: Building, title: "Hot Desking" },
];

const securityFeatures = [
  "Increased secure web server configuration",
  "Automatic detection & blacklisting of SIP attack tools",
  "Global IP Blocklist automatically updated",
  "Traffic to 3CX apps encrypted via 3CX Tunnel",
  "Voice traffic encrypted via SRTP",
  "Automatic SSL cert management",
  "Qualys labs A+ rating",
  "Automatic failover for backup",
  "HTTPS encryption",
  "IP-based access control"
];

const costSavings = [
  "Decrease phone bill by up to 80%",
  "Licensing based on simultaneous calls, not extensions",
  "Free interoffice and branch calls",
  "Free calls to remote workers",
  "Reduced outbound call charges via SIP trunks",
  "Eliminate 800 number bills with WebRTC",
  "Competitive international call rates"
];

const hotelFeatures = [
  "Check-in/out of Guests",
  "Sets extension to match guest name",
  "Billing of external calls",
  "Scheduling of wake-up calls",
  "Blocking of external calls in vacant rooms"
];

export default function PhoneSystemsPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navigation />
      <section className="py-24 lg:py-32 relative overflow-hidden grid-pattern">
        <div className="absolute inset-0 noise-overlay" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 border-2 border-primary px-4 py-2 mb-6">
              <Phone className="w-5 h-5 text-primary" />
              <span className="font-mono text-sm uppercase tracking-widest">3CX Partner</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-mono font-bold leading-tight mb-6">
              <span className="block">YOUR</span>
              <span className="block text-primary">COMMUNICATIONS</span>
              <span className="block">SYSTEM</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              3CX is a robust, fully equipped communications system that allows you to communicate 
              with colleagues and customers — anywhere, anytime. <strong className="text-foreground">600,000+ customers globally.</strong>
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg">Start Free Trial</Button>
              <Button variant="outline" size="lg">
                Request Demo
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4"
          >
            {[
              { icon: Phone, label: "Telephony" },
              { icon: Video, label: "Video" },
              { icon: MessageSquare, label: "Live Chat" },
              { icon: Link2, label: "Integrations" },
              { icon: DollarSign, label: "Low Cost" },
              { icon: Settings, label: "Flexible" },
              { icon: Shield, label: "Secure" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + i * 0.05, type: "spring" }}
                className="flex flex-col items-center gap-2 p-4 border border-border bg-card hover:border-primary transition-colors"
              >
                <item.icon className="w-6 h-6 text-primary" />
                <span className="font-mono text-xs uppercase tracking-wider">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 relative bg-card/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold mb-4">
              <span className="text-primary">[</span> APPS & FEATURES <span className="text-primary">]</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Take your extension with you wherever you go. With apps for Android, iOS, web browsers and Windows, 
              you are guaranteed to be kept in the loop, always and everywhere.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {appsFeatures.map((app, i) => (
              <motion.div
                key={app.title}
                initial={{ x: i === 0 ? -40 : 40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-8 h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-primary/10">
                      <app.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-mono text-xl uppercase tracking-wider">{app.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {app.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold mb-4">
              <span className="text-primary">[</span> CUSTOMER COMMUNICATIONS <span className="text-primary">]</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Customers can instantly reach you directly from your website with the 3CX Live Chat and WhatsApp integration.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {communicationFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 h-full group hover:border-primary transition-colors">
                  <feature.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="font-mono text-lg uppercase tracking-wider mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{feature.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {feature.features.map((f) => (
                      <span key={f} className="px-2 py-1 text-xs font-mono bg-primary/10 text-primary">
                        {f}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold mb-6">
                <span className="text-primary">[</span> VIDEO CONFERENCING <span className="text-primary">]</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                Integrated video conferencing built right into your communications system. 
                No add-ons needed, no additional costs.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {videoFeatures.map((feature, i) => (
                  <motion.div
                    key={feature}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="relative aspect-video"
            >
              <div className="absolute inset-0 border-2 border-primary" />
              <div className="absolute inset-4 bg-card border border-border flex items-center justify-center">
                <Video className="w-20 h-20 text-primary/30" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold mb-4">
              <span className="text-primary">[</span> CALL CENTER <span className="text-primary">]</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Advanced call center features to increase customer service, boost productivity, and offer support.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {callCenterFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, type: "spring" }}
              >
                <Card className="p-6 h-full text-center hover:border-primary transition-colors">
                  <feature.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <span className="font-mono text-sm uppercase tracking-wider">{feature.title}</span>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <DollarSign className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-6">
                <span className="text-primary">[</span> SLASH COSTS <span className="text-primary">]</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                With 3CX, your ongoing telco costs will be reduced significantly.
              </p>
              <ul className="space-y-4">
                {costSavings.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <Shield className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-6">
                <span className="text-primary">[</span> SECURITY & BACKUP <span className="text-primary">]</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                When it comes to VoIP security, 3CX sets the standard with inbuilt security features 
                exclusively developed to protect your PBX system from attacks.
              </p>
              <ul className="space-y-3">
                {securityFeatures.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ x: 20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }}
                    className="flex items-start gap-3 text-sm"
                  >
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <Settings className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-6">
                <span className="text-primary">[</span> CALL FLOW DESIGNER <span className="text-primary">]</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                Utilise 3CX&apos;s Call Flow Designer to handle incoming calls effectively, 
                efficiently and much faster.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Call routing by authentication", "Automatic outbound dialler", "Callback scheduler", 
                  "Credit Card Authentication", "Phone Orders", "Surveys", 
                  "Text to Speech & Speech to Text (120 languages)"
                ].map((item) => (
                  <span key={item} className="px-3 py-2 border border-border text-sm font-mono hover:border-primary transition-colors">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Building className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-6">
                <span className="text-primary">[</span> HOTEL PBX <span className="text-primary">]</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                3CX&apos;s hotel module enables you to provide high-end service, minus the cost. 
                Optimized for internal and guest communication.
              </p>
              <ul className="space-y-4">
                {hotelFeatures.map((feature, i) => (
                  <motion.li
                    key={feature}
                    initial={{ x: 20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <Check className="w-5 h-5 text-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 relative bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold mb-6 text-primary-foreground">
              BACKED BY THE VENDOR, SUPPORTED BY US
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              You can trial a fully equipped 3CX System today! Our team will gladly give you 
              a quick demo and answer any questions.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
                Start Free Trial
              </Button>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-background text-background hover:bg-background/10">
                  Contact Us
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
