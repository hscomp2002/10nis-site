import Image from "next/image";
import Link from "next/link";
import { StarIcon } from "@/components/icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6 pt-10 text-center lg:px-20 lg:pt-14">
        <div className="flex items-center justify-center gap-3">
          <div className="flex -space-x-3">
            <Image
              src="/images/avatar-1.png"
              alt="Alan Alex"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border-2 border-white object-cover"
            />
            <Image
              src="/images/avatar-2.png"
              alt="Othera"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border-2 border-white object-cover"
            />
            <Image
              src="/images/avatar-3.png"
              alt="Lili"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border-2 border-white object-cover"
            />
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-orange text-xs font-semibold text-white">
              80+
            </div>
          </div>
          <div className="text-left text-sm">
            <div className="flex items-center gap-1 text-ink">
              <StarIcon className="h-3.5 w-3.5 text-orange" />
              <span className="font-medium">4.5+</span>
            </div>
            <p className="text-body">1,000+ Customer joined</p>
          </div>
        </div>

        <h1 className="mx-auto mt-8 max-w-4xl text-[42px] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[58px] lg:text-[78px]">
          Take Control of Your Financial Journey
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base text-body">
          HAQQ Wallet is a community-governed DAPP marketplace. A hub for all
          products, designed to meet users needs.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="#pricing"
            className="flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#663CF6] via-[#FF8DA4] to-[#FFE999] px-7 text-[15px] font-medium text-white shadow-sm transition-opacity hover:opacity-90"
          >
            Get Started Today
          </Link>
        </div>
      </div>

      <div className="relative mx-auto mt-8 h-[380px] max-w-[1280px] px-6 sm:h-[460px] lg:h-[600px] lg:px-20">
        <div className="relative mx-auto h-full w-[280px] sm:w-[340px] lg:w-[420px]">
          <Image
            src="/images/hero-phone.png"
            alt="Atoks app dashboard on a phone"
            fill
            priority
            className="object-contain object-top"
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 340px, 280px"
          />
        </div>

        <div className="absolute left-0 top-[38%] flex w-56 items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.15)] sm:left-[4%] lg:left-[8%]">
          <Image src="/images/icon-apple.svg" alt="Apple" width={40} height={40} className="h-10 w-10 shrink-0" />
          <div className="min-w-0 flex-1 text-left">
            <p className="truncate text-sm font-medium text-ink">Apple</p>
            <p className="truncate text-xs text-body">Subscriptions</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm font-medium text-ink">$5.99</p>
            <p className="text-xs text-body">20 Jan 2025</p>
          </div>
        </div>

        <div className="absolute right-0 top-[58%] flex w-56 items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.15)] sm:right-[4%] lg:right-[8%]">
          <Image src="/images/icon-spotify.svg" alt="Spotify" width={40} height={40} className="h-10 w-10 shrink-0" />
          <div className="min-w-0 flex-1 text-left">
            <p className="truncate text-sm font-medium text-ink">Spotify</p>
            <p className="truncate text-xs text-body">Subscriptions</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm font-medium text-ink">$8.99</p>
            <p className="text-xs text-body">21 Jan 2025</p>
          </div>
        </div>
      </div>

      <p className="mx-auto max-w-[1280px] px-6 pb-16 pt-4 text-center text-lg font-medium text-body lg:px-20">
        Trusted by Teams Around the Globe
      </p>
    </section>
  );
}
