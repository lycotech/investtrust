import type { Metadata } from "next";
import { Search, PieChart, AlertTriangle, FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Our Investment Approach",
  description:
    "A disciplined, risk-first investment framework combining research-driven decisions, strategic asset allocation, robust risk management, and institutional-grade transparency.",
  alternates: { canonical: "https://www.investtrustam.com/approach" },
  openGraph: {
    title: "Our Investment Approach | Invest Trust Asset Management",
    description: "A disciplined, risk-first investment framework for long-term capital stewardship.",
    url: "https://www.investtrustam.com/approach",
  },
};

const pillars = [
  {
    number: "01",
    icon: Search,
    title: "Research-Driven Decisions",
    description:
      "Our investment process begins with deep, independent research. We combine top-down macroeconomic analysis with bottom-up fundamental research to form high-conviction views on asset classes, sectors, and individual securities.",
    details: [
      "Global macroeconomic scenario analysis",
      "Sector rotation and thematic research",
      "Independent credit and equity research",
      "Quantitative factor analysis",
      "Third-party research integration",
    ],
  },
  {
    number: "02",
    icon: PieChart,
    title: "Strategic Asset Allocation",
    description:
      "Portfolio construction is a disciplined process that begins with a client's risk tolerance, return objectives, and investment horizon. We dynamically adjust allocations based on changing market conditions and risk-return signals.",
    details: [
      "Client-specific investment policy frameworks",
      "Risk-budgeted asset allocation models",
      "Dynamic tactical overlay strategies",
      "Diversification across geographies and asset classes",
      "Currency and duration management",
    ],
  },
  {
    number: "03",
    icon: AlertTriangle,
    title: "Risk Management",
    description:
      "Risk management is not a compliance function at Invest Trust — it is the foundation of our investment process. We apply a multi-layered framework to identify, measure, monitor, and mitigate risk at every level of the portfolio.",
    details: [
      "Continuous portfolio risk monitoring",
      "Value-at-Risk (VaR) and Expected Shortfall modelling",
      "Stress testing and scenario analysis",
      "Downside protection strategies",
      "Concentration risk controls",
    ],
  },
  {
    number: "04",
    icon: FileText,
    title: "Transparency & Reporting",
    description:
      "We believe clients deserve complete visibility into how their capital is managed. Our reporting standards match the expectations of the most demanding institutional investors globally.",
    details: [
      "Institutional-grade performance attribution",
      "Full portfolio transparency and look-through",
      "ESG integration and reporting",
      "Regulatory and compliance reporting",
      "Custom reporting for specific mandates",
    ],
  },
];

const processSteps = [
  { step: "1", title: "Mandate Definition", desc: "We work with clients to define clear investment objectives, risk parameters, return targets, and liquidity requirements." },
  { step: "2", title: "Research & Analysis", desc: "Our investment team conducts comprehensive macroeconomic and fundamental research to identify opportunities consistent with the mandate." },
  { step: "3", title: "Portfolio Construction", desc: "Assets are selected and weighted using a risk-budgeting framework ensuring diversification and alignment with mandate objectives." },
  { step: "4", title: "Risk Review", desc: "The Investment Committee conducts an independent review of all proposed portfolios before deployment of client capital." },
  { step: "5", title: "Execution", desc: "We execute with care, minimising market impact and transaction costs through best execution practices." },
  { step: "6", title: "Monitoring & Rebalancing", desc: "Portfolios are continuously monitored against benchmarks and risk parameters, with disciplined rebalancing when required." },
];

export default function ApproachPage() {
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
                Investment Philosophy
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl text-balance">
              A Disciplined, Risk-First Investment Framework
            </h1>
            <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed">
              Our approach has been tested through multiple market cycles. It is not reactive — it is systematic,
              research-driven, and grounded in a deep respect for the responsibility of managing client capital.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Philosophy Block */}
      <section className="section-padding-sm bg-background border-b border-border">
        <div className="container-site">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <blockquote className="font-serif text-2xl sm:text-3xl text-foreground leading-relaxed italic">
                &ldquo;We believe that the best long-term investment returns are not achieved by taking
                the most risk, but by taking only the risks that are well understood, properly
                compensated, and rigorously controlled.&rdquo;
              </blockquote>
              <p className="text-sm text-muted-foreground mt-6 font-medium">
                — Invest Trust Investment Committee
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Our Framework"
              title="Four Pillars of Our Investment Process"
              subtitle="Each pillar is interdependent — together they form a comprehensive and repeatable investment management system."
            />
          </AnimatedSection>

          <div className="space-y-16">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.number}
                className={`grid lg:grid-cols-2 gap-12 items-start ${i % 2 !== 0 ? "" : ""}`}
              >
                <AnimatedSection direction={i % 2 === 0 ? "left" : "right"} className={i % 2 !== 0 ? "lg:order-2" : ""}>
                  <div className="flex items-start gap-5">
                    <span className="font-serif text-6xl font-bold text-sovereign/10 dark:text-white/8 leading-none shrink-0">
                      {pillar.number}
                    </span>
                    <div>
                      <div className="p-2.5 bg-sovereign/8 dark:bg-sovereign/20 rounded-lg w-fit mb-4">
                        <pillar.icon className="w-5 h-5 text-sovereign dark:text-sovereign-200" />
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground mb-4">
                        {pillar.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>

                <AnimatedSection direction={i % 2 === 0 ? "right" : "left"} className={i % 2 !== 0 ? "lg:order-1" : ""}>
                  <div className="bg-subtle-pattern rounded-xl border border-border p-7">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                      How We Apply This
                    </p>
                    <ul className="space-y-3">
                      {pillar.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 bg-gold rounded-full mt-2 shrink-0" />
                          <span className="text-sm text-foreground/80">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Process */}
      <section className="section-padding bg-subtle-pattern">
        <div className="container-site">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Investment Process"
              title="From Mandate to Portfolio: Our Six-Step Process"
              subtitle="A clear, repeatable process ensures consistency, accountability, and discipline at every stage of managing your capital."
              align="center"
            />
          </AnimatedSection>
          <AnimatedGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.08}>
            {processSteps.map((step) => (
              <AnimatedItem key={step.step}>
                <div className="card-elevated p-6 h-full">
                  <div className="w-9 h-9 rounded-full bg-sovereign text-white flex items-center justify-center text-sm font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-serif font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-sovereign-700">
        <div className="container-site text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white text-balance max-w-xl mx-auto">
              See Our Approach in Action
            </h2>
            <p className="text-white/60 mt-4 text-base max-w-lg mx-auto">
              Schedule a strategy session to learn how our investment framework can be applied to your specific mandates and objectives.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Button href="/consultation" variant="gold" size="lg">Book a Consultation</Button>
              <Button href="/governance" variant="outline" size="lg">
                Our Governance Framework
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
