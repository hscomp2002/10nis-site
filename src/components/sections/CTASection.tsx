import Image from "next/image";
import Link from "next/link";
import { ClockIcon, ShieldIcon, TagIcon } from "@/components/icons";

const BADGES = [
  { icon: ShieldIcon, label: "Bank-Level Security" },
  { icon: TagIcon, label: "No Hidden Fees" },
  { icon: ClockIcon, label: "Cancel Anytime" },
];

export default function CTASection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-10">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[2.5rem] bg-black">
        <Image
          src="/images/cta-section-bg.png"
          alt=""
          fill
          className="object-cover opacity-90"
          sizes="1360px"
        />
        <div className="relative px-6 py-20 text-center sm:px-12 lg:py-28">
          <h2 className="mx-auto max-w-2xl text-[32px] font-semibold leading-tight text-white sm:text-[44px] lg:text-[52px]">
            Start Building A Smarter Financial Future!
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/70">
            Join thousands of people already using [Your Brand] to save
            smarter, invest confidently, and manage their money securely —
            all in one place.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#pricing"
              className="flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#663CF6] via-[#FF8DA4] to-[#FFE999] px-7 text-[15px] font-medium text-white shadow-sm transition-opacity hover:opacity-90"
            >
              Get Started Today
            </Link>
            <Link
              href="#pricing"
              className="flex h-12 items-center justify-center rounded-full bg-white/10 px-7 text-[15px] font-medium text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/15"
            >
              Explore Plans
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-white/80">
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="relative mx-auto mt-14 h-[260px] w-[260px] sm:h-[320px] sm:w-[320px]">
            <Image
              src="/images/cta-phone.png"
              alt="Atoks app in hand"
              fill
              className="object-contain"
              sizes="320px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
