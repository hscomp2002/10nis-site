import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

const ROWS = [
  {
    title: "Why Customers Prefer Our Service",
    description:
      "Our service is built on trust, transparency, and proven results. We focus on delivering real value, ensuring.",
    image: "/images/feature-chart-1.png",
    bg: "bg-[#FEF2FF]",
    reverse: false,
  },
  {
    title: "Seamless payments for today’s business",
    description:
      "We provide fast, secure, and frictionless payment solutions designed to keep today's businesses running smoothly.",
    image: "/images/feature-transaction.png",
    bg: "bg-peach",
    reverse: true,
  },
  {
    title: "Single platform delivering total financial clarity.",
    description:
      "Manage all your finances in one place with ease. From tracking expenses to monitoring growth.",
    image: "/images/feature-clarity.png",
    bg: "bg-lavender",
    reverse: false,
  },
];

export default function FeatureRows() {
  return (
    <section className="py-20 lg:py-28" id="features">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <SectionHeading
          eyebrow="Features"
          title="Powerful Features for Your Finances"
          description="Explore intelligent tools designed to help you save smarter, spend wiser, and stay in full control."
        />

        <div className="mt-16 flex flex-col gap-8">
          {ROWS.map((row) => (
            <div key={row.title} className={`rounded-[2rem] p-8 sm:p-12 lg:p-16 ${row.bg}`}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  row.reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="max-w-md">
                  <h3 className="text-[28px] font-medium leading-tight text-ink sm:text-[34px]">
                    {row.title}
                  </h3>
                  <p className="mt-5 text-base text-body">{row.description}</p>
                  <Link
                    href="#pricing"
                    className="mt-8 inline-flex h-12 items-center justify-center rounded-full border border-primary/50 px-6 text-[15px] font-medium text-ink transition-colors hover:bg-white"
                  >
                    Start tracking spend
                  </Link>
                </div>

                <div className="relative overflow-hidden rounded-2xl">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#a148b5] to-[#1a0620]" />
                  <div className="relative ml-6 aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                    <Image
                      src={row.image}
                      alt={row.title}
                      fill
                      className="object-cover object-left-top"
                      sizes="(min-width: 1024px) 560px, 90vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
