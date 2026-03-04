import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Investment Disclaimer",
  description: "Investment Disclaimer for Invest Trust Asset Management",
  robots: { index: false, follow: false },
};

export default function DisclaimerPage() {
  return (
    <section className="pt-28 pb-20 lg:pt-36 bg-background">
      <div className="container-site max-w-4xl">
        <AnimatedSection>
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">Legal</span>
            </div>
            <h1 className="font-serif text-4xl font-bold text-foreground">Investment Disclaimer</h1>
            <p className="text-muted-foreground mt-2 text-sm">Last updated: January 1, 2025</p>
          </div>

          <div className="prose prose-sm dark:prose-invert max-w-none
            prose-headings:font-serif prose-headings:font-semibold prose-headings:text-foreground
            prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3
            prose-p:text-muted-foreground prose-p:leading-relaxed
          ">
            <div className="not-prose p-5 bg-gold/10 border border-gold/30 rounded-lg mb-8">
              <p className="text-sm text-foreground font-medium">
                Important Notice: Investment products and services offered by Invest Trust Asset Management are
                subject to market risk. Past performance does not guarantee future results. The value of
                investments may decrease as well as increase, and investors may not recover the full amount invested.
              </p>
            </div>

            <h2>General Disclaimer</h2>
            <p>
              The information on this website is provided for general informational purposes only and does not
              constitute investment advice, a solicitation, or an offer to buy or sell any securities or
              investment products. Nothing on this website should be construed as legal, tax, regulatory,
              or investment advice.
            </p>

            <h2>No Investment Advice</h2>
            <p>
              Invest Trust Asset Management does not provide personalised investment advice through this website.
              Any investment decision should be made only after consultation with a qualified investment professional
              and with full consideration of your personal circumstances, risk tolerance, and investment objectives.
            </p>

            <h2>Risk Warning</h2>
            <p>
              All investments involve risk, including the possible loss of principal. Different types of investments
              involve varying degrees of risk. Fixed income investments are subject to interest rate risk, credit risk,
              and inflation risk. Equity investments are subject to market volatility. Alternative investments may be
              illiquid and subject to significant risks not associated with traditional investments.
            </p>

            <h2>Forward-Looking Statements</h2>
            <p>
              Any forward-looking statements, projections, or estimates contained on this website are based on
              current assumptions and subject to significant uncertainties and contingencies. Actual results may
              differ materially from those expressed or implied.
            </p>

            <h2>Regulatory Status</h2>
            <p>
              Invest Trust Asset Management operates in compliance with applicable regulations in all jurisdictions
              in which it provides investment services. Regulatory oversight and protections may vary by jurisdiction.
              Services described on this website may not be available in all jurisdictions.
            </p>

            <h2>No Reliance</h2>
            <p>
              You should not rely on the information contained on this website in making investment decisions.
              Invest Trust Asset Management accepts no liability for any loss arising from reliance on information
              contained on this website.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
