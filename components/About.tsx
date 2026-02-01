"use client";

import { motion } from "framer-motion";
import { Cpu, Bot, CheckCircle, Briefcase, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";

export default function About() {
  const { t } = useI18n();

  const techStack = ["Power Platform", "Python", "Next.js", "Power Automate"];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-green/10 border border-brand-green/20 text-sm font-semibold text-brand-green mb-6">
              <Briefcase className="w-4 h-4" />
              <span>{t.about.tag}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              {t.about.h2}{" "}
              <span className="text-brand-blue">{t.about.h2_sub}</span>
            </h2>

            <p className="text-lg text-foreground/60 mb-8 leading-relaxed">
              {t.about.p}
            </p>

            {/* Two Column Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-foreground/5 border border-foreground/10 rounded-xl p-6">
                <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center mb-4">
                  <Cpu className="w-6 h-6 text-brand-blue" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{t.about.it_h}</h4>
                <p className="text-sm text-foreground/60">{t.about.it_p}</p>
              </div>

              <div className="bg-foreground/5 border border-foreground/10 rounded-xl p-6">
                <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center mb-4">
                  <Bot className="w-6 h-6 text-brand-green" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{t.about.media_h}</h4>
                <p className="text-sm text-foreground/60">{t.about.media_p}</p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-3 mb-10">
              {techStack.map((tech) => (
                <div key={tech} className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-foreground/10 bg-foreground/5 text-sm font-medium text-foreground/70">
                  <CheckCircle className="w-4 h-4 text-brand-blue" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>

            {/* Featured Project / Case Study */}
            <div className="bg-brand-blue/5 border border-brand-blue/10 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
              <div className="relative w-full md:w-32 h-32 rounded-xl overflow-hidden border border-brand-blue/20 flex-shrink-0">
                <Image
                  src="/case-trimble.png"
                  alt="Trimble Integration Case Study"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 text-left">
                <p className="text-[10px] font-bold text-brand-blue uppercase tracking-[0.2em] mb-1">Latest Success</p>
                <h5 className="text-lg font-bold text-foreground mb-1">SharePoint + Trimble Sync</h5>
                <p className="text-sm text-foreground/60 leading-relaxed mb-3">Automated manual data entry between field and office, saving 15+ hours/week.</p>
                <button className="flex items-center space-x-2 text-xs font-bold text-brand-blue hover:underline decoration-2 underline-offset-4">
                  <span>View Case Study</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-foreground/5 border border-foreground/10 rounded-2xl p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-brand-blue rounded-xl flex items-center justify-center text-2xl font-bold text-white">
                  JF
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">Jeffrey Fung</p>
                  <p className="text-sm text-brand-blue font-semibold">{t.about.founder}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-foreground/5">
                  <span className="text-foreground/60">Current Role</span>
                  <span className="font-semibold text-foreground">Application Engineer</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-foreground/5">
                  <span className="text-foreground/60">Specialization</span>
                  <span className="font-semibold text-foreground">Power Platform</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-foreground/5">
                  <span className="text-foreground/60">Side Business</span>
                  <span className="font-semibold text-foreground">LGT Media</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-foreground/60">Location</span>
                  <span className="font-semibold text-foreground">Belgium 🇧🇪</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
