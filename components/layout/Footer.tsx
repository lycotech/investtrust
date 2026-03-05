import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  company: {
    title: "Company",
    links: [
      { href: "/about",      label: "About Us" },
      { href: "/approach",   label: "Our Approach" },
      { href: "/governance", label: "Governance & Risk" },
      { href: "/contact",    label: "Contact" },
    ],
  },
  solutions: {
    title: "Solutions",
    links: [
      { href: "/solutions#portfolio",    label: "Portfolio Management" },
      { href: "/solutions#fixed-income", label: "Fixed Income" },
      { href: "/solutions#equities",     label: "Equities & Growth" },
      { href: "/solutions#alternatives", label: "Alternative Investments" },
      { href: "/solutions#treasury",     label: "Treasury & Liquidity" },
    ],
  },
  insights: {
    title: "Insights",
    links: [
      { href: "/insights",                        label: "Market Outlook" },
      { href: "/insights?category=quarterly",     label: "Quarterly Reviews" },
      { href: "/insights?category=fixed-income",  label: "Fixed Income Analysis" },
      { href: "/insights?category=macro",         label: "Macro Commentary" },
      { href: "/insights?category=risk",          label: "Risk & Policy" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { href: "/legal/privacy",    label: "Privacy Policy" },
      { href: "/legal/terms",      label: "Terms of Use" },
      { href: "/legal/disclaimer", label: "Investment Disclaimer" },
      { href: "/legal/regulatory", label: "Regulatory Disclosures" },
    ],
  },
};

export function Footer() {
  return (
    <footer className="bg-sovereign-900 text-white">
      {/* Brand-blue top accent strip — echoes the shield gradient */}
      <div className="h-1 bg-gradient-to-r from-brand-light via-sovereign to-brand-dark" />

      {/* Main footer body */}
      <div className="container-site py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* ── Brand column with actual logo ── */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="Invest Trust Asset Management"
                width={180}
                height={44}
                className="h-9 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-white/55 leading-relaxed max-w-sm">
              An independent investment management firm committed to delivering sustainable,
              risk-managed returns through disciplined research and strategic asset allocation.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <div className="h-3 w-0.5 bg-gold/60 rounded-full" />
              <span className="text-xs text-white/45 tracking-widest uppercase font-medium">
                Capital Preservation First
              </span>
            </div>

            {/* Contact */}
            <div className="mt-8 space-y-2">
              <p className="text-xs text-white/35 uppercase tracking-wider font-semibold mb-3">
                Contact
              </p>
              <p className="text-sm text-white/55 hover:text-white/80 transition-colors">
                info@investtrustasset.com
              </p>
              <p className="text-sm text-white/55">
                (+234) 908 8971301
              </p>
              <p className="text-sm text-white/55">
                investtrustasset.com
              </p>
            </div>

            {/* Office Address */}
            <div className="mt-6 space-y-1">
              <p className="text-xs text-white/35 uppercase tracking-wider font-semibold mb-3">
                Office Address
              </p>
              <p className="text-sm text-white/55 leading-relaxed">
                18th floor,<br />
                8/10 Broad St, Marina Rd,<br />
                Lagos Island, Lagos,<br />
                Nigeria.
              </p>
            </div>
          </div>

          {/* ── Navigation columns ── */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/35 mb-5">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/55 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      {/* ── Compliance bar ── */}
      <div className="container-site py-6">
        <div className="space-y-3">
          <p className="text-xs text-white/30 leading-relaxed">
            <strong className="text-white/45">Investment Disclaimer:</strong>{" "}
            Investment products and services are subject to market risk. Past performance does not guarantee
            future results. The value of investments may go down as well as up. This website is for
            informational purposes only and does not constitute investment advice, a solicitation, or an
            offer to buy or sell any securities or investment products.
          </p>
          <p className="text-xs text-white/30 leading-relaxed">
            Invest Trust Asset Management Ltd operates under applicable regulatory frameworks.
            All investment decisions should be made in consultation with a qualified investment professional.
            Regulatory oversight is subject to jurisdiction-specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/8">
            <p className="text-xs text-white/25">
              © Copyright 2021 Invest-Trust Limited. All rights Reserved.
            </p>
            <div className="flex items-center gap-5">
              {[
                { href: "/legal/privacy",    label: "Privacy" },
                { href: "/legal/terms",      label: "Terms" },
                { href: "/legal/disclaimer", label: "Disclaimer" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-xs text-white/25 hover:text-white/55 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
