"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarDays } from "lucide-react";

export function StickyConsultationCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("ctaDismissed");
    if (dismissed) {
      setIsDismissed(true);
      return;
    }

    const timer = setTimeout(() => setIsVisible(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
    sessionStorage.setItem("ctaDismissed", "true");
  };

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-6 right-6 z-40 max-w-xs"
        >
          <div className="bg-sovereign-800 text-white rounded-xl shadow-glow border border-brand-mid/20 p-4 pr-10">
            <button
              onClick={handleDismiss}
              className="absolute top-2.5 right-2.5 p-1 rounded text-white/50 hover:text-white transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 p-1.5 bg-white/10 rounded">
                <CalendarDays className="w-4 h-4 text-gold" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  Discuss Your Investment Goals
                </p>
                <p className="text-xs text-white/65 mt-1 leading-relaxed">
                  Schedule a confidential consultation with our senior advisors.
                </p>
                <Link
                  href="/consultation"
                  className="inline-block mt-3 text-xs font-semibold bg-white text-sovereign px-4 py-2 rounded hover:bg-white/90 transition-colors"
                >
                  Book a Consultation
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
