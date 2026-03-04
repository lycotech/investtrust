import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  TrendingUp,
  BarChart3,
  Building2,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";
import { StatCard } from "@/components/ui/StatCard";
import { TrustBadge } from "@/components/ui/TrustBadge";

export const metadata: Metadata = {
  title: "Invest Trust Asset Management | Capital Preservation & Institutional Investing",
  description:
    "Invest Trust Asset Management is a disciplined investment firm focused on capital preservation, risk-adjusted returns, and long-term value creation for institutions and sophisticated investors.",
  alternates: { canonical: "https://www.investtrustam.com" },
};

const solutions = [
  {
    icon: BarChart3,
    title: "Portfolio Management",
    description:
      "Discretionary and advisory mandates tailored to institutional and high-net-worth investors with a focus on risk-adjusted returns.",
    href: "/solutions#portfolio",
  },
  {
    icon: Shield,
    title: "Fixed Income Strategies",
    description:
      "Actively managed bond and money market solutions focused on capital stability and consistent income generation.",
    href: "/solutions#fixed-income",
  },
  {
    icon: TrendingUp,
    title: "Equities & Growth",
    description:
      "Selective exposure to high-quality companies with strong fundamentals, competitive moats, and sustainable earnings.",
    href: "/solutions#equities",
  },
  {
    icon: Building2,
    title: "Alternative Investments",
    description:
      "Diversified access to private markets and structured opportunities designed for sophisticated investors.",
    href: "/solutions#alternatives",
  },
];

const principles = [
  {
    number: "01",
    title: "Capital Preservation",
    description:
      "We treat the protection of capital as the primary mandate. Performance is a consequence of discipline, not speculation.",
  },
  {
    number: "02",
    title: "Research-Driven Decisions",
    description:
      "Every investment decision is rooted in deep macroeconomic analysis, sector research, and rigorous due diligence.",
  },
  {
    number: "03",
    title: "Risk-First Framework",
    description:
      "Continuous downside monitoring, stress testing, and scenario analysis are embedded in our investment process.",
  },
  {
    number: "04",
    title: "Long-Term Stewardship",
    description:
      "We manage capital across market cycles with patience, conviction, and an unwavering fiduciary commitment.",
  },
];

const clientTypes = [
  "High-Net-Worth Individuals",
  "Family Offices",
  "Pension Funds",
  "Institutional Investors",
  "Corporate Treasuries",
  "Government Agencies",
  "Foundations & Endowments",
  "Insurance Companies",
];

