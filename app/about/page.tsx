import type { Metadata } from "next";
import { Shield, Eye, Target, Users, Award, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Invest Trust Asset Management is an independent investment management firm committed to delivering sustainable, risk-managed returns through disciplined research and strategic asset allocation.",
  alternates: { canonical: "https://www.investtrustam.com/about" },
  openGraph: {
    title: "About Invest Trust Asset Management",
    description:
      "Independent investment management firm committed to delivering sustainable, risk-managed returns.",
    url: "https://www.investtrustam.com/about",
  },
};

const values = [
  {
    icon: Shield,
    title: "Fiduciary Duty",
    description:
      "We place client interests above all else. Every decision we make is measured against our responsibility to protect and grow client capital.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "We maintain complete openness in our investment process, reporting, and fee structures. Our clients always know exactly where their capital is deployed.",
  },
  {
    icon: Target,
    title: "Precision",
    description:
      "Disciplined research, rigorous due diligence, and data-driven portfolio construction underpin every allocation decision we make.",
  },
  {
    icon: Users,
    title: "Partnership",
    description:
      "We view our client relationships as long-term partnerships. We succeed only when our clients' financial objectives are achieved.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "We hold ourselves to the highest standards of investment management, governance, and client service — no exceptions.",
  },
  {
    icon: Clock,
    title: "Long-Term Perspective",
    description:
      "We resist short-term market noise. Our investment horizon is measured in years and decades, not quarters.",
  },
];

const leadership = [
  {
    name: "Jonathan R. Ashby",
    title: "Chief Executive Officer & Chief Investment Officer",
    bio: "A 30-year veteran of institutional investment management with prior senior roles at leading global asset managers. Jonathan has overseen multi-billion dollar portfolios across equities, fixed income, and alternative assets.",
    credentials: "CFA, MBA (Wharton)",
  },
  {
    name: "Dr. Priya Mehta",
    title: "Head of Fixed Income & Credit",
    bio: "Former sovereign debt specialist with 20 years of experience managing fixed income strategies for pension funds and sovereign wealth funds across emerging and developed markets.",
    credentials: "PhD Economics, CFA",
  },
  {
    name: "Marcus Osei-Bonsu",
    title: "Chief Risk Officer",
    bio: "Over 18 years leading risk management frameworks at institutional investment firms. Marcus has built award-winning risk monitoring systems and has deep expertise in stress testing and regulatory capital.",
    credentials: "FRM, MSc Financial Mathematics",
  },
  {
    name: "Catherine Liu",
    title: "Head of Institutional Client Relations",
    bio: "Former institutional sales director with global experience spanning pension funds, sovereign wealth funds, and large family offices. Catherine leads our client engagement and mandate structuring process.",
    credentials: "MBA (INSEAD), CAIA",
  },
];

