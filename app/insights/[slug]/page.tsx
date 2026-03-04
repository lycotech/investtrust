import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

// Sample article data - in production, fetch from CMS
const articles: Record<string, {
  title: string;
  category: string;
  author: string;
  authorTitle: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  content: string;
  relatedSlugs: string[];
}> = {
  "global-fixed-income-2025": {
    title: "Global Fixed Income in 2025: Navigating the Rate Transition",
    category: "Market Outlook",
    author: "Dr. Priya Mehta",
    authorTitle: "Head of Fixed Income & Credit",
    date: "February 12, 2025",
    readTime: "8 min read",
    tags: ["Fixed Income", "Interest Rates", "Central Banks", "Portfolio Strategy"],
    excerpt:
      "Central banks in developed markets are entering a period of cautious easing after the most aggressive tightening cycle in a generation. We assess the implications for fixed income portfolios and duration positioning.",
    content: `
## Executive Summary

The global fixed income market enters 2025 at a pivotal juncture. After the most aggressive monetary tightening cycle since the early 1980s, central banks in major developed markets are beginning — carefully, incrementally — to ease policy. For institutional fixed income investors, this transition creates both opportunity and risk that demand disciplined navigation.

## The Rate Environment: Where We Stand

The Federal Reserve concluded its hiking cycle in mid-2024 with the Federal Funds Rate at a level not seen since 2006. The European Central Bank, facing a more fragile growth backdrop, moved to cut rates earlier than the Fed. The Bank of England has followed a more cautious path, constrained by persistent services inflation and wage growth.

The key question for 2025 is not whether rates will fall, but by how much, how quickly, and what the terminal rate will be in this cycle. Markets have repeatedly overestimated the magnitude and speed of cuts — a lesson that should inform duration positioning.

## Implications for Fixed Income Portfolios

### Duration Management

In this environment, we favour a modest overweight to duration versus benchmark — but not an aggressive one. The risk-reward of significantly long duration positions remains asymmetric to the downside if inflation proves stickier than anticipated.

### Credit Quality

With credit spreads at historically tight levels, we counsel caution on lower-rated credit. The compensation for default risk in high-yield and sub-investment-grade debt does not adequately reflect the earnings vulnerability these issuers would face in a recessionary scenario.

### Sovereign Markets

We maintain a preference for high-quality government bonds as a portfolio ballast and diversification tool. In the current environment, duration from sovereigns is a more reliable risk hedge than duration from credit.

## Our Positioning

Across our fixed income mandates, we have made the following adjustments:

1. Modestly extended duration in high-quality sovereign bonds
2. Reduced exposure to investment-grade credit at tight spread levels
3. Increased allocation to shorter-dated, high-quality money market instruments
4. Maintained defensive positioning in high-yield

## Conclusion

The transition from tightening to easing cycles has historically been among the most rewarding periods for disciplined fixed income investors. But the path is rarely smooth, and market participants who are anchored to overly optimistic rate trajectories will be tested. Patience, quality bias, and active duration management remain our guiding principles for 2025.

*This document is for informational purposes only and does not constitute investment advice or a solicitation to buy or sell any securities.*
    `,
    relatedSlugs: ["credit-spreads-outlook", "central-bank-policy-2025", "q4-2024-review"],
  },
};

const relatedArticles = [
  {
    slug: "credit-spreads-outlook",
    category: "Fixed Income",
    title: "Investment-Grade Credit Spreads: Where Are We in the Cycle?",
    date: "December 18, 2024",
    readTime: "7 min read",
  },
  {
    slug: "central-bank-policy-2025",
    category: "Risk & Policy",
    title: "Central Bank Policy Divergence: Implications for Multi-Asset Portfolios",
    date: "December 5, 2024",
    readTime: "9 min read",
  },
  {
    slug: "q4-2024-review",
    category: "Quarterly Review",
    title: "Q4 2024 Investment Review: Positioning for 2025",
    date: "January 15, 2025",
    readTime: "10 min read",
  },
];

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = articles[params.slug];

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `https://www.investtrustam.com/insights/${params.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      url: `https://www.investtrustam.com/insights/${params.slug}`,
    },
    other: {
      "article:author": article.author,
      "article:section": article.category,
    },
  };
}

