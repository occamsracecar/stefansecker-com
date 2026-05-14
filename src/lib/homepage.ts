/**
 * Homepage media metadata aligned with `cloned_site/content/stefansecker.com.html`.
 * Carousel assets are served from Squarespace CDN (not present in `cloned_site/images/`).
 */

export type HomeCarouselLogo = {
  /** Accessible label (mirrors export filenames where needed). */
  alt: string;
  /** Squarespace CDN URL for the logo or collage slide. */
  src: string;
  /** Intrinsic width for `next/image`. */
  width: number;
  /** Intrinsic height for `next/image`. */
  height: number;
};

const CAROUSEL_LOGOS: readonly HomeCarouselLogo[] = [
  {
    alt: "BCG X",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/61be7e78-b085-4ccb-8840-7923c3a082bc/bcg+x+logo.jpeg",
    width: 400,
    height: 233,
  },
  {
    alt: "Vision board",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/2d902ddf-2f34-4be7-930c-7d4817ad36f7/Vision+Board.jpg",
    width: 960,
    height: 540,
  },
  {
    alt: "BCG",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/6c55b3ea-f9e8-41ac-a0cb-24aec5680695/bcg+logo.png",
    width: 346,
    height: 146,
  },
  {
    alt: "Client work collage",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/6798a9c4-2818-4bed-8fa5-c26050ea1dc3/Untitled+presentation+%281%29.jpg",
    width: 960,
    height: 540,
  },
  {
    alt: "Rakuten",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/b9ca5b2c-12cf-4f57-9368-621771ee74fb/rakuten+logo+%281%29.png",
    width: 2000,
    height: 1350,
  },
  {
    alt: "SaaS growth clients — logo strip",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/9b2d435d-a80f-448e-a2cc-abbf0dd6596c/Logos+for+logo+slider+saas+growth+stefansecker.com+%282%29.png",
    width: 908,
    height: 377,
  },
  {
    alt: "Vision board",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/ed121434-e867-40a9-8572-0dc978ab129b/Vision+Board+%281%29.jpg",
    width: 960,
    height: 540,
  },
  {
    alt: "SaaS growth clients — logo strip",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/90ce16c3-50b7-4738-b6c2-8f1991f1282b/Logos+for+logo+slider+saas+growth+stefansecker.com+%281%29.png",
    width: 908,
    height: 377,
  },
  {
    alt: "SaaS growth clients — logo strip",
    src: "https://images.squarespace-cdn.com/content/v1/680a8a8617c7857227ca1548/94212f71-f16e-476c-b113-8de763c5d20d/Logos+for+logo+slider+saas+growth+stefansecker.com.png",
    width: 908,
    height: 377,
  },
];

/**
 * Returns homepage carousel slides (company marks and collages) in export order.
 */
export function listHomeCarouselLogos(): readonly HomeCarouselLogo[] {
  return CAROUSEL_LOGOS;
}
