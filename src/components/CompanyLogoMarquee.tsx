import { listHomeCarouselLogos } from "@/lib/homepage";
import Image from "next/image";

/**
 * Infinite horizontal marquee of company / project marks (matches Squarespace carousel media).
 * Duplicates the slide list for a seamless loop; static grid is shown when reduced motion is requested.
 * Light strip (`bg-white`): CDN logos often include a white mat so they blend with the bar, not the dark page.
 */
export function CompanyLogoMarquee() {
  const logos = listHomeCarouselLogos();

  return (
    <div
      aria-label="Companies and projects"
      className="relative bg-white"
      role="region"
    >
      <div className="home-logo-marquee-static flex flex-wrap items-center justify-center gap-x-12 gap-y-8 px-4 pb-10 pt-3">
        {logos.map((logo, index) => (
          <Image
            alt={logo.alt}
            className="h-12 w-auto max-w-[220px] object-contain transition hover:opacity-80"
            height={logo.height}
            key={`${logo.src}-static-${index}`}
            sizes="220px"
            src={logo.src}
            width={logo.width}
          />
        ))}
      </div>

      <div className="home-logo-marquee-animated relative overflow-hidden pb-8 pt-2">
        <div className="home-logo-marquee-track flex w-max items-center gap-x-16 gap-y-6 pr-16">
          {logos.map((logo, index) => (
            <Image
              alt={logo.alt}
              className="h-12 w-auto max-w-[220px] shrink-0 object-contain"
              height={logo.height}
              key={`${logo.src}-a-${index}`}
              sizes="220px"
              src={logo.src}
              width={logo.width}
            />
          ))}
          {logos.map((logo, index) => (
            <Image
              alt=""
              aria-hidden
              className="h-12 w-auto max-w-[220px] shrink-0 object-contain"
              height={logo.height}
              key={`${logo.src}-b-${index}`}
              sizes="220px"
              src={logo.src}
              width={logo.width}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
