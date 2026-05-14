import { clonedSiteImageUrl } from "@/lib/clonedSiteImage";

/**
 * Growth hack deck entries: titles and front images match `cloned_site/content/growth-hacks.html`
 * (Squarespace deck). Each card shares the same back image (`Growth+Hacks+Backside_page-0001.jpg`).
 */

export type GrowthHackCard = {
  /** Short label (e.g. “AirBnB Craigslist”). */
  title: string;
  /** Public URL for the front face JPEG under `public/cloned-site-images/`. */
  frontSrc: string;
};

/** Shared back face for all cards (synced from `cloned_site/images/`). */
export const GROWTH_HACK_DECK_BACK_SRC = clonedSiteImageUrl(
  "Growth+Hacks+Backside_page-0001.jpg",
);

const CARDS: readonly GrowthHackCard[] = [
  {
    title: "AirBnB Craigslist",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+AirBnB+-+Craigslist.jpg"),
  },
  {
    title: "AirBnB Experiences",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+AirBnB+-+Experiences.jpg"),
  },
  {
    title: "AirBnB Photos",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+AirBnB+-+Photos.jpg"),
  },
  {
    title: "AirBnB Wishlists",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+AirBnB+Wishlists.jpg"),
  },
  {
    title: "Duolingo",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+Duolingo.jpg"),
  },
  {
    title: "Fitbit",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+Fitbit.jpg"),
  },
  {
    title: "HubSpot",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+Hubspot.jpg"),
  },
  {
    title: "PayPal",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+Paypal.jpg"),
  },
  {
    title: "Tinder",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+Tinder.jpg"),
  },
  {
    title: "Uber",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+-+Uber.jpg"),
  },
  {
    title: "AirBnB Cereals",
    frontSrc: clonedSiteImageUrl("Growth+Hacks+AirBnB-Cereals.jpg"),
  },
];

/**
 * Returns the ordered growth hack cards for the `/growth-hacks` page.
 */
export function listGrowthHackCards(): readonly GrowthHackCard[] {
  return CARDS;
}
