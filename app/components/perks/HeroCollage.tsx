/* /perks hero visual — Figma "visual · what people get" 7963:9831: two columns
   of photo tiles, tall/short then short/tall. The tiles slide, zoom and fade in,
   staggered in reading order (.hero-card-in). */

import park from "@/public/perks/tiles/hero-4.webp";
import movie from "@/public/perks/tiles/hero-3.webp";
import pizza from "@/public/perks/tiles/hero-2.webp";
import weekend from "@/public/perks/tiles/hero-1.webp";

import PhotoTile from "./PhotoTile";

const TALL = "h-[13.75rem] sm:h-[18.75rem]";
const SHORT = "h-[10.5rem] sm:h-[12.5rem]";
const SIZES = "(min-width: 768px) 18rem, 46vw";

export default function HeroCollage() {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      <div className="flex flex-col gap-3 md:gap-4">
        <PhotoTile eager enterDelay={150} image={weekend} alt="A resort pool lined with palm trees" moment="A weekend away" offer="Up to 18% off" where="850,000 hotels worldwide" className={TALL} sizes={SIZES} />
        <PhotoTile eager enterDelay={390} image={pizza} alt="Two friends sharing pizza on a sofa" moment="Pizza night" offer="20% off" where="Papa John's online orders" className={SHORT} sizes={SIZES} />
      </div>
      <div className="flex flex-col gap-3 md:gap-4">
        <PhotoTile eager enterDelay={270} image={movie} alt="A couple watching a film with popcorn" moment="Movie night" offer="Up to 25% off" where="AMC e-tickets" className={SHORT} sizes={SIZES} />
        <PhotoTile eager enterDelay={510} image={park} alt="Riders on a roller coaster" moment="A park day" offer="$30 average savings" where="Universal Orlando tickets" className={TALL} sizes={SIZES} />
      </div>
    </div>
  );
}