export default function InsightArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = articles[params.slug] ?? {
    title: "Article Not Found",
    category: "N/A",
    author: "N/A",
    authorTitle: "N/A",
    date: "N/A",
    readTime: "N/A",
    tags: [],
    excerpt: "This article could not be found.",
    content: "",
    relatedSlugs: [],
  };

  const blogPostingSchema = {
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
    },
    datePublished: article.date,
    url: `https://www.investtrustam.com/insights/${params.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.investtrustam.com/insights/${params.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />

      {/* Header */}
      <section className="relative bg-sovereign-900 pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sovereign-900 to-sovereign-800" />
        <div className="relative container-site">
          <AnimatedSection>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Insights
            </Link>

            <div className="max-w-3xl">
              <span className="text-xs font-semibold text-gold/80 bg-gold/10 border border-gold/20 px-3 py-1 rounded-full">
                {article.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-5 leading-tight text-balance">
                {article.title}
              </h1>
              <p className="text-white/60 mt-4 text-lg leading-relaxed">
                {article.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-5 mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-8 h-8 rounded-full bg-sovereign-600 flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">
                      {article.author.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{article.author}</p>
                    <p className="text-white/50 text-xs">{article.authorTitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-white/50 text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/50 text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{article.readTime}</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Article Content */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <AnimatedSection className="lg:col-span-3">
              <div className="prose prose-lg dark:prose-invert max-w-none
                prose-headings:font-serif prose-headings:font-semibold prose-headings:text-foreground
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-sovereign dark:prose-a:text-sovereign-300 prose-a:no-underline hover:prose-a:underline
                prose-strong:text-foreground
                prose-ol:text-muted-foreground prose-ul:text-muted-foreground
                prose-li:leading-relaxed
                prose-blockquote:border-l-gold prose-blockquote:text-foreground/80 prose-blockquote:font-serif
              ">
                <div
                  dangerouslySetInnerHTML={{
                    __html: article.content
                      .trim()
                      .split("\n")
                      .map((line) => {
                        if (line.startsWith("## ")) return `<h2>${line.slice(3)}</h2>`;
                        if (line.startsWith("### ")) return `<h3>${line.slice(4)}</h3>`;
                        if (line.startsWith("1. ")) return `<ol><li>${line.slice(3)}</li></ol>`;
                        if (line.startsWith("2. ")) return `<li>${line.slice(3)}</li>`;
                        if (line.startsWith("3. ")) return `<li>${line.slice(3)}</li>`;
                        if (line.startsWith("4. ")) return `<li>${line.slice(3)}</li>`;
                        if (line.startsWith("*") && line.endsWith("*")) return `<p class="text-sm italic text-muted-foreground/70">${line.slice(1, -1)}</p>`;
                        if (line === "") return "<br>";
                        return `<p>${line}</p>`;
                      })
                      .join(""),
                  }}
                />
              </div>

              {/* Tags */}
              <div className="mt-10 pt-8 border-t border-border">
                <div className="flex items-center gap-2 flex-wrap">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author Bio */}
              <div className="mt-10 p-6 bg-subtle-pattern rounded-xl border border-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-sovereign/10 dark:bg-sovereign/25 flex items-center justify-center shrink-0">
                    <span className="font-serif font-bold text-sovereign dark:text-sovereign-200">
                      {article.author.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{article.author}</p>
                    <p className="text-xs text-gold font-medium">{article.authorTitle}</p>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      A senior member of the Invest Trust investment team with deep expertise in fixed income markets, credit analysis, and global macro economics.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Sidebar */}
            <AnimatedSection direction="right" className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* CTA */}
                <div className="bg-sovereign-900 rounded-xl p-6 text-white">
                  <p className="font-serif text-lg font-semibold mb-3">
                    Discuss These Insights With Our Team
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed mb-5">
                    Our investment advisors are available to discuss how these market developments impact your portfolio.
                  </p>
                  <Button href="/consultation" variant="gold" size="sm" className="w-full">
                    Book a Consultation
                  </Button>
                </div>

                {/* Related Articles */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    Related Articles
                  </p>
                  <div className="space-y-3">
                    {relatedArticles.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/insights/${rel.slug}`}
                        className="group block p-4 rounded-lg border border-border hover:border-sovereign/20 dark:hover:border-sovereign/30 transition-colors"
                      >
                        <span className="text-xs text-gold font-medium">{rel.category}</span>
                        <p className="text-sm font-medium text-foreground group-hover:text-sovereign dark:group-hover:text-sovereign-300 transition-colors mt-1 leading-snug">
                          {rel.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">{rel.readTime}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
