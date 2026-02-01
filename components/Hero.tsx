"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* High-End Abstract Background */}
      <div className="absolute inset-0 opacity-40">
        <Image
          src="/hero-bg.png"
          alt="Abstract Technology background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Subtle Overlay to ensure readability */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-sm font-semibold text-brand-blue mb-8">
              <Shield className="w-4 h-4" />
              <span>{t.hero.tag}</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1] text-foreground">
              {t.hero.h1}{" "}
              <span className="text-brand-blue">{t.hero.h1_sub}</span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/60 mb-10 max-w-xl leading-relaxed">
              {t.hero.p}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="#contact"
                className="group bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold px-8 py-4 rounded-lg text-base transition-all flex items-center justify-center shadow-lg shadow-brand-blue/20"
              >
                {t.hero.cta_primary}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="#services"
                className="bg-foreground/5 hover:bg-foreground/10 text-foreground font-semibold px-8 py-4 rounded-lg text-base transition-all border border-foreground/10"
              >
                {t.hero.cta_secondary}
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-foreground/50">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>Enterprise Grade</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>Power Platform Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>24/7 Automation</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Abstract Shapes representing automation/integration */}
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-brand-blue/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-cyan/10 rounded-full blur-3xl" />

              <div className="relative bg-foreground/5 border border-foreground/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Workflow Active</p>
                    <p className="text-sm text-foreground/50">Last sync: 2 min ago</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {["SharePoint → Trimble Sync", "Lead → SMS Notification", "Form → CRM Update"].map((item, i) => (
                    <div key={i} className="flex items-center justify-between bg-foreground/5 rounded-lg px-4 py-3 border border-foreground/5">
                      <span className="text-sm font-medium text-foreground/80">{item}</span>
                      <span className="text-xs text-brand-green font-semibold">Active</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
