"use client";

import { motion } from "framer-motion";
import { Workflow, Bot, ArrowRight, Database, Zap, Clock, Shield } from "lucide-react";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";

export default function Services() {
  const { t } = useI18n();

  const services = [
    {
      icon: Workflow,
      title: t.services.it_title,
      description: t.services.it_desc,
      cta: t.services.it_cta,
      features: ["Power Platform", "Custom Connectors", "SharePoint Integration", "Scheduled Syncs"],
    },
    {
      icon: Bot,
      title: t.services.media_title,
      description: t.services.media_desc,
      cta: t.services.media_cta,
      features: ["SMS Automation", "Email Sequences", "AI Appointment Setters", "CRM Integration"],
    },
  ];

  const stats = [
    { icon: Zap, value: "10x", label: "Faster Workflows" },
    { icon: Clock, value: "24/7", label: "Automation Uptime" },
    { icon: Shield, value: "100%", label: "Data Secure" },
    { icon: Database, value: "50+", label: "Integrations" },
  ];

  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-sm font-semibold text-brand-blue mb-6"
          >
            <span>{t.services.tag}</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            {t.services.h2}
          </h2>
          <p className="text-lg text-foreground/60 max-w-xl">
            {t.services.p}
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-foreground/5 border border-foreground/10 rounded-2xl p-8 hover:border-brand-blue/30 transition-colors group"
            >
              <div className="relative h-48 w-full mb-6 rounded-xl overflow-hidden border border-foreground/5 bg-white">
                <Image
                  src={index === 0 ? "/service-workflow.png" : "/service-ai.png"}
                  alt={service.title}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-3">
                {service.title}
              </h3>

              <p className="text-foreground/60 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="grid grid-cols-2 gap-3 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-2 text-sm text-foreground/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="flex items-center space-x-2 text-brand-blue font-semibold group/btn">
                <span>{service.cta}</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-foreground/5 border border-foreground/10 rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-6 h-6 text-brand-blue mx-auto mb-3" />
                <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-sm text-foreground/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
