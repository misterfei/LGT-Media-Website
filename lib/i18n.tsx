"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "nl";

const translations = {
    en: {
        nav: {
            services: "Services",
            about: "About",
            contact: "Contact",
            cta: "Book a Call",
        },
        hero: {
            tag: "Automation Consultancy",
            h1: "WE AUTOMATE",
            h1_sub: "YOUR GROWTH.",
            p: "Custom Power Platform workflows. Python-powered integrations. AI-driven lead systems. We build the automation that runs your business—so you don't have to.",
            cta_primary: "Get an Automation Audit",
            cta_secondary: "See How It Works",
        },
        services: {
            tag: "What We Build",
            h2: "Automation That Works.",
            p: "From enterprise integrations to AI lead nurturing—we engineer systems that save time and drive revenue.",
            it_title: "Workflow Automation",
            it_desc: "Power Platform, Python, and custom connectors. We sync your systems, automate your processes, and eliminate manual work.",
            it_cta: "Explore Integrations",
            media_title: "AI Lead Systems",
            media_desc: "Automated SMS, email nurturing, and AI appointment setters. Your leads get followed up instantly—24/7.",
            media_cta: "See the AI Flow",
        },
        about: {
            tag: "Who We Are",
            h2: "Built by an",
            h2_sub: "Engineer.",
            founder: "Application Engineer",
            p: "LGT Media was founded by Jeffrey Fung, a full-time Application Engineer with deep expertise in Power Platform, Python, and enterprise systems. Every automation we build is backed by real-world IT experience—not just marketing hype.",
            it_h: "Enterprise DNA",
            it_p: "Custom connectors, bi-directional syncs, and production-grade workflows.",
            media_h: "AI-Powered",
            media_p: "Lead nurturing flows that convert while you sleep.",
        },
        contact: {
            h2: "Ready to",
            h2_sub: "Automate?",
            p: "Tell us what's eating up your time. We'll show you how to automate it.",
            email_tag: "Email Us",
            call_tag: "Call Direct",
            form: {
                name: "Your Name",
                email: "Work Email",
                interest: "What do you need?",
                vision: "What's your biggest bottleneck?",
                vision_p: "E.g., 'We spend 5 hours/week manually syncing data...'",
                submit: "Get Your Free Audit",
                options: ["Workflow Automation", "AI Lead Nurturing", "Full Automation Stack"],
            },
        },
        testimonials: {
            tag: "Client Results",
            h2: "What Clients Say",
            p: "Real results from real automation projects.",
        },
        footer: {
            tagline: "We build the automation that runs your business—so you can focus on growth.",
            nav: "Navigation",
            social: "Social",
            copyright: "LGT Media",
            motto: "Engineered for Efficiency",
        }
    },
    nl: {
        nav: {
            services: "Diensten",
            about: "Over ons",
            contact: "Contact",
            cta: "Plan een Gesprek",
        },
        hero: {
            tag: "Automatisering Consultancy",
            h1: "WIJ AUTOMATISEREN",
            h1_sub: "UW GROEI.",
            p: "Custom Power Platform workflows. Python-integraties. AI-gestuurde lead systemen. Wij bouwen de automatisering die uw bedrijf draait—zodat u dat niet hoeft te doen.",
            cta_primary: "Vraag een Automatisering Audit",
            cta_secondary: "Bekijk Hoe Het Werkt",
        },
        services: {
            tag: "Wat Wij Bouwen",
            h2: "Automatisering Die Werkt.",
            p: "Van enterprise integraties tot AI lead nurturing—wij bouwen systemen die tijd besparen en omzet verhogen.",
            it_title: "Workflow Automatisering",
            it_desc: "Power Platform, Python, en custom connectors. Wij synchroniseren uw systemen, automatiseren uw processen, en elimineren handmatig werk.",
            it_cta: "Ontdek Integraties",
            media_title: "AI Lead Systemen",
            media_desc: "Geautomatiseerde SMS, email nurturing, en AI afspraken setters. Uw leads worden direct opgevolgd—24/7.",
            media_cta: "Bekijk de AI Flow",
        },
        about: {
            tag: "Wie Wij Zijn",
            h2: "Gebouwd door een",
            h2_sub: "Engineer.",
            founder: "Application Engineer",
            p: "LGT Media is opgericht door Jeffrey Fung, een fulltime Application Engineer met diepgaande expertise in Power Platform, Python, en enterprise systemen. Elke automatisering die wij bouwen wordt ondersteund door echte IT-ervaring—niet alleen marketing hype.",
            it_h: "Enterprise DNA",
            it_p: "Custom connectors, bi-directionele syncs, en productie-grade workflows.",
            media_h: "AI-Powered",
            media_p: "Lead nurturing flows die converteren terwijl u slaapt.",
        },
        contact: {
            h2: "Klaar om te",
            h2_sub: "Automatiseren?",
            p: "Vertel ons wat uw tijd opslokt. Wij laten zien hoe u het kunt automatiseren.",
            email_tag: "Email Ons",
            call_tag: "Bel Direct",
            form: {
                name: "Uw Naam",
                email: "Zakelijk E-mailadres",
                interest: "Wat heeft u nodig?",
                vision: "Wat is uw grootste bottleneck?",
                vision_p: "Bijv. 'We besteden 5 uur/week aan handmatig data synchroniseren...'",
                submit: "Vraag Uw Gratis Audit Aan",
                options: ["Workflow Automatisering", "AI Lead Nurturing", "Volledige Automatisering Stack"],
            },
        },
        testimonials: {
            tag: "Klantresultaten",
            h2: "Wat Klanten Zeggen",
            p: "Echte resultaten van echte automatiseringsprojecten.",
        },
        footer: {
            tagline: "Wij bouwen de automatisering die uw bedrijf draait—zodat u zich kunt focussen op groei.",
            nav: "Navigatie",
            social: "Sociaal",
            copyright: "LGT Media",
            motto: "Ontworpen voor Efficiëntie",
        }
    },
};

type ContextType = {
    lang: Language;
    setLang: (lang: Language) => void;
    t: any;
};

const LanguageContext = createContext<ContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLang] = useState<Language>("en");

    const t = translations[lang];

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useI18n must be used within a LanguageProvider");
    }
    return context;
}
