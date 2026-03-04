import type { Metadata } from "next";
import { CheckCircle2, Clock, Shield, Users2, Video, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ConsultationForm } from "@/components/sections/ConsultationForm";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Schedule a confidential consultation with the senior investment advisors at Invest Trust Asset Management to discuss your investment objectives and portfolio requirements.",
  alternates: { canonical: "https://www.investtrustam.com/consultation" },
  openGraph: {
    title: "Book a Consultation | Invest Trust Asset Management",
    description: "Schedule a confidential consultation with our senior investment advisors.",
    url: "https://www.investtrustam.com/consultation",
  },
};

const whatToExpect = [
  {
    icon: Shield,
    title: "Confidential & No-Obligation",
    description:
      "Our initial consultation is strictly confidential and carries no obligation. We are here to listen and understand your situation.",
  },
  {
    icon: Users2,
    title: "Senior Advisor Engagement",
    description:
      "You will meet with a senior investment professional — not a sales representative. Our advisors are experienced investors who speak your language.",
  },
  {
    icon: Clock,
    title: "Focused 60-Minute Session",
    description:
      "The consultation is structured as a focused 60-minute session covering your objectives, risk profile, and how we may be able to assist.",
  },
];

const meetingFormats = [
  {
    icon: Video,
    title: "Video Call",
    description: "Secure video consultation via your preferred platform",
  },
  {
    icon: Phone,
    title: "Phone Call",
    description: "Private telephone consultation at a time that suits you",
  },
  {
    icon: Users2,
    title: "In-Person",
    description: "Visit us at one of our offices for an in-person meeting",
  },
];

const clientTypes = [
  "High-net-worth individuals with assets above $5M",
  "Family offices seeking independent investment management",
  "Pension funds and retirement plan sponsors",
  "Corporate treasuries and cash management",
  "Foundations and endowment funds",
  "Institutional investors",
  "Sovereign and government entities",
];

export default function ConsultationPage() {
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
                Senior Advisor Consultation
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl text-balance">
              Book a Confidential Consultation
            </h1>
            <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed">
              Schedule a no-obligation consultation with one of our senior investment advisors.
              We&apos;ll take the time to understand your objectives and explore how we can help.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Main Content */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-14">
            {/* Form */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <SectionHeading
                  eyebrow="Schedule Your Consultation"
                  title="Tell Us About Your Investment Requirements"
                  subtitle="Complete the form below to request a consultation. We will confirm your appointment within one business day."
                />
                <ConsultationForm />
              </AnimatedSection>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <AnimatedSection direction="right">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    What to Expect
                  </p>
                  <div className="space-y-4">
                    {whatToExpect.map((item) => (
                      <div key={item.title} className="flex gap-4">
                        <div className="p-2 bg-sovereign/8 dark:bg-sovereign/20 rounded-lg h-fit shrink-0">
                          <item.icon className="w-4 h-4 text-sovereign dark:text-sovereign-200" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{item.title}</p>
                          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    Meeting Formats
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {meetingFormats.map((format) => (
                      <div
                        key={format.title}
                        className="text-center p-3 rounded-lg bg-subtle-pattern border border-border"
                      >
                        <format.icon className="w-4 h-4 text-sovereign dark:text-sovereign-300 mx-auto mb-2" />
                        <p className="text-xs font-semibold text-foreground">{format.title}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 p-5 bg-sovereign-900 rounded-xl text-white">
                  <p className="text-xs text-gold/80 font-semibold tracking-wider uppercase mb-3">
                    Who Should Book
                  </p>
                  <ul className="space-y-2">
                    {clientTypes.map((type) => (
                      <li key={type} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold mt-0.5 shrink-0" />
                        <span className="text-xs text-white/65">{type}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-muted-foreground mt-5 leading-relaxed">
                  Investment products and services are subject to eligibility requirements.
                  Invest Trust Asset Management reserves the right to decline mandates
                  that do not meet our minimum criteria.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
