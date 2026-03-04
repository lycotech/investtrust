"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const investmentAreas = [
  "Portfolio Management",
  "Fixed Income Strategies",
  "Equities & Growth Strategies",
  "Alternative Investments",
  "Treasury & Liquidity Management",
  "Multi-Asset Mandate",
  "Other",
];

const assetRanges = [
  "$1M – $5M",
  "$5M – $25M",
  "$25M – $100M",
  "$100M – $500M",
  "$500M+",
  "Prefer not to disclose",
];

const meetingPreferences = ["Video Call", "Phone Call", "In-Person (New York)", "In-Person (London)", "In-Person (Dubai)"];

const timeSlots = [
  "Morning (9am – 12pm)",
  "Afternoon (12pm – 3pm)",
  "Late Afternoon (3pm – 5pm)",
];

export function ConsultationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    institution: "",
    role: "",
    email: "",
    phone: "",
    investmentArea: "",
    assetRange: "",
    meetingPreference: "",
    preferredTime: "",
    objectiveSummary: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center text-center py-16 px-8 bg-subtle-pattern rounded-xl border border-border">
        <div className="w-16 h-16 rounded-full bg-sovereign/10 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8 text-sovereign dark:text-sovereign-300" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
          Consultation Request Received
        </h3>
        <p className="text-muted-foreground leading-relaxed max-w-md">
          Thank you for your interest. A senior member of our team will review your request and
          reach out within one business day to confirm your consultation details.
        </p>
        <p className="text-sm text-muted-foreground mt-4">
          We look forward to speaking with you.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full px-4 py-3 text-sm rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-sovereign/30 focus:border-sovereign/50 transition-colors dark:bg-sovereign-900/30";

  const labelClasses =
    "block text-xs font-semibold text-foreground/70 uppercase tracking-wide mb-1.5";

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
          <label htmlFor="role" className={labelClasses}>
            Your Role / Title
          </label>
          <input
            id="role"
            name="role"
            type="text"
            value={formData.role}
            onChange={handleChange}
            placeholder="e.g. CFO, Family Office Director"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="institution" className={labelClasses}>
          Institution / Organisation
        </label>
        <input
          id="institution"
          name="institution"
          type="text"
          value={formData.institution}
          onChange={handleChange}
          placeholder="Your organisation or firm name"
          className={inputClasses}
        />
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
            Phone Number <span className="text-gold">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="investmentArea" className={labelClasses}>
            Investment Area of Interest <span className="text-gold">*</span>
          </label>
          <select
            id="investmentArea"
            name="investmentArea"
            required
            value={formData.investmentArea}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="" disabled>Select an area</option>
            {investmentAreas.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="assetRange" className={labelClasses}>
            Assets to Invest
          </label>
          <select
            id="assetRange"
            name="assetRange"
            value={formData.assetRange}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="" disabled>Select a range</option>
            {assetRanges.map((range) => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="meetingPreference" className={labelClasses}>
            Meeting Preference <span className="text-gold">*</span>
          </label>
          <select
            id="meetingPreference"
            name="meetingPreference"
            required
            value={formData.meetingPreference}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="" disabled>Select format</option>
            {meetingPreferences.map((pref) => (
              <option key={pref} value={pref}>{pref}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="preferredTime" className={labelClasses}>
            Preferred Time
          </label>
          <select
            id="preferredTime"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="" disabled>Select time slot</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="objectiveSummary" className={labelClasses}>
          Investment Objective Summary <span className="text-gold">*</span>
        </label>
        <textarea
          id="objectiveSummary"
          name="objectiveSummary"
          required
          rows={4}
          value={formData.objectiveSummary}
          onChange={handleChange}
          placeholder="Briefly describe your investment objectives, current portfolio situation, and key requirements. This helps our advisors prepare for a more productive consultation."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <div className="flex items-start gap-3 p-4 bg-sovereign/5 dark:bg-sovereign/10 rounded-lg border border-sovereign/15">
        <input type="checkbox" required id="consent" className="mt-1" />
        <label htmlFor="consent" className="text-xs text-muted-foreground leading-relaxed">
          I understand that this consultation is subject to Invest Trust Asset Management&apos;s client
          eligibility criteria, and that any information shared will be treated as strictly confidential.
          I consent to being contacted by the firm regarding this enquiry.
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto px-8 py-3.5 bg-sovereign text-white text-sm font-semibold rounded-md hover:bg-sovereign-700 focus:outline-none focus:ring-2 focus:ring-sovereign/40 focus:ring-offset-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting Request...
          </>
        ) : (
          "Request Consultation"
        )}
      </button>
    </form>
  );
}
