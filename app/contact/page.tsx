import type { Metadata } from "next";
import { MapPin, Mail, Phone, Lock, Shield } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Invest Trust Asset Management to discuss your investment objectives. Speak with our senior advisors about portfolio management, institutional mandates, and investment solutions.",
  alternates: { canonical: "https://www.investtrustam.com/contact" },
  openGraph: {
    title: "Contact | Invest Trust Asset Management",
    description: "Speak with our senior investment advisors about your objectives.",
    url: "https://www.investtrustam.com/contact",
  },
};

const officeLocations = [
  {
    city: "Headquarters",
    address: "One Financial Plaza, Suite 2800",
    cityState: "New York, NY 10004",
    country: "United States",
    phone: "+1 (212) 000-0000",
    email: "info@investtrustam.com",
    primary: true,
  },
  {
    city: "London Office",
    address: "30 St Mary Axe, Level 12",
    cityState: "London, EC3A 8BF",
    country: "United Kingdom",
    phone: "+44 (20) 0000-0000",
    email: "london@investtrustam.com",
    primary: false,
  },
  {
    city: "Dubai Office",
    address: "DIFC Gate Village, Building 4",
    cityState: "Dubai, UAE",
    country: "United Arab Emirates",
    phone: "+971 4 000 0000",
    email: "dubai@investtrustam.com",
    primary: false,
  },
];

export default function ContactPage() {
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
                Get In Touch
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl text-balance">
              Let&apos;s Discuss Your Investment Objectives
            </h1>
            <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed">
              Our senior advisors are available to discuss your requirements, answer questions
              about our investment strategies, and explore whether Invest Trust Asset Management
              is the right partner for your capital.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-14">
            {/* Form */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <SectionHeading
                  eyebrow="Send a Message"
                  title="Start the Conversation"
                  subtitle="Complete the form below and a member of our team will respond within one business day."
                />
                <ContactForm />

                {/* Security notice */}
                <div className="mt-6 flex items-start gap-3 p-4 bg-subtle-pattern rounded-lg border border-border">
                  <Lock className="w-4 h-4 text-sovereign dark:text-sovereign-300 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground">Secure Communication</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      All communications are encrypted and handled with strict confidentiality.
                      Your information will never be shared with third parties.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
                  <strong>Compliance Disclaimer:</strong> By submitting this form, you acknowledge that
                  Invest Trust Asset Management may contact you regarding your investment enquiry.
                  Investment products are subject to market risk. This form does not constitute
                  investment advice or a solicitation.
                </p>
              </AnimatedSection>
            </div>

            {/* Office Locations */}
            <div className="lg:col-span-1">
              <AnimatedSection direction="right">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-6">
                  Our Offices
                </p>
                <div className="space-y-4">
                  {officeLocations.map((office) => (
                    <div
                      key={office.city}
                      className={`p-5 rounded-xl border transition-colors ${
                        office.primary
                          ? "bg-sovereign-900 border-sovereign-700 text-white"
                          : "bg-subtle-pattern border-border"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className={`w-4 h-4 ${office.primary ? "text-gold" : "text-sovereign dark:text-sovereign-300"}`} />
                        <p className={`text-sm font-semibold ${office.primary ? "text-white" : "text-foreground"}`}>
                          {office.city}
                        </p>
                        {office.primary && (
                          <span className="text-xs text-gold/70 font-medium bg-gold/10 px-2 py-0.5 rounded ml-auto">
                            Primary
                          </span>
                        )}
                      </div>
                      <div className={`text-xs leading-relaxed space-y-0.5 ${office.primary ? "text-white/60" : "text-muted-foreground"}`}>
                        <p>{office.address}</p>
                        <p>{office.cityState}</p>
                        <p>{office.country}</p>
                      </div>
                      <div className={`mt-3 space-y-1 text-xs ${office.primary ? "text-white/60" : "text-muted-foreground"}`}>
                        <p className="flex items-center gap-2">
                          <Phone className="w-3 h-3" />
                          {office.phone}
                        </p>
                        <p className="flex items-center gap-2">
                          <Mail className="w-3 h-3" />
                          {office.email}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-5 bg-subtle-pattern rounded-xl border border-border">
                  <Shield className="w-4 h-4 text-sovereign dark:text-sovereign-300 mb-3" />
                  <p className="text-xs font-semibold text-foreground mb-1">Institutional Enquiries</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    For institutional mandates, pension fund requirements, or large private client
                    inquiries, please contact us directly at{" "}
                    <span className="text-sovereign dark:text-sovereign-300 font-medium">
                      institutional@investtrustam.com
                    </span>
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
