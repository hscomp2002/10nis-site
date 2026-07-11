"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { CheckIcon } from "@/components/icons";

const PLANS = [
  {
    id: "premium",
    name: "Premium (Full Access)",
    price: "$19.9/month",
    description: "For growing users who want tools.",
    cta: "Upgrade to Premium",
    features: [
      "Everything in Pro Plan",
      "Account Management",
      "Dedicated Manager",
      "Advanced insights",
      "Export data to CSV",
      "24/7 premium support",
      "Unlimited team member",
      "Customizable dashboards",
      "Collaborative workspace",
      "Automated savings goals",
      "Monthly financial reports",
      "Secure document storage",
    ],
  },
  {
    id: "plus",
    name: "Plus (Most Popular)",
    price: "$9.9/month",
    description: "For serious users who want it all.",
    cta: "Upgrade to Plus",
    features: [
      "Everything in Starter Plan",
      "Unlimited bank connections",
      "Advanced insights",
      "Export data to CSV",
      "Priority email support",
      "Customizable dashboards",
      "Automated savings goals",
      "Weekly financial reports",
    ],
  },
  {
    id: "starter",
    name: "Starter (Free)",
    price: "$0.0/month",
    description: "For individuals who want the basics.",
    cta: "Get Started Free",
    features: [
      "Basic expense tracking",
      "Single bank connection",
      "Monthly summary reports",
      "Community support",
      "Standard security",
      "Mobile app access",
    ],
  },
] as const;

export default function PricingSection() {
  const [selectedId, setSelectedId] = useState<(typeof PLANS)[number]["id"]>("premium");
  const selected = PLANS.find((p) => p.id === selectedId) ?? PLANS[0];

  return (
    <section className="py-20 lg:py-28" id="pricing">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, Transparent Pricing"
          description="No hidden fees. No surprises. Choose the plan that fits your financial goals, upgrade anytime you want."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-[2rem] border-2 border-primary/30 p-8 sm:p-10">
            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {selected.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2.5 text-sm text-ink">
                  <CheckIcon className="h-4 w-4 shrink-0 text-primary" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="mt-10 h-14 w-full rounded-full bg-black text-[15px] font-medium text-white transition-opacity hover:opacity-85"
            >
              {selected.cta}
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {PLANS.map((plan) => {
              const isSelected = plan.id === selectedId;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedId(plan.id)}
                  className={`flex items-center justify-between rounded-2xl border p-6 text-left transition-colors ${
                    isSelected
                      ? "border-transparent bg-gradient-to-r from-[#8543F4] via-[#ED81FF] to-[#FF9B5D] text-white"
                      : "border-border bg-white text-ink hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                        isSelected ? "border-white" : "border-border"
                      }`}
                    >
                      {isSelected && <span className="h-3 w-3 rounded-full bg-white" />}
                    </span>
                    <div>
                      <p className="text-lg font-medium">{plan.name}</p>
                      <p className={`text-sm ${isSelected ? "text-white/80" : "text-body"}`}>
                        {plan.description}
                      </p>
                    </div>
                  </div>
                  <p className="shrink-0 text-lg font-medium">{plan.price}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
