"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Zap, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { lang, setLang, t } = useI18n();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const NavLinks = [
        { name: t.nav.services, href: "#services" },
        { name: t.nav.about, href: "#about" },
        { name: t.nav.contact, href: "#contact" },
    ];

    return (
        <div className="fixed top-6 left-0 w-full z-50 px-6 pointer-events-none flex justify-center">
            <nav
                className={cn(
                    "w-full max-w-5xl transition-all duration-500 pointer-events-auto rounded-2xl relative overflow-hidden border border-foreground/10",
                    scrolled ? "py-3 px-6 shadow-lg bg-background/80 backdrop-blur-md" : "py-4 px-8 bg-background/60 backdrop-blur-sm"
                )}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="flex justify-between items-center relative z-10">
                    <Link href="/" className="flex items-center space-x-3 group relative">
                        <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 relative z-10">
                            <Zap className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-foreground">
                            LGT <span className="text-brand-blue">Media</span>
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-2 bg-foreground/5 p-1.5 rounded-xl border border-foreground/10">
                        {NavLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="relative px-5 py-2 text-sm font-semibold text-foreground/70 hover:text-foreground transition-colors group"
                            >
                                <span className="relative z-10">{link.name}</span>
                                <motion.div
                                    className="absolute inset-0 bg-foreground/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    layoutId="nav-hover"
                                />
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        {/* Language Toggle */}
                        <div className="flex items-center bg-foreground/5 rounded-lg p-1 border border-foreground/10">
                            <button
                                onClick={() => setLang("en")}
                                className={cn(
                                    "px-3 py-1 text-[10px] font-bold rounded flex items-center transition-all",
                                    lang === "en" ? "bg-brand-blue text-white" : "text-foreground/50 hover:text-foreground"
                                )}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => setLang("nl")}
                                className={cn(
                                    "px-3 py-1 text-[10px] font-bold rounded flex items-center transition-all",
                                    lang === "nl" ? "bg-brand-blue text-white" : "text-foreground/50 hover:text-foreground"
                                )}
                            >
                                NL
                            </button>
                        </div>

                        <Link
                            href="#contact"
                            className="bg-brand-blue hover:bg-brand-blue/90 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-brand-blue/20"
                        >
                            {t.nav.cta}
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="flex items-center md:hidden space-x-4">
                        <button
                            onClick={() => setLang(lang === "en" ? "nl" : "en")}
                            className="text-foreground/60 p-2 hover:bg-foreground/5 rounded-lg transition-colors"
                        >
                            <Globe size={20} />
                        </button>
                        <button
                            className="text-foreground p-2 hover:bg-foreground/5 rounded-lg transition-colors"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden overflow-hidden"
                        >
                            <div className="flex flex-col pt-6 pb-4 space-y-2 border-t border-foreground/10 mt-4">
                                {NavLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="text-lg font-semibold text-foreground/70 hover:text-foreground px-4 py-3 hover:bg-foreground/5 rounded-xl transition-all"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <Link
                                    href="#contact"
                                    className="bg-brand-blue text-white px-6 py-4 rounded-xl text-center font-semibold mt-4"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {t.nav.cta}
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </div>
    );
}

