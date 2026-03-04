import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Invest Trust Asset Management",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <section className="pt-28 pb-20 lg:pt-36 bg-background">
      <div className="container-site max-w-4xl">
        <AnimatedSection>
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">Legal</span>
            </div>
            <h1 className="font-serif text-4xl font-bold text-foreground">Privacy Policy</h1>
            <p className="text-muted-foreground mt-2 text-sm">Last updated: January 1, 2025</p>
          </div>

          <div className="prose prose-sm dark:prose-invert max-w-none
            prose-headings:font-serif prose-headings:font-semibold prose-headings:text-foreground
            prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3
            prose-p:text-muted-foreground prose-p:leading-relaxed
          ">
            <h2>1. Information We Collect</h2>
            <p>
              Invest Trust Asset Management (&quot;we,&quot; &quot;our,&quot; or &quot;the firm&quot;) collects personal information that
              you voluntarily provide to us when you contact us, request information, or engage our services.
              This may include your name, email address, phone number, and investment-related information.
            </p>

            <h2>2. How We Use Your Information</h2>
            <p>
              We use the information we collect to respond to your enquiries, provide investment services,
              comply with legal and regulatory requirements, and communicate with you regarding our services
              and research publications (with your consent).
            </p>

            <h2>3. Data Security</h2>
            <p>
              We implement appropriate technical and organisational measures to protect your personal information
              against unauthorised access, alteration, disclosure, or destruction. All communications are
              encrypted and stored securely.
            </p>

            <h2>4. Data Sharing</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personal information to outside parties except
              as required by law, regulation, or as necessary to provide our services (e.g., custodians,
              regulatory bodies).
            </p>

            <h2>5. Retention</h2>
            <p>
              We retain personal data for as long as necessary to fulfil the purposes for which it was collected,
              including regulatory record-keeping requirements which may require retention for seven or more years.
            </p>

            <h2>6. Your Rights</h2>
            <p>
              Subject to applicable law, you may have rights to access, correct, delete, or restrict the processing
              of your personal data. To exercise these rights, contact us at info@invest-trustltd.com.
            </p>

            <h2>7. Contact</h2>
            <p>
              For privacy-related enquiries, contact our Data Protection Officer at info@invest-trustltd.com or
              write to: Data Protection Officer, Invest-Trust Limited, 7a Babatunde Jose Street, off
              Ademola Adetokunbo Street, Victoria Island, Lagos, Nigeria.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
