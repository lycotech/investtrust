import type { Metadata } from "next";
import { BarChart3, Shield, TrendingUp, Building2, Landmark, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Investment Solutions",
  description:
    "Institutional-grade investment solutions including portfolio management, fixed income strategies, equities, alternative investments, and treasury management.",
  alternates: { canonical: "https://www.investtrustam.com/solutions" },
  openGraph: {
    title: "Investment Solutions | Invest Trust Asset Management",
    description: "Institutional-grade investment strategies for sophisticated investors.",
    url: "https://www.investtrustam.com/solutions",
  },
};

const solutions = [
  {
    id: "portfolio",
    icon: BarChart3,
    title: "Portfolio Management",
    tagline: "Bespoke Discretionary & Advisory Mandates",
    description:
      "We offer both discretionary portfolio management and advisory services tailored to the specific risk profile, return objectives, and liquidity requirements of each client. Our portfolios are constructed using a rigorous asset allocation framework and monitored continuously.",
    features: [
      "Customised investment policy statements",
      "Multi-asset discretionary mandates",
      "Risk-budgeted portfolio construction",
      "Regular performance attribution reporting",
      "Benchmark-relative and absolute return strategies",
      "Dedicated portfolio management team",
    ],
    clients: ["Family Offices", "HNIs", "Foundations"],
  },
  {
    id: "fixed-income",
    icon: Shield,
    title: "Fixed Income Strategies",
    tagline: "Stability, Income & Capital Preservation",
    description:
      "Our fixed income platform covers the full spectrum of the debt capital markets — from sovereign bonds and investment-grade credit to money market instruments. We apply active management to generate superior risk-adjusted returns while prioritising capital safety.",
    features: [
      "Government and sovereign bond portfolios",
      "Investment-grade corporate credit",
      "Short-duration money market strategies",
      "Inflation-linked bond strategies",
      "Emerging market debt",
      "Duration management overlays",
    ],
    clients: ["Pension Funds", "Insurance", "Corporates"],
  },
  {
    id: "equities",
    icon: TrendingUp,
    title: "Equities & Growth Strategies",
    tagline: "Quality Companies. Sustainable Growth.",
    description:
      "Our equity strategies focus exclusively on high-quality businesses with durable competitive advantages, strong balance sheets, and sustainable earnings growth. We are long-term, conviction-based investors — not traders.",
    features: [
      "Fundamental, bottom-up stock selection",
      "Quality-and-value investment framework",
      "Concentrated, high-conviction portfolios",
      "Global and regional equity mandates",
      "Dividend-focused income strategies",
      "ESG-integrated equity screening",
    ],
    clients: ["HNIs", "Endowments", "Family Offices"],
  },
  {
    id: "alternatives",
    icon: Building2,
    title: "Alternative Investments",
    tagline: "Diversification Beyond Traditional Markets",
    description:
      "For qualifying institutional and sophisticated investors, we provide access to carefully selected alternative investment opportunities including private equity co-investments, private credit, infrastructure, and structured products.",
    features: [
      "Private equity co-investments",
      "Private credit and direct lending",
      "Infrastructure and real assets",
      "Structured credit products",
      "Multi-alternative fund of funds access",
      "Liquidity-matched portfolio integration",
    ],
    clients: ["Institutional Investors", "Sovereign Funds", "Family Offices"],
  },
  {
    id: "treasury",
    icon: Landmark,
    title: "Treasury & Liquidity Management",
    tagline: "Optimising Corporate Cash & Short-Term Capital",
    description:
      "We provide structured treasury and liquidity management solutions for corporate treasuries, financial institutions, and government entities. Our focus is on capital safety, regulatory compliance, and yield optimisation within defined risk parameters.",
    features: [
      "Corporate cash management portfolios",
      "Short-term investment mandates",
      "Counterparty risk monitoring",
      "Regulatory capital-compliant structures",
      "Multi-currency liquidity solutions",
      "Cash flow matching strategies",
    ],
    clients: ["Corporates", "Banks", "Government Agencies"],
  },
];

export default function SolutionsPage() {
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
              <span className="text-gold/80 text-xs font-semibold tracking-[0.2em] uppercase">Investment Solutions</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl text-balance">
              Institutional-Grade Investment Solutions
            </h1>
            <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed">
              A comprehensive suite of investment strategies, each built on rigorous research,
              disciplined risk management, and a long-term perspective.
            </p>
            <Button href="/consultation" variant="gold" size="lg" className="mt-8">
              Schedule a Strategy Session
            </Button>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Solutions */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="space-y-24">
            {solutions.map((solution, i) => (
              <div
                key={solution.id}
                id={solution.id}
                className={`grid lg:grid-cols-2 gap-14 items-start ${i % 2 !== 0 ? "lg:direction-rtl" : ""}`}
              >
                <AnimatedSection direction={i % 2 === 0 ? "left" : "right"}>
                  <div className="p-2.5 bg-sovereign/8 dark:bg-sovereign/20 rounded-lg w-fit mb-6">
                    <solution.icon className="w-6 h-6 text-sovereign dark:text-sovereign-200" />
                  </div>
                  <p className="text-xs text-gold font-semibold tracking-wider uppercase mb-2">
                    {solution.tagline}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground leading-tight mb-5">
                    {solution.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {solution.description}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    {solution.clients.map((client) => (
                      <span
                        key={client}
                        className="text-xs font-medium text-sovereign dark:text-sovereign-200 bg-sovereign/8 dark:bg-sovereign/20 px-3 py-1.5 rounded-full"
                      >
                        {client}
                      </span>
                    ))}
                  </div>
                  <Button href="/consultation" variant="primary" className="mt-8">
                    Discuss This Solution
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </AnimatedSection>

                <AnimatedSection direction={i % 2 === 0 ? "right" : "left"}>
                  <div className="bg-subtle-pattern rounded-xl border border-border p-8">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-5">
                      Key Features
                    </p>
                    <ul className="space-y-3">
                      {solution.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-sovereign dark:text-sovereign-300 mt-0.5 shrink-0" />
                          <span className="text-sm text-foreground/80">{feature}</span>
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

      {/* CTA */}
      <section className="section-padding-sm bg-sovereign-700">
        <div className="container-site text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white text-balance max-w-xl mx-auto">
              Not Sure Which Solution Fits Your Objectives?
            </h2>
            <p className="text-white/60 mt-4 text-base max-w-lg mx-auto">
              Our senior advisors will take the time to understand your unique situation and recommend the most appropriate strategy.
            </p>
            <Button href="/consultation" variant="gold" size="lg" className="mt-8">
              Schedule a Strategy Session
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
