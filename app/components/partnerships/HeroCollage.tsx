/* /partnerships hero visual: the /perks photo collage (two columns, tall/short
   then short/tall, same tile and entrance) showing what partners can offer.
   Labels are words from the page's own copy. */

import delivery from "@/public/gift2/gf-hero-grid-open-box.jpg";
import swag from "@/public/oneplatform/v3/event-attendees.jpg";
import gifts from "@/public/oneplatform/v3/partners.jpg";
import snacks from "@/public/snacks/sn2-occ-3.jpg";

import PhotoTile from "@/app/components/perks/PhotoTile";

const TALL = "h-[13.75rem] sm:h-[18.75rem]";
const SHORT = "h-[10.5rem] sm:h-[12.5rem]";
const SIZES = "(min-width: 768px) 18rem, 46vw";

export default function HeroCollage() {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      <div className="flex flex-col gap-3 md:gap-4">
        <PhotoTile eager enterDelay={150} image={swag} alt="A branded tote bag being handed to an event attendee" offer="Branded swag" className={TALL} sizes={SIZES} />
        <PhotoTile eager enterDelay={390} image={snacks} alt="Colleagues reaching for snacks from a shared box" offer="Snack boxes" className={SHORT} sizes={SIZES} />
      </div>
      <div className="flex flex-col gap-3 md:gap-4">
        <PhotoTile eager enterDelay={270} image={delivery} alt="A courier handing a Stadium box to a smiling recipient" offer="Global fulfillment" className={SHORT} sizes={SIZES} />
        <PhotoTile eager enterDelay={510} image={gifts} alt="A woman unwrapping a ceramic kettle from a gift box" offer="Global gifting" className={TALL} sizes={SIZES} />
      </div>
    </div>
  );
}