const milestones = [
  { year: "1999", event: "Founded as an independent investment boutique" },
  { year: "2004", event: "First institutional mandate awarded — pension fund mandate" },
  { year: "2008", event: "Successfully navigated the global financial crisis; zero client mandate defaults" },
  { year: "2012", event: "Launched Fixed Income Centre of Excellence" },
  { year: "2016", event: "AUM crossed $1 billion milestone" },
  { year: "2019", event: "Expanded to alternative investments and private credit" },
  { year: "2022", event: "Established dedicated ESG integration framework" },
  { year: "2024", event: "AUM exceeded $4.2 billion across 40+ institutional clients" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-shield-gradient pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-shield-gradient" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          />
        </div>
        <div className="relative container-site">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold/80 text-xs font-semibold tracking-[0.2em] uppercase">
                About the Firm
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl text-balance">
              Independent. Disciplined. Trusted.
            </h1>
            <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed">
              Invest Trust Asset Management has been protecting and growing institutional
              capital for over two decades — through bull markets, recessions, and
              everything in between.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Mission & Philosophy */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <AnimatedSection direction="left">
              <SectionHeading
                eyebrow="Who We Are"
                title="Built on a Foundation of Disciplined Investment Management"
              />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Invest Trust Asset Management is an independent investment management firm
                  committed to delivering sustainable, risk-managed returns. We combine disciplined
                  research, macroeconomic insight, and strategic asset allocation to protect and
                  grow client capital across market cycles.
                </p>
                <p>
                  Unlike large conglomerates whose investment priorities are shaped by balance sheet
                  considerations or short-term earnings pressure, we operate with complete independence.
                  Our only obligation is to our clients — their capital, their objectives, and their
                  long-term financial security.
                </p>
                <p>
                  Over 25 years, we have developed and refined a proprietary investment framework
                  that integrates macroeconomic analysis, sectoral research, quantitative risk
                  modelling, and fundamental valuation. The result is a disciplined, repeatable
                  process that has preserved capital through multiple market crises.
                </p>
              </div>

              <div className="mt-8 flex gap-4">
                <Button href="/approach" variant="primary">Our Investment Approach</Button>
                <Button href="/consultation" variant="ghost">Speak With Us</Button>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="space-y-4">
                <div className="bg-sovereign-900 rounded-xl p-8 text-white">
                  <p className="text-xs text-gold/80 font-semibold tracking-wider uppercase mb-4">Our Mission</p>
                  <p className="font-serif text-xl leading-relaxed">
                    To be the most trusted partner for institutions and sophisticated investors seeking
                    disciplined, risk-managed capital stewardship across market cycles.
                  </p>
                </div>
                <div className="bg-subtle-pattern rounded-xl p-8 border border-border">
                  <p className="text-xs text-gold font-semibold tracking-wider uppercase mb-4">Our Philosophy</p>
                  <p className="font-serif text-xl text-foreground leading-relaxed italic">
                    &ldquo;Capital preservation comes first. Performance follows discipline.&rdquo;
                  </p>
                  <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                    We believe that the best long-term performance is achieved not by seeking the
                    highest return at any cost, but by rigorously avoiding unnecessary risk while
                    capturing meaningful return opportunities with conviction.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-subtle-pattern">
        <div className="container-site">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Core Values"
              title="The Principles That Guide Every Decision"
              subtitle="Our values are not aspirational statements — they are the operational principles embedded in every aspect of how we manage capital and serve clients."
              align="center"
            />
          </AnimatedSection>
          <AnimatedGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.07}>
            {values.map((value) => (
              <AnimatedItem key={value.title}>
                <div className="card-elevated p-7 h-full">
                  <div className="p-2.5 bg-sovereign/8 dark:bg-sovereign/20 rounded-lg w-fit mb-5">
                    <value.icon className="w-5 h-5 text-sovereign dark:text-sovereign-200" />
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Senior Leadership"
              title="Experienced Leaders. Deep Expertise."
              subtitle="Our investment and leadership team brings decades of combined experience from leading global financial institutions."
            />
          </AnimatedSection>
          <AnimatedGroup className="grid md:grid-cols-2 gap-6" stagger={0.1}>
            {leadership.map((person) => (
              <AnimatedItem key={person.name}>
                <div className="card-elevated p-7 flex gap-5">
                  <div className="w-14 h-14 rounded-full bg-sovereign/10 dark:bg-sovereign/25 flex items-center justify-center shrink-0">
                    <span className="font-serif font-bold text-sovereign dark:text-sovereign-200 text-lg">
                      {person.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{person.name}</h3>
                    <p className="text-xs text-gold font-medium mt-0.5 mb-3">{person.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{person.bio}</p>
                    <p className="text-xs text-foreground/50 font-medium mt-3">{person.credentials}</p>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-shield-gradient">
        <div className="container-site">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Our History"
              title="25 Years of Institutional Trust"
              subtitle="A track record built through discipline, consistency, and an unwavering commitment to client outcomes."
              light
              align="center"
            />
          </AnimatedSection>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-white/10" />
            <AnimatedGroup className="space-y-8" stagger={0.08}>
              {milestones.map((milestone, i) => (
                <AnimatedItem key={milestone.year}>
                  <div className={`flex items-center gap-6 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                      <div className="card-elevated bg-sovereign-800 border-white/10 p-5 inline-block">
                        <p className="text-xs text-gold font-semibold mb-1">{milestone.year}</p>
                        <p className="text-sm text-white/80">{milestone.event}</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-gold border-2 border-sovereign-700 z-10 shrink-0" />
                    <div className="flex-1" />
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedGroup>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-sovereign-700">
        <div className="container-site text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white text-balance max-w-xl mx-auto">
              Partner With a Firm That Puts Your Capital First
            </h2>
            <p className="text-white/60 mt-4 text-base max-w-lg mx-auto">
              Schedule a confidential consultation with our senior team to discuss your investment objectives.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Button href="/consultation" variant="gold" size="lg">Book a Consultation</Button>
              <Button href="/contact" variant="outline" size="lg">Contact Our Team</Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
