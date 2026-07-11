import Image from "next/image";

const LOGOS = [
  { src: "/images/trusted-logo-1.png", w: 541, h: 128 },
  { src: "/images/trusted-logo-2.png", w: 669, h: 128 },
  { src: "/images/trusted-logo-3.png", w: 173, h: 128 },
  { src: "/images/trusted-logo-4.png", w: 685, h: 128 },
  { src: "/images/trusted-logo-5.png", w: 289, h: 128 },
  { src: "/images/trusted-logo-6.png", w: 913, h: 128 },
];

export default function TrustedMarquee() {
  const track = [...LOGOS, ...LOGOS];

  return (
    <div className="overflow-hidden border-y border-border/60 py-10">
      <div className="flex w-max animate-marquee items-center gap-16">
        {track.map((logo, i) => (
          <Image
            key={i}
            src={logo.src}
            alt="Partner logo"
            width={logo.w}
            height={logo.h}
            className="h-8 w-auto shrink-0 object-contain opacity-70 grayscale"
          />
        ))}
      </div>
    </div>
  );
}