const insights = [
  {
    category: "Market Outlook",
    title: "Global Fixed Income in 2025: Navigating the Rate Transition",
    date: "February 2025",
    readTime: "8 min read",
    href: "/insights/global-fixed-income-2025",
  },
  {
    category: "Macro Commentary",
    title: "Emerging Market Resilience: Opportunities Amid Uncertainty",
    date: "January 2025",
    readTime: "6 min read",
    href: "/insights/emerging-market-resilience",
  },
  {
    category: "Quarterly Review",
    title: "Q4 2024 Investment Review: Positioning for 2025",
    date: "January 2025",
    readTime: "10 min read",
    href: "/insights/q4-2024-review",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section — background matches the logo's shield gradient */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-shield-gradient">
        <div className="absolute inset-0">
          {/* Logo-inspired diagonal light sweep */}
          <div className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          />
          {/* Brand-blue glow matching shield top colour */}
          <div className="absolute top-0 left-1/4 w-2/3 h-1/2 bg-brand-light/10 rounded-full blur-3xl" />
          {/* Deep indigo glow matching shield bottom */}
          <div className="absolute bottom-0 right-0 w-1/2 h-2/3 bg-brand-dark/30 rounded-tl-[120px] blur-3xl" />
          {/* Diagonal stripe hint — echoes the logo mark */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: `repeating-linear-gradient(
                -30deg,
                transparent,
                transparent 40px,
                rgba(255,255,255,0.6) 40px,
                rgba(255,255,255,0.6) 44px
              )`,
            }}
          />
        </div>

        <div className="relative container-site w-full pt-28 pb-20 lg:pt-36 lg:pb-28">
          <div className="max-w-4xl">
            <AnimatedSection delay={0}>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-10 bg-gold" />
                <span className="text-gold/90 text-xs font-semibold tracking-[0.2em] uppercase">
                  Institutional Asset Management
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08] tracking-tight text-balance">
                Preserving Capital.{" "}
                <span className="text-gold">Growing Wealth.</span>{" "}
                Building Long-Term Trust.
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="mt-7 text-lg sm:text-xl text-white/65 leading-relaxed max-w-2xl">
                Invest Trust Asset Management is a disciplined investment firm focused on
                capital preservation, risk-adjusted returns, and long-term value creation
                for institutions and sophisticated investors.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex flex-wrap gap-4 mt-10">
                <Button href="/consultation" size="lg" variant="gold">
                  Book a Consultation
                </Button>
                <Button href="/solutions" size="lg" variant="outline">
                  Explore Our Solutions
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-5">
                {[
                  "Institutional-grade governance",
                  "Risk-first philosophy",
                  "Long-term capital stewardship",
                  "Independent investment discipline",
                ].map((badge) => (
                  <TrustBadge key={badge} label={badge} light />
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </section>

      {/* Stats Bar — vivid brand blue matching the logo text colour */}
      <section className="bg-sovereign py-10">
        <div className="container-site">
          <AnimatedGroup className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/10">
            {[
              { value: "25+", label: "Years of Experience", description: "Across market cycles" },
              { value: "$4.2B+", label: "Assets Under Management", description: "Institutional capital" },
              { value: "98%", label: "Client Retention Rate", description: "Long-term relationships" },
              { value: "40+", label: "Institutional Clients", description: "Global portfolio" },
            ].map((stat) => (
              <AnimatedItem key={stat.label} className="pl-8 first:pl-0">
                <StatCard {...stat} light />
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <SectionHeading
                eyebrow="Who We Are"
                title="An Independent Firm Built on Disciplined Investment Management"
                subtitle="Invest Trust Asset Management is committed to delivering sustainable, risk-managed returns. We combine disciplined research, macroeconomic insight, and strategic asset allocation to protect and grow client capital across market cycles."
              />
              <blockquote className="mt-8 pl-5 border-l-2 border-gold">
                <p className="font-serif text-xl italic text-foreground/80">
                  &ldquo;Capital preservation comes first. Performance follows discipline.&rdquo;
                </p>
                <cite className="block mt-3 text-sm text-muted-foreground not-italic font-medium">
                  — Investment Philosophy, Invest Trust Asset Management
                </cite>
              </blockquote>
              <div className="flex gap-4 mt-8">
                <Button href="/about" variant="primary">
                  Learn About Us
                </Button>
                <Button href="/approach" variant="ghost">
                  Our Investment Approach
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="grid grid-cols-2 gap-4">
                {principles.map((p) => (
                  <div
                    key={p.number}
                    className="card-elevated p-6 rounded-lg group hover:border-sovereign/20 dark:hover:border-sovereign/30 transition-all"
                  >
                    <span className="font-serif text-3xl font-bold text-sovereign/15 dark:text-white/10 group-hover:text-sovereign/25 transition-colors">
                      {p.number}
                    </span>
                    <h3 className="font-serif font-semibold text-sm mt-2 text-foreground">
                      {p.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Investment Solutions */}
      <section className="section-padding bg-subtle-pattern">
        <div className="container-site">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Investment Solutions"
              title="Institutional-Grade Investment Solutions"
              subtitle="We offer a comprehensive suite of investment strategies designed to meet the complex needs of sophisticated investors and institutions."
              align="center"
            />
          </AnimatedSection>

          <AnimatedGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.08}>
            {solutions.map((solution) => (
              <AnimatedItem key={solution.title}>
                <Link
                  href={solution.href}
                  className="group block card-elevated p-7 h-full hover:border-sovereign/20 dark:hover:border-sovereign/30"
                >
                  <div className="p-2.5 bg-sovereign/8 dark:bg-sovereign/20 rounded-lg w-fit mb-5 group-hover:bg-sovereign/12 dark:group-hover:bg-sovereign/30 transition-colors">
                    <solution.icon className="w-5 h-5 text-sovereign dark:text-sovereign-200" />
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-3">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {solution.description}
                  </p>
                  <div className="flex items-center gap-1.5 mt-5 text-sovereign dark:text-sovereign-300 text-xs font-semibold">
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </AnimatedItem>
            ))}
          </AnimatedGroup>

          <AnimatedSection delay={0.3}>
            <div className="text-center mt-10">
              <Button href="/solutions" variant="primary" size="lg">
                View All Solutions
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="section-padding bg-shield-gradient">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <AnimatedSection direction="left">
              <SectionHeading
                eyebrow="Who We Serve"
                title="Built for Institutions and Sophisticated Investors"
                subtitle="We partner exclusively with clients whose investment objectives demand the highest standard of institutional-grade management, governance, and reporting."
                light
              />
              <div className="mt-8 grid grid-cols-2 gap-3">
                {clientTypes.map((client) => (
                  <TrustBadge key={client} label={client} light />
                ))}
              </div>
              <div className="mt-10">
                <Button href="/consultation" variant="gold" size="lg">
                  Start a Conversation
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="bg-sovereign-800 rounded-xl p-8 border border-white/10">
                <p className="text-xs text-gold/80 uppercase tracking-wider font-semibold mb-6">
                  Our Governance Standards
                </p>
                <div className="space-y-5">
                  {[
                    {
                      title: "Investment Committee Oversight",
                      detail: "Multi-tier review process with independent committee approval",
                    },
                    {
                      title: "Risk Monitoring Framework",
                      detail: "Real-time risk analytics with defined thresholds and escalation protocols",
                    },
                    {
                      title: "Regulatory Compliance",
                      detail: "Full adherence to applicable securities and investment regulations",
                    },
                    {
                      title: "Transparent Reporting",
                      detail: "Institutional-grade reporting with full portfolio transparency",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full mt-2 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="text-xs text-white/50 mt-1 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    href="/governance"
                    className="text-xs text-gold font-semibold flex items-center gap-1.5 hover:text-gold-light transition-colors"
                  >
                    View Governance Framework
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Insights Preview */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <AnimatedSection>
              <SectionHeading
                eyebrow="Insights"
                title="Market Perspectives & Research"
                className="mb-0"
              />
            </AnimatedSection>
            <AnimatedSection>
              <Button href="/insights" variant="ghost">
                View all insights
                <ArrowRight className="w-4 h-4" />
              </Button>
            </AnimatedSection>
          </div>

          <AnimatedGroup className="grid md:grid-cols-3 gap-6" stagger={0.1}>
            {insights.map((article) => (
              <AnimatedItem key={article.title}>
                <Link href={article.href} className="group block card-elevated h-full overflow-hidden">
                  <div className="h-1.5 bg-sovereign w-full" />
                  <div className="p-7">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-semibold text-sovereign/70 dark:text-sovereign-200 bg-sovereign/8 dark:bg-sovereign/20 px-2.5 py-1 rounded">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="font-serif font-semibold text-lg text-foreground leading-snug group-hover:text-sovereign dark:group-hover:text-sovereign-300 transition-colors">
                      {article.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-4 text-xs text-muted-foreground">
                      <span>{article.date}</span>
                      <span className="w-1 h-1 bg-muted-foreground/40 rounded-full" />
                      <span>{article.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-6 text-sovereign dark:text-sovereign-300 text-xs font-semibold">
                      Read article
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding-sm bg-sovereign-800">
        <div className="container-site">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-gold/80 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                Start the Conversation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight text-balance">
                Ready to Discuss Your Investment Objectives?
              </h2>
              <p className="text-white/60 mt-4 text-base leading-relaxed">
                Speak with our senior investment advisors to explore how we can help protect and grow your capital.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <Button href="/consultation" variant="gold" size="lg">
                  Book a Consultation
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  Contact Us
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
