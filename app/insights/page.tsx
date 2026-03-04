import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Insights & Research",
  description:
    "Market outlook reports, quarterly investment reviews, fixed income analysis, macroeconomic commentary, and risk & policy updates from Invest Trust Asset Management.",
  alternates: { canonical: "https://www.investtrustam.com/insights" },
  openGraph: {
    title: "Insights & Research | Invest Trust Asset Management",
    description: "Market perspectives, investment research, and macroeconomic analysis.",
    url: "https://www.investtrustam.com/insights",
  },
};

const categories = [
  "All",
  "Market Outlook",
  "Quarterly Review",
  "Fixed Income",
  "Macro Commentary",
  "Risk & Policy",
];

const articles = [
  {
    slug: "global-fixed-income-2025",
    category: "Market Outlook",
    title: "Global Fixed Income in 2025: Navigating the Rate Transition",
    excerpt:
      "Central banks in developed markets are entering a period of cautious easing after the most aggressive tightening cycle in a generation. We assess the implications for fixed income portfolios and duration positioning.",
    author: "Dr. Priya Mehta",
    authorTitle: "Head of Fixed Income & Credit",
    date: "February 12, 2025",
    readTime: "8 min read",
    featured: true,
  },
  {
    slug: "emerging-market-resilience",
    category: "Macro Commentary",
    title: "Emerging Market Resilience: Opportunities Amid Uncertainty",
    excerpt:
      "Emerging markets have demonstrated greater resilience than anticipated in the face of Dollar strength and elevated global rates. We examine where selective opportunity remains compelling.",
    author: "Jonathan R. Ashby",
    authorTitle: "Chief Investment Officer",
    date: "January 28, 2025",
    readTime: "6 min read",
    featured: false,
  },
  {
    slug: "q4-2024-review",
    category: "Quarterly Review",
    title: "Q4 2024 Investment Review: Positioning for 2025",
    excerpt:
      "A comprehensive review of portfolio performance across all asset classes in Q4 2024, with key observations on market dynamics and how we are positioning mandates for the year ahead.",
    author: "Investment Committee",
    authorTitle: "Invest Trust AM",
    date: "January 15, 2025",
    readTime: "10 min read",
    featured: false,
  },
  {
    slug: "credit-spreads-outlook",
    category: "Fixed Income",
    title: "Investment-Grade Credit Spreads: Where Are We in the Cycle?",
    excerpt:
      "Credit spreads have compressed significantly from their post-pandemic peaks. We analyse current valuations and what they imply for forward returns in investment-grade corporate bonds.",
    author: "Dr. Priya Mehta",
    authorTitle: "Head of Fixed Income & Credit",
    date: "December 18, 2024",
    readTime: "7 min read",
    featured: false,
  },
  {
    slug: "central-bank-policy-2025",
    category: "Risk & Policy",
    title: "Central Bank Policy Divergence: Implications for Multi-Asset Portfolios",
    excerpt:
      "The Fed, ECB, and Bank of England are moving at different speeds. We examine how policy divergence creates both risks and opportunities across currencies, rates, and equities.",
    author: "Marcus Osei-Bonsu",
    authorTitle: "Chief Risk Officer",
    date: "December 5, 2024",
    readTime: "9 min read",
    featured: false,
  },
  {
    slug: "private-credit-institutional",
    category: "Market Outlook",
    title: "Private Credit: The Institutional Case for Direct Lending",
    excerpt:
      "The shift from bank to non-bank lending has created a structural opportunity in private credit. We assess the risk-adjusted case for institutional allocation to direct lending strategies.",
    author: "Jonathan R. Ashby",
    authorTitle: "Chief Investment Officer",
    date: "November 20, 2024",
    readTime: "11 min read",
    featured: false,
  },
];

const blogPostingSchema = (article: typeof articles[0]) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: article.title,
  description: article.excerpt,
  author: {
    "@type": "Person",
    name: article.author,
    jobTitle: article.authorTitle,
    worksFor: {
      "@type": "Organization",
      name: "Invest Trust Asset Management",
    },
  },
  publisher: {
    "@type": "Organization",
    name: "Invest Trust Asset Management",
    logo: {
      "@type": "ImageObject",
      url: "https://www.investtrustam.com/logo.svg",
    },
  },
  datePublished: article.date,
  url: `https://www.investtrustam.com/insights/${article.slug}`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `https://www.investtrustam.com/insights/${article.slug}`,
  },
});

export default function InsightsPage() {
  const featuredArticle = articles.find((a) => a.featured);
  const otherArticles = articles.filter((a) => !a.featured);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articles.map(blogPostingSchema)),
        }}
      />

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
                Research & Insights
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl text-balance">
              Market Perspectives & Investment Research
            </h1>
            <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed">
              Original research and commentary from our investment team on markets, macro themes,
              fixed income, and portfolio strategy.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Category Filters */}
      <section className="bg-background border-b border-border py-4">
        <div className="container-site">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  cat === "All"
                    ? "bg-sovereign text-white"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="section-padding-sm bg-background">
          <div className="container-site">
            <AnimatedSection>
              <Link
                href={`/insights/${featuredArticle.slug}`}
                className="group grid lg:grid-cols-5 card-elevated overflow-hidden"
              >
                <div className="lg:col-span-2 bg-sovereign-800 h-48 lg:h-auto flex items-end p-8">
                  <span className="text-xs font-semibold text-gold/80 bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
                    {featuredArticle.category}
                  </span>
                </div>
                <div className="lg:col-span-3 p-8 lg:p-10">
                  <span className="text-xs text-gold font-semibold uppercase tracking-wider mb-3 block">
                    Featured
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground group-hover:text-sovereign dark:group-hover:text-sovereign-300 transition-colors leading-snug mb-4">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <User className="w-3.5 h-3.5" />
                      <span>{featuredArticle.author}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <Clock className="w-3.5 h-3.5" />
                      <span>{featuredArticle.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sovereign dark:text-sovereign-300 text-xs font-semibold">
                      Read article
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Article Grid */}
      <section className="section-padding bg-subtle-pattern">
        <div className="container-site">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Latest Research"
              title="All Articles & Reports"
            />
          </AnimatedSection>
          <AnimatedGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.08}>
            {otherArticles.map((article) => (
              <AnimatedItem key={article.slug}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="group block card-elevated h-full overflow-hidden"
                >
                  <div className="h-1 bg-sovereign w-full" />
                  <div className="p-7">
                    <span className="text-xs font-semibold text-sovereign/70 dark:text-sovereign-200 bg-sovereign/8 dark:bg-sovereign/20 px-2.5 py-1 rounded mb-4 inline-block">
                      {article.category}
                    </span>
                    <h3 className="font-serif font-semibold text-lg text-foreground leading-snug group-hover:text-sovereign dark:group-hover:text-sovereign-300 transition-colors mb-3">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{article.author}</span>
                        <span className="w-1 h-1 bg-border rounded-full" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-3 text-sovereign dark:text-sovereign-300 text-xs font-semibold">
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

      {/* Newsletter */}
      <section className="section-padding-sm bg-sovereign-700">
        <div className="container-site">
          <AnimatedSection>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-3">
                Stay Informed
              </h2>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Subscribe to receive our latest market insights, quarterly reviews, and investment research directly to your inbox.
              </p>
              <form className="flex gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Your institutional email"
                  className="flex-1 px-4 py-2.5 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gold text-sovereign-900 text-sm font-semibold rounded-md hover:bg-gold-dark transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-white/30 text-xs mt-3">
                No spam. Institutional research only. Unsubscribe at any time.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
