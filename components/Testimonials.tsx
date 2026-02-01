"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Testimonials() {
    const { t } = useI18n();

    // Placeholder testimonials - replace with real ones later
    const testimonials = [
        {
            name: "Client Name",
            role: "Operations Manager",
            company: "Construction Co.",
            quote: "The SharePoint-Trimble integration saved us hours every week. The automation just works—no more manual data entry.",
            rating: 5,
        },
        {
            name: "Your Next Client",
            role: "Business Owner",
            company: "Your Industry",
            quote: "Add your next testimonial here. Showcase the results you've delivered.",
            rating: 5,
        },
        {
            name: "Future Partner",
            role: "CEO",
            company: "Growing Business",
            quote: "Space for another success story. Let your work speak for itself.",
            rating: 5,
        },
    ];

    return (
        <section id="testimonials" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-green/10 border border-brand-green/20 text-sm font-semibold text-brand-green mb-6"
                    >
                        <Star className="w-4 h-4" />
                        <span>{t.testimonials?.tag || "Client Results"}</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
                        {t.testimonials?.h2 || "What Clients Say"}
                    </h2>
                    <p className="text-lg text-foreground/60">
                        {t.testimonials?.p || "Real results from real automation projects."}
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-foreground/5 border border-foreground/10 rounded-2xl p-8 relative"
                        >
                            <Quote className="w-10 h-10 text-brand-blue/20 absolute top-6 right-6" />

                            {/* Stars */}
                            <div className="flex space-x-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-brand-blue fill-brand-blue" />
                                ))}
                            </div>

                            <p className="text-foreground/80 mb-6 leading-relaxed">
                                "{testimonial.quote}"
                            </p>

                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-brand-blue/10 rounded-full flex items-center justify-center text-sm font-bold text-brand-blue">
                                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-foreground/50">{testimonial.role}, {testimonial.company}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
