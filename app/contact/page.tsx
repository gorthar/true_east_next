"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/sections/Navigation";

const serviceOptions = [
  "Structured Cabling",
  "IP Phones & PBX Systems",
  "Access Control Systems",
  "Intrusion Systems",
  "Surveillance Systems",
  "System Integration",
  "Elevator & Fire Monitoring",
  "Managed Services",
  "Alarm Monitoring",
  "Phone Systems (3CX)",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="font-mono text-sm text-muted-foreground uppercase tracking-widest">
                Get In Touch
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-mono font-bold leading-tight mb-6">
              <span className="block">CONTACT</span>
              <span className="block text-primary">US</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              We are your partner from design to implementation. Whether you need an alarm system, 
              video surveillance, access control, building automation, or network design, 
              we are your one-stop-shop for quality results.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <Card className="p-8">
                <h2 className="font-mono text-2xl uppercase tracking-wider mb-8">
                  <span className="text-primary">[</span> SEND MESSAGE <span className="text-primary">]</span>
                </h2>

                {isSubmitted ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="font-mono text-xl mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground">
                      We&apos;ll get back to you as soon as possible.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                      className="mt-6"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block font-mono text-sm uppercase tracking-wider mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-background border-2 border-border px-4 py-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors"
                        placeholder="Your name"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-mono text-sm uppercase tracking-wider mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-background border-2 border-border px-4 py-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-sm uppercase tracking-wider mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-background border-2 border-border px-4 py-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors"
                          placeholder="(xxx) xxx-xxxx"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-sm uppercase tracking-wider mb-2">
                        Service Interest
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-background border-2 border-border px-4 py-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors"
                      >
                        <option value="">Select a service...</option>
                        {serviceOptions.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono text-sm uppercase tracking-wider mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full bg-background border-2 border-border px-4 py-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    {error && (
                      <div className="text-red-500 text-sm font-mono">{error}</div>
                    )}

                    <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </Card>
            </motion.div>

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-mono text-2xl uppercase tracking-wider mb-8">
                  <span className="text-primary">[</span> OUR DETAILS <span className="text-primary">]</span>
                </h2>
              </div>

              <Card className="p-6 overflow-hidden">
                <div className="flex items-start gap-4 mb-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-mono text-sm uppercase tracking-wider text-muted-foreground mb-2">
                      Address
                    </h3>
                    <p className="font-medium">140 Bell Street</p>
                    <p className="text-muted-foreground">East Preston, Nova Scotia</p>
                    <p className="text-muted-foreground">B2Z 1M9</p>
                  </div>
                </div>
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-63.4081%2C44.7258%2C-63.3981%2C44.7318&amp;layer=mapnik&amp;marker=44.7288%2C-63.4031"
                  width="100%"
                  height="180"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="True East Communications Location"
                  className="rounded-sm"
                />
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-mono text-sm uppercase tracking-wider text-muted-foreground mb-2">
                      Phone
                    </h3>
                    <div className="space-y-2">
                      <div>
                        <span className="text-xs text-muted-foreground uppercase">Toll-Free:</span>
                        <a
                          href="tel:+18008173278"
                          className="block font-medium hover:text-primary transition-colors"
                        >
                          1-800-817-3278
                        </a>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground uppercase">Local:</span>
                        <a
                          href="tel:+19025930595"
                          className="block font-medium hover:text-primary transition-colors"
                        >
                          (902) 593-0595
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-mono text-sm uppercase tracking-wider text-muted-foreground mb-2">
                      Working Hours
                    </h3>
                    <p className="font-medium">Monday to Friday</p>
                    <p className="text-muted-foreground">9:00 AM - 4:00 PM</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      24/7 Emergency Service Available
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-mono text-sm uppercase tracking-wider text-muted-foreground mb-2">
                      Service Area
                    </h3>
                    <p className="text-muted-foreground">
                      Nestled down the Eastern Shore of Nova Scotia, we service areas 
                      throughout the <span className="text-primary font-medium">Maritimes</span>.
                    </p>
                  </div>
                </div>
              </Card>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  With over 2 decades of experience, our professional staff will make sure the job is 
                  done right the first time. Our certified RCDD and professional technicians take the 
                  time to get to know you and your specific needs, tailoring solutions to best fit 
                  your desires and your budget.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
