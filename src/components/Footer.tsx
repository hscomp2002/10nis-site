import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com", icon: "/images/social-icon-1.svg" },
  { label: "Dribbble", href: "https://www.dribbble.com", icon: "/images/social-icon-2.png" },
  { label: "Twitter", href: "https://www.twitter.com", icon: "/images/social-icon-3.svg" },
  { label: "GitHub", href: "https://www.github.com", icon: "/images/social-icon-4.svg" },
];

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Pages",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Usage Terms", href: "/terms-and-conditions" },
      { label: "404", href: "/this-page-does-not-exist" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-20">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div>
            <Link
              href="mailto:support@atoksapp.com"
              className="inline-flex items-center gap-3 rounded-full border border-border py-2 pl-2 pr-4 text-sm text-ink transition-colors hover:bg-mist"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist">
                <Image src="/images/icon-mail.png" alt="" width={18} height={16} />
              </span>
              support@atoksapp.com
              <ArrowUpRightIcon className="h-4 w-4" />
            </Link>

            <label className="mt-6 flex max-w-sm items-start gap-3 text-sm text-body">
              <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-primary" />
              Send me the ATOKS newsletter. I expressly agree to receive the
              newsletter and know that I can easily unsubscribe at any time.
            </label>
          </div>

          <div>
            <p className="text-sm text-body">Social media:</p>
            <div className="mt-3 flex gap-3">
              {SOCIALS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-ink transition-colors hover:bg-border"
                >
                  <Image src={social.icon} alt="" width={18} height={18} className="h-[18px] w-[18px]" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="font-medium text-ink">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-body transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6 pb-8 lg:px-20">
        <Image
          src="/images/footer-watermark.png"
          alt="Atoks"
          width={3409}
          height={1876}
          className="mx-auto w-full max-w-md object-contain opacity-[0.08]"
        />
      </div>
    </footer>
  );
}
