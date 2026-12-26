import type { PageTranslationSet } from "../types";
import about from "./about.json";
import barbershopConsulting from "./barbershop-consulting.json";
import bestBarbershop from "./best-barbershop.json";
import booking from "./booking.json";
import groom from "./groom.json";
import hairColor from "./hair-color.json";
import hairTransplant from "./hair-transplant.json";
import hairTransplantAr from "./hair-transplant-ar.json";
import hairstyleJournal from "./hairstyle-journal.json";
import hairstyleNames from "./hairstyle-names.json";
import hairstyles from "./hairstyles.json";
import kish from "./kish.json";
import magazine from "./magazine.json";
import magazineBuzzCut from "./magazine-buzz-cut.json";
import magazineFashionHair from "./magazine-fashion-hair.json";
import magazineFlowCut from "./magazine-flow-cut.json";
import magazineHairProsthesis from "./magazine-hair-prosthesis.json";
import magazineHairToppik from "./magazine-hair-toppik.json";
import magazineMullet from "./magazine-mullet.json";
import magazineTaperFade from "./magazine-taper-fade.json";
import magazineTashrifat from "./magazine-tashrifat.json";
import shop from "./shop.json";

const registry: Record<string, PageTranslationSet> = {
  about: about as PageTranslationSet,
  "barbershop-consulting": barbershopConsulting as PageTranslationSet,
  "best-barbershop": bestBarbershop as PageTranslationSet,
  booking: booking as PageTranslationSet,
  groom: groom as PageTranslationSet,
  "hair-color": hairColor as PageTranslationSet,
  "hair-transplant": hairTransplant as PageTranslationSet,
  "hair-transplant-ar": hairTransplantAr as PageTranslationSet,
  "hairstyle-journal": hairstyleJournal as PageTranslationSet,
  "hairstyle-names": hairstyleNames as PageTranslationSet,
  hairstyles: hairstyles as PageTranslationSet,
  kish: kish as PageTranslationSet,
  magazine: magazine as PageTranslationSet,
  "magazine-buzz-cut": magazineBuzzCut as PageTranslationSet,
  "magazine-fashion-hair": magazineFashionHair as PageTranslationSet,
  "magazine-flow-cut": magazineFlowCut as PageTranslationSet,
  "magazine-hair-prosthesis": magazineHairProsthesis as PageTranslationSet,
  "magazine-hair-toppik": magazineHairToppik as PageTranslationSet,
  "magazine-mullet": magazineMullet as PageTranslationSet,
  "magazine-taper-fade": magazineTaperFade as PageTranslationSet,
  "magazine-tashrifat": magazineTashrifat as PageTranslationSet,
  shop: shop as PageTranslationSet,
};

/** Server-side lookup of all available translations for one page. */
export function getPageTranslations(
  key: string,
): PageTranslationSet | undefined {
  return registry[key];
}
