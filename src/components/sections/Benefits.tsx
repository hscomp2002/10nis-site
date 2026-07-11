import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

const LEFT_ITEMS = [
  {
    icon: "/images/icon-benefit-1.svg",
    title: "Personalize Your Experience",
    description: "Easily adapt every element to fit your brand and workflow. From colors to logic.",
  },
  {
    icon: "/images/icon-benefit-2.svg",
    title: "Customization Options",
    description: "Personalize your dashboard and to display the information.",
  },
];

const RIGHT_ITEMS = [
  {
    icon: "/images/icon-benefit-3.svg",
    title: "Effortless Tracking",
    description: "Monitor your progress towards your financial goals in real-time.",
  },
  {
    icon: "/images/icon-benefit-4.svg",
    title: "Secure Bank Connections",
    description: "Link your accounts safely with bank-level encryption and protection.",
  },
];

function FeatureItem({
  icon,
  title,
  description,
  align,
}: {
  icon: string;
  title: string;
  description: string;
  align: "left" | "right";
}) {
  return (
    <div className={`flex flex-col gap-3 ${align === "right" ? "lg:items-end lg:text-right" : ""}`}>
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
        <Image src={icon} alt="" width={22} height={22} />
      </div>
      <h3 className="text-lg font-medium text-ink">{title}</h3>
      <p className="max-w-xs text-sm text-body">{description}</p>
    </div>
  );
}

export default function Benefits() {
  return (
    <section className="bg-lavender py-20 lg:py-28" id="benefits">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <SectionHeading
          eyebrow="Benefits"
          title="Designed for Your Everyday Life"
          description="Discover smart financial tools that empower you to save better, spend thoughtfully, and stay fully in control."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_minmax(240px,320px)_1fr] lg:items-center lg:gap-8">
          <div className="flex flex-col gap-10 lg:order-1">
            {LEFT_ITEMS.map((item) => (
              <FeatureItem key={item.title} {...item} align="left" />
            ))}
          </div>

          <div className="relative order-first mx-auto aspect-[2/3] w-full max-w-[280px] overflow-hidden rounded-[2rem] shadow-xl lg:order-2">
            <Image
              src="/images/benefit-gradient-card.png"
              alt=""
              fill
              className="object-cover"
              sizes="320px"
            />
            <Image
              src="/images/benefit-phone-apps.png"
              alt="Atoks app screens"
              fill
              className="object-contain object-bottom"
              sizes="320px"
            />
          </div>

          <div className="flex flex-col gap-10 lg:order-3">
            {RIGHT_ITEMS.map((item) => (
              <FeatureItem key={item.title} {...item} align="right" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
