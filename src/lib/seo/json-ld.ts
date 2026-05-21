import { siteConfig } from "@/config/site";
import type { PortfolioData } from "@/types/content";

export function personJsonLd(data: PortfolioData) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.profile.name,
    jobTitle: data.profile.role,
    description: data.profile.summary,
    url: siteConfig.url,
    email: data.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: data.contact.location
    },
    sameAs: data.contact.socialLinks.map((link) => link.href),
    knowsAbout: data.skills.map((skill) => skill.name),
    hasOccupation: {
      "@type": "Occupation",
      name: data.profile.role
    }
  };
}

export function websiteJsonLd(data: PortfolioData) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: data.profile.name
    }
  };
}

