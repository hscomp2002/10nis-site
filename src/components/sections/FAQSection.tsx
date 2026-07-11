"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { ChevronDownIcon } from "@/components/icons";

const FAQS = [
  {
    question: "Is my financial data safe?",
    answer:
      "Yes. We use bank-grade encryption, multi-layer authentication, and continuous monitoring to ensure your data is always protected. Your information is never stored without encryption or shared with third parties.",
  },
  {
    question: "Does the app support multiple bank accounts?",
    answer:
      "Absolutely. You can connect and manage multiple bank accounts, cards, and digital wallets from a single dashboard, with real-time syncing across all of them.",
  },
  {
    question: "How does automated savings work?",
    answer:
      "Set a goal and Atoks automatically sets aside small amounts based on your spending patterns and income, so you save consistently without having to think about it.",
  },
  {
    question: "Will the app categorize my expenses automatically?",
    answer:
      "Yes. Every transaction is automatically sorted into smart categories using AI, giving you a clear breakdown of where your money goes each month.",
  },
  {
    question: "Is the app free to use?",
    answer:
      "Yes, the Starter plan is free forever with all the basics you need. You can upgrade to Plus or Premium anytime for more advanced tools.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[880px] px-6 lg:px-0">
        <SectionHeading
          eyebrow="FAQ"
          title="Your Questions Answered"
          description="Find quick answers to the most common questions about using our finance app."
        />

        <div className="mt-14 flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = index === openIndex;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border border-border transition-colors ${
                  isOpen ? "bg-lavender" : "bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left sm:px-8"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-ink sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-ink transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-6 text-sm leading-relaxed text-body sm:px-8">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
