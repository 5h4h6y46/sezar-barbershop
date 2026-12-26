import { HeroCompact, HeroDesktop } from "./Hero-desktop";
// import { HeroMobile } from "./Hero-mobile";
// import { HeroTablet } from "./Hero-tablet";

export function Hero() {
  return (
    <>
      <HeroDesktop />
      <HeroCompact />
      {/* <HeroDesktop /> */}

      {/* <HeroTablet />
      <HeroMobile /> */}
    </>
  );
}
