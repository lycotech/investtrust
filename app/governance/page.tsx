import type { Metadata } from "next";
import { Shield, Scale, FileSearch, Users2, AlertTriangle, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Governance & Risk",
  description:
    "Strong governance and robust risk oversight at Invest Trust Asset Management — investment committee oversight, risk monitoring frameworks, compliance, and regulatory adherence.",
  alternates: { canonical: "https://www.investtrustam.com/governance" },
  openGraph: {
    title: "Governance & Risk | Invest Trust Asset Management",
    description: "Strong governance and robust risk oversight for institutional investors.",
    url: "https://www.investtrustam.com/governance",
  },
};

const governancePillars = [
  {
    icon: Users2,
    title: "Investment Committee Oversight",
    description:
      "Our Investment Committee comprises senior investment professionals and independent advisors who provide oversight of all portfolio management decisions. The committee meets regularly to review market conditions, risk exposures, and investment strategy.",
    details: [
      "Quarterly full portfolio review and mandate compliance check",
      "Monthly macroeconomic and strategy review",
      "Independent member representation on all key committees",
      "Documented decision-making trails for all investment approvals",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Risk Monitoring Framework",
    description:
      "Risk is managed through a real-time, multi-layered monitoring framework that tracks market risk, credit risk, liquidity risk, and operational risk across all mandates. Risk alerts trigger defined escalation protocols.",
    details: [
      "Real-time portfolio risk analytics dashboard",
      "Value-at-Risk (VaR) and Expected Shortfall monitoring",
      "Liquidity stress testing and scenario analysis",
      "Counterparty and credit risk limits enforcement",
    ],
  },
  {
    icon: Scale,
    title: "Compliance & Regulatory Adherence",
    description:
      "We maintain a rigorous compliance programme aligned with all applicable regulations. Our dedicated compliance team ensures that all activities meet regulatory requirements, and that client mandates are implemented within defined parameters.",
    details: [
      "Full regulatory capital markets compliance",
      "Anti-money laundering (AML) and KYC procedures",
      "Regular regulatory reporting and audit submissions",
      "Ongoing compliance training and attestation",
    ],
  },
  {
    icon: FileSearch,
    title: "Internal Audit Structure",
    description:
      "An independent internal audit function provides a third line of defence, reviewing the adequacy and effectiveness of our governance framework, risk controls, and compliance procedures.",
    details: [
      "Annual independent audit of all business lines",
      "Quarterly operational risk assessments",
      "External audit and attestation programmes",
      "Board-level audit committee oversight",
    ],
  },
  {
    icon: Lock,
    title: "Operational Risk Controls",
    description:
      "We maintain robust operational risk controls across all business functions, including trade execution, settlement, data management, and technology infrastructure, to protect client assets and data.",
    details: [
      "Segregation of duties across front, middle, and back office",
      "Business continuity and disaster recovery planning",
      "Cybersecurity and data protection framework",
      "Third-party vendor risk management",
    ],
  },
  {
    icon: Shield,
    title: "Client Asset Protection",
    description:
      "Client assets are held with reputable, regulated custodians under strict custody arrangements. We maintain complete segregation of client assets from firm assets at all times.",
    details: [
      "Assets held with independent, regulated custodians",
      "Regular reconciliation and asset verification",
      "Client asset protection insurance coverage",
      "Strict custody documentation standards",
    ],
  },
];

export default function GovernancePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-shield-gradient pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-shield-gradient" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative container-site">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold/80 text-xs font-semibold tracking-[0.2em] uppercase">
                Governance & Risk Oversight
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl text-balance">
              Strong Governance. Robust Risk Oversight.
            </h1>
            <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed">
              We operate under strict internal controls, compliance frameworks, and independent risk review processes
              to ensure transparency, accountability, and regulatory alignment across all client mandates.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Governance Statement */}
      <section className="section-padding-sm bg-background border-b border-border">
        <div className="container-site">
          <AnimatedSection>
            <div className="grid lg:grid-cols-3 gap-10 items-start">
              <div className="lg:col-span-2">
                <SectionHeading
                  eyebrow="Our Governance Commitment"
                  title="Accountability to Clients Is Non-Negotiable"
                />
                <p className="text-muted-foreground leading-relaxed">
                  Governance at Invest Trust Asset Management is not a compliance exercise — it is a foundational
                  commitment to how we operate. We hold ourselves to institutional standards of accountability,
                  transparency, and fiduciary responsibility in every interaction with clients and in every
                  investment decision we make.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Our three-tier risk and governance framework — comprising the Investment Committee, Risk
                  Management function, and Internal Audit — provides robust independent oversight of all
                  investment activities and ensures that client interests are always protected.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Three-Tier Governance", desc: "Investment, Risk, Audit" },
                  { label: "Independent Oversight", desc: "External committee members" },
                  { label: "Real-Time Monitoring", desc: "Risk analytics platform" },
                  { label: "Full Transparency", desc: "Client-facing reporting" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-4 rounded-lg bg-subtle-pattern border border-border">
                    <div className="w-1.5 h-8 bg-sovereign rounded-full shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Governance Pillars */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Framework"
              title="Our Governance & Risk Framework"
              subtitle="Six interconnected disciplines that together form a comprehensive, institutional-grade governance architecture."
            />
          </AnimatedSection>
          <AnimatedGroup className="grid md:grid-cols-2 gap-6" stagger={0.08}>
            {governancePillars.map((pillar) => (
              <AnimatedItem key={pillar.title}>
                <div className="card-elevated p-7 h-full">
                  <div className="p-2.5 bg-sovereign/8 dark:bg-sovereign/20 rounded-lg w-fit mb-5">
                    <pillar.icon className="w-5 h-5 text-sovereign dark:text-sovereign-200" />
                  </div>
                  <h3 className="font-serif font-semibold text-xl text-foreground mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                  <ul className="space-y-2">
                    {pillar.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <div className="w-1 h-1 bg-gold rounded-full mt-2 shrink-0" />
                        <span className="text-xs text-foreground/70">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* Compliance Disclaimer */}
      <section className="section-padding-sm bg-subtle-pattern border-y border-border">
        <div className="container-site">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto">
              <p className="text-xs text-gold font-semibold tracking-wider uppercase mb-3">
                Regulatory Disclosure
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Invest Trust Asset Management operates in compliance with applicable investment management
                regulations in all jurisdictions in which it operates. The firm maintains all required
                registrations and licences. Investment products offered by Invest Trust Asset Management are
                subject to market risk. Past performance does not guarantee future results. The value of investments
                may decrease as well as increase. All investments involve risk, including the possible loss of principal.
                This information is provided for informational purposes only and does not constitute investment advice
                or a solicitation to buy or sell any securities.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-sovereign-700">
        <div className="container-site text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white text-balance max-w-xl mx-auto">
              Governance You Can Rely On
            </h2>
            <p className="text-white/60 mt-4 text-base max-w-lg mx-auto">
              Speak with our compliance and governance team to understand how our framework protects your capital.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Button href="/consultation" variant="gold" size="lg">Book a Consultation</Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact Our Team
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
