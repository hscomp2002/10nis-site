import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { PersonIcon, QuoteIcon, StarIcon, TrendUpIcon } from "@/components/icons";

function Stars({ count = 4 }: { count?: number }) {
  return (
    <div className="flex gap-1 text-orange">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className="h-4 w-4" filled={i < count} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Users Say"
          description="Explore intelligent tools designed to help you save smarter, spend wiser, and stay in full control."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-4 lg:grid-rows-2">
          {/* Large testimonial card */}
          <div className="flex flex-col justify-between rounded-2xl border border-border p-8 lg:row-span-2">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/testimonial-avatar-1.png"
                  alt="William M"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-ink">William M</p>
                  <p className="text-sm text-body">CEO of NovaTech</p>
                </div>
              </div>
              <p className="mt-6 text-xl font-medium leading-snug text-ink">
                “Using this platform has completely changed way”
              </p>
              <p className="mt-4 text-sm leading-relaxed text-body">
                I handle my business payments. Everything is fast, secure, and
                easy to manage. Using this platform has completely changed the
                way I handle my business payments. Everything is fast,
                secure, and easy.”
              </p>
            </div>
            <div className="mt-8">
              <Stars count={4} />
            </div>
          </div>

          {/* Improved financial growth stat */}
          <div className="flex flex-col justify-between rounded-2xl border border-border p-8 lg:col-start-2 lg:row-start-2">
            <TrendUpIcon className="h-7 w-7 text-ink" />
            <div className="mt-8">
              <p className="text-4xl font-semibold text-ink">0%</p>
              <p className="mt-2 text-sm text-body">Improved Financial Growth</p>
            </div>
          </div>

          {/* Active users stat */}
          <div className="flex flex-col justify-between rounded-2xl border border-border p-8 lg:col-start-3 lg:row-start-1">
            <PersonIcon className="h-7 w-7 text-ink" />
            <div className="mt-8">
              <p className="text-4xl font-semibold text-ink">0K+</p>
              <p className="mt-2 text-sm text-body">Active Users Worldwide</p>
            </div>
          </div>

          {/* Gradient rating card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border p-8 lg:col-start-4 lg:row-start-1">
            <Image
              src="/images/testimonial-bg-gradient.png"
              alt=""
              fill
              className="object-cover"
              sizes="280px"
            />
            <p className="relative text-4xl font-semibold text-white/90">0%</p>
            <div className="relative mt-8">
              <Stars count={4} />
            </div>
          </div>

          {/* Dark quote card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-black p-8 lg:col-start-3 lg:col-span-2 lg:row-start-2">
            <QuoteIcon className="absolute right-8 top-8 h-6 w-6 text-white/20" />
            <p className="max-w-md text-lg leading-snug text-white">
              “I started with the free plan and quickly upgraded. The
              investment tools are clear, easy to understand, and actually
              helped me make smarter decisions.”
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Image
                src="/images/testimonial-avatar-3.png"
                alt="James R"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-white">James R</p>
                <p className="text-sm text-white/60">Business Owner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
