import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://lgtmedia.com"; // Update with your actual domain

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "LGT Media | Automation Consultancy Belgium",
        template: "%s | LGT Media",
    },
    description: "Custom Power Platform workflows, Python integrations, and AI-driven lead systems. We build the automation that runs your business. Based in Belgium.",
    keywords: [
        "automation consultancy",
        "Power Platform",
        "Power Automate",
        "workflow automation",
        "AI lead nurturing",
        "business automation Belgium",
        "custom connectors",
        "SharePoint integration",
        "enterprise automation",
        "LGT Media",
    ],
    authors: [{ name: "Jeffrey Fung", url: siteUrl }],
    creator: "Jeffrey Fung",
    publisher: "LGT Media",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "en_BE",
        url: siteUrl,
        siteName: "LGT Media",
        title: "LGT Media | Automation Consultancy",
        description: "Custom Power Platform workflows, Python integrations, and AI-driven lead systems. We build the automation that runs your business.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "LGT Media - Automation Consultancy",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "LGT Media | Automation Consultancy",
        description: "Custom Power Platform workflows, Python integrations, and AI-driven lead systems.",
        images: ["/og-image.png"],
        creator: "@lgtmedia",
    },
    alternates: {
        canonical: siteUrl,
        languages: {
            "en": siteUrl,
            "nl": `${siteUrl}/nl`,
        },
    },
    category: "technology",
};

// JSON-LD Structured Data
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LGT Media",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: "Automation consultancy specializing in Power Platform, Python integrations, and AI-driven lead systems.",
    founder: {
        "@type": "Person",
        name: "Jeffrey Fung",
        jobTitle: "Application Engineer",
    },
    address: {
        "@type": "PostalAddress",
        addressCountry: "BE",
    },
    sameAs: [
        "https://linkedin.com/company/lgtmedia",
        "https://github.com/lgtmedia",
    ],
    contactPoint: {
        "@type": "ContactPoint",
        email: "hello@lgtmedia.com",
        contactType: "customer service",
    },
    areaServed: ["BE", "NL", "EU"],
    serviceType: ["Workflow Automation", "AI Lead Nurturing", "Power Platform Development"],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className={`${inter.className} bg-background text-foreground antialiased`}>
                <LanguageProvider>
                    {children}
                </LanguageProvider>
            </body>
        </html>
    );
}
