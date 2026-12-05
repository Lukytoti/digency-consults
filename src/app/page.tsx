import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { ToolStackSection } from "@/components/sections/ToolStackSection";
import { ProblemsSection } from "@/components/sections/ProblemsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HowIHelp } from "@/components/sections/HowIHelp";
import { CaseStudyHighlights } from "@/components/sections/CaseStudyHighlights";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { CertificationsPreview } from "@/components/sections/CertificationsPreview";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { siteConfig } from "@/lib/site-config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon.svg`,
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
      url: siteConfig.founder.linkedin,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.contact.email,
      contactType: "customer service",
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.twitter,
      siteConfig.social.youtube,
      siteConfig.social.instagram,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <aside className="container my-5 max-w-6xl">
        <Link
          href="/services/ai-receptionist-plumbing-heating"
          className="block rounded-xl border border-[#a0252d]/25 bg-[#f6f0e5] px-5 py-4 font-semibold text-[#a0252d] hover:underline"
        >
          On the tools? See AI call answering for UK plumbers and heating engineers.
        </Link>
      </aside>
      <ToolStackSection />
      <ProblemsSection />
      <ServicesSection limit={6} />
      <FeaturedProjects />
      <HowIHelp />
      <ResultsSection />
      <CaseStudyHighlights />
      <SocialProofSection />
      <CertificationsPreview />
      <TestimonialsSection limit={6} />
      <FAQ />
      <CTASection />
    </>
  );
}
