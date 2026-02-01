"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ArrowRight, Calendar } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";

export default function ContactForm() {
    const { t } = useI18n();
    const [focusedField, setFocusedField] = useState<string | null>(null);

    return (
        <section id="contact" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Side - Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-sm font-semibold text-brand-blue mb-6">
                            <Calendar className="w-4 h-4" />
                            <span>Get in Touch</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
                            {t.contact.h2}{" "}
                            <span className="text-brand-blue">{t.contact.h2_sub}</span>
                        </h2>

                        <p className="text-lg text-foreground/60 mb-10 max-w-md">
                            {t.contact.p}
                        </p>

                        <div className="space-y-6">
                            <a href="mailto:hello@lgtmedia.com" className="flex items-center space-x-4 group">
                                <div className="w-14 h-14 bg-foreground/5 border border-foreground/10 rounded-xl flex items-center justify-center group-hover:bg-brand-blue group-hover:border-brand-blue transition-colors">
                                    <Mail className="w-6 h-6 text-brand-blue group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                    <p className="text-sm text-foreground/50">{t.contact.email_tag}</p>
                                    <p className="text-lg font-semibold text-foreground">hello@lgtmedia.com</p>
                                </div>
                            </a>

                            <a href="tel:+32000000000" className="flex items-center space-x-4 group">
                                <div className="w-14 h-14 bg-foreground/5 border border-foreground/10 rounded-xl flex items-center justify-center group-hover:bg-brand-green group-hover:border-brand-green transition-colors">
                                    <Phone className="w-6 h-6 text-brand-green group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                    <p className="text-sm text-foreground/50">{t.contact.call_tag}</p>
                                    <p className="text-lg font-semibold text-foreground">+32 (0) 000 00 00</p>
                                </div>
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Side - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="bg-foreground/5 border border-foreground/10 rounded-2xl p-8">
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-sm font-semibold text-foreground/70 mb-2 block">{t.contact.form.name}</label>
                                        <input
                                            type="text"
                                            className="w-full bg-background border border-foreground/10 rounded-lg px-4 py-3 outline-none focus:border-brand-blue text-foreground placeholder-foreground/30 transition-colors"
                                            placeholder="Jeffrey Fung"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-foreground/70 mb-2 block">{t.contact.form.email}</label>
                                        <input
                                            type="email"
                                            className="w-full bg-background border border-foreground/10 rounded-lg px-4 py-3 outline-none focus:border-brand-blue text-foreground placeholder-foreground/30 transition-colors"
                                            placeholder="jeff@company.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-foreground/70 mb-2 block">{t.contact.form.interest}</label>
                                    <select className="w-full bg-background border border-foreground/10 rounded-lg px-4 py-3 outline-none focus:border-brand-blue text-foreground appearance-none cursor-pointer">
                                        {t.contact.form.options.map((opt: string) => (
                                            <option key={opt} className="bg-background">{opt}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-foreground/70 mb-2 block">{t.contact.form.vision}</label>
                                    <textarea
                                        rows={4}
                                        className="w-full bg-background border border-foreground/10 rounded-lg px-4 py-3 outline-none focus:border-brand-blue text-foreground placeholder-foreground/30 resize-none transition-colors"
                                        placeholder={t.contact.form.vision_p}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold px-8 py-4 rounded-lg transition-all flex items-center justify-center space-x-2 shadow-lg shadow-brand-blue/20"
                                >
                                    <span>{t.contact.form.submit}</span>
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
