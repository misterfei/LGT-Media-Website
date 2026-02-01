"use client";

import Link from "next/link";
import { Linkedin, Twitter, Github, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="py-16 border-t border-foreground/10 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
                <Zap className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-foreground">
                LGT <span className="text-brand-blue">Media</span>
              </span>
            </Link>
            <p className="text-foreground/50 max-w-sm leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t.footer.nav}</h4>
            <ul className="space-y-3 text-sm text-foreground/60">
              <li><Link href="#services" className="hover:text-brand-blue transition-colors">Services</Link></li>
              <li><Link href="#about" className="hover:text-brand-blue transition-colors">About</Link></li>
              <li><Link href="#contact" className="hover:text-brand-blue transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t.footer.social}</h4>
            <div className="flex space-x-3">
              {[
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Github, href: "#" }
              ].map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-foreground/5 border border-foreground/10 rounded-lg flex items-center justify-center hover:bg-brand-blue hover:border-brand-blue hover:text-white text-foreground/60 transition-all"
                >
                  <social.icon size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-foreground/5 text-sm text-foreground/40">
          <span>© {new Date().getFullYear()} {t.footer.copyright}. All rights reserved.</span>
          <span className="mt-4 md:mt-0">{t.footer.motto}</span>
        </div>
      </div>
    </footer>
  );
}
