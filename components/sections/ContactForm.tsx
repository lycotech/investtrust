"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const investmentInterests = [
  "Portfolio Management",
  "Fixed Income Strategies",
  "Equities & Growth",
  "Alternative Investments",
  "Treasury & Liquidity Management",
  "Multi-Asset / Balanced Strategy",
  "General Enquiry",
];

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    institution: "",
    email: "",
    phone: "",
    investmentInterest: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center text-center py-16 px-8">
        <div className="w-14 h-14 rounded-full bg-sovereign/10 flex items-center justify-center mb-5">
          <CheckCircle2 className="w-7 h-7 text-sovereign dark:text-sovereign-300" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
          Message Received
        </h3>
        <p className="text-muted-foreground leading-relaxed max-w-sm">
          Thank you for reaching out. A member of our team will review your enquiry and respond
          within one business day.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full px-4 py-3 text-sm rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-sovereign/30 focus:border-sovereign/50 transition-colors dark:bg-sovereign-900/30";

  const labelClasses = "block text-xs font-semibold text-foreground/70 uppercase tracking-wide mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className={labelClasses}>
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="institution" className={labelClasses}>
            Institution <span className="text-muted-foreground font-normal normal-case">(optional)</span>
          </label>
          <input
            id="institution"
            name="institution"
            type="text"
            value={formData.institution}
            onChange={handleChange}
            placeholder="Organisation or firm name"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email Address <span className="text-gold">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="investmentInterest" className={labelClasses}>
          Investment Interest <span className="text-gold">*</span>
        </label>
        <select
          id="investmentInterest"
          name="investmentInterest"
          required
          value={formData.investmentInterest}
          onChange={handleChange}
          className={inputClasses}
        >
          <option value="" disabled>
            Select an investment area
          </option>
          {investmentInterests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Message <span className="text-gold">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Please describe your investment objectives, portfolio size, or any specific questions you have for our team."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto px-8 py-3 bg-sovereign text-white text-sm font-semibold rounded-md hover:bg-sovereign-700 focus:outline-none focus:ring-2 focus:ring-sovereign/40 focus:ring-offset-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}
