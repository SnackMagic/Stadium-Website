/* /catalog · Trade Shows and Print — Figma "3. Catalog page section" (7980:10258,
   7980:10355) and "4. Product pop-ups". The walls are the Figma columns, tile for
   tile; product lines are `id | pill | name | description | good for | options`. */

import type { MosaicItem, Product } from "./data";

function parse(dir: string, lines: string): Record<string, Product> {
  return Object.fromEntries(
    lines.trim().split("\n").map((line) => {
      const [id, category, name, description, goodFor, options] = line.split("|");
      return [id, { name, category, description, goodFor, options: options.split(";"), image: `/catalog-page/${dir}/${id}.jpg` }];
    }),
  );
}

const TRADE_PRODUCTS = parse(
  "trade-shows",
  `
b47a206a9e|Booth displays|Pop-up booth wall|A curved fabric wall and matching counter that turn an empty space into your booth.|Trade shows, conferences|Straight or curved;Matching counter;Travel case
ac4f826f9f|Booth displays|Full booth set|Wall, hanging banner, table, flags, and giveaways, made together so every piece matches.|Your biggest show of the year|Wall;Hanging banner;Table cover;Flags
82510accf4|Booth displays|Demo counter|A wrapped counter for demos, sign-ups, and handing things out.|Product demos, check-in|Curved or straight;Shelf inside;Custom wrap
e8afcb7680|Booth displays|Lightbox tower|A lit fabric tower people can see from across the hall.|Large halls, evening events|Two or four sided;Swappable prints
08cd4a2753|Banners|Retractable banner|Pulls up in seconds, packs into its own base, and goes to the next show.|Booths, lobbies, registration|Single or double sided;Carry case;Swappable prints
605e2388ec|Banners|Hanging banner|A fabric ring above your booth, so people find you before they reach you.|Large trade shows|Circle;Square;Printed inside and out
dc8cb7f537|Banners|Tabletop banner|A small retractable banner for tables with no room behind them.|Small booths, career fairs|Letter size;Taller size;Card holder
4d83d7d72d|Banners|Step and repeat|A photo backdrop with your logo in every shot people share.|Launches, parties, press|Fabric or vinyl;Adjustable frame
446be43733|Signage|Wayfinding sign|Points people from the front door to your room.|Conferences, offsites|Freestanding;A-frame;Floor graphics
3f13b8b56a|Tents|Event tent|A branded canopy with printed walls, ready for sun or rain.|Outdoor events, pop-ups|Back wall;Half walls;Printed valance
61c2efbe3d|Flags|Feather flags|Movement and height that people spot from a distance.|Outdoor events, entrances|Feather;Teardrop;Blade;Indoor or ground base
3738033aec|Table throws|Fitted table cover|Turns the venue's table into part of your booth.|Booths, registration desks|Fitted;Stretch;Open back
ac3c7b0826|Table throws|Booth table set|A branded table, already stocked with the giveaways you picked.|Trade shows, career fairs|Table cover;Totes;Drinkware
b0f1d81246|Giveaways|Event giveaways|Totes, tees, drinkware, and notebooks people keep after the show.|Booth visitors, attendee gifts|Totes;Drinkware;Tees;Notebooks
7a116422ad|Giveaways|Lanyards and badges|Your brand on every attendee, all day.|Conferences, company events|Printed or woven;Badge holder;Printed badges
cc157bf565|Team apparel|Event team polo|Makes your team easy to find on a busy floor.|Booth staff, event crew|Embroidered;Printed;Men's and women's fits
d9b36b5174|Booth displays|Backlit wall|A fabric wall lit from inside, so your message reads from across the hall.|Trade shows, launches|Straight or L-shape;Single or double sided;Travel case
dedaa3a3f9|Booth displays|Display shelving|A wall unit with shelves and a screen for products, samples, and demos.|Demos, product launches|Lit shelves;Screen mount;Lockable base
2f94a05d0b|Booth displays|Lounge set|Seating and a low table in your colors, for the conversations worth sitting down for.|Meetings, hospitality|Two or four seats;Branded cushions;Side table
43710fbeaf|Booth displays|Charging table|A bar-height table that charges phones and keeps people at your booth.|Lobbies, lounges, booths|Wireless pads;Full wrap;Bar height
a2b0031f7f|Signage|Floor graphics|Printed floor decals that point people straight to your booth.|Wayfinding, entrances|Round or custom shape;Non-slip finish;Removable
889f5414e8|Signage|Entrance arch|A freestanding arch that makes the arrival feel like part of the event.|Conferences, summits|Square or curved;Indoor or outdoor;Reusable frame
2d455266c7|Signage|Sidewalk sign|A folding A-frame for registration, directions, and daily schedules.|Venues, storefronts|Double sided;Swap the print;Folds flat
c61908c5c0|Flags|Teardrop flags|A curved flag that keeps its shape, and your logo, in the wind.|Outdoor events, campuses|Three heights;Ground stake or base;Single or double sided
38fec2e08d|Signage|Lectern|A branded front for the podium, so your logo is in every photo from the stage.|Keynotes, panels|Full front or panel;Oak or white;Mic ready
8effb6dac7|Giveaways|Welcome kit|A bag packed with a bottle, notebook, and program, ready at registration.|Attendees, speakers|Choose the items;Packed for you;Names on kits
a4f870d794|Team apparel|Team caps|Embroidered caps that make your booth team easy to spot.|Booth staff, giveaways|Mix of colors;Embroidered logo;Adjustable
89b81a8f0a|Table throws|Table runner|A printed runner that brands any table over a plain cloth.|Career fairs, sign-in tables|Two widths;Full color;Washable
`,
);

const PRINT_PRODUCTS = parse(
  "print",
  `
5aa0013afd|Brochures|Folded brochure|The piece a sales team leaves behind and people keep.|Sales meetings, events|Bi-fold;Tri-fold;Multi-page
c0c6965b13|Booklets|Booklet|For stories that need more than one page.|Catalogs, onboarding guides|Stitched;Perfect bound;Choice of paper
d39bf3ec07|Booklets|Lookbook|A thicker book with colored edges that stays on the desk.|Launches, client gifts|Perfect bound;Painted edges;Heavy cover
ea9de4cb79|Direct mail|Direct mail set|Postcards and an envelope that stand out in a stack of mail.|Campaigns, event invites|Postcards;Envelopes;Batch or campaign
2977d60cac|Direct mail|Postcard|A short message that lands at the front door.|Promotions, reminders|Standard or large;Matte or gloss
4fa7f4879e|Flyers|Flyer|Quick to print and easy to reprint when the offer changes.|Promotions, hiring, in-store|Single sided;Double sided;Fast reprints
f442cde6c4|Posters|Poster|Large, bright, and hard to walk past.|Offices, events, store windows|Any size;Paper;Mounted
a665e29635|Posters|Mounted board|A stiff printed board that stands or hangs on its own.|Lobbies, meeting rooms|Foam board;Easel back;Wall mount
b6a5aa692a|Stickers|Sticker roll|Die-cut stickers on a roll, ready to hand out or pack.|Events, packaging|Any shape;Rolls;Weatherproof vinyl
7782233e5c|Stickers|Sticker sheet|A full set of designs on one sheet.|Welcome kits, giveaways|Custom layout;Matte or gloss
2c64ecea0d|Stickers|Laptop decals|Vinyl stickers made to last on laptops and bottles.|New hires, communities|Die-cut;Weatherproof vinyl
06da1777b9|Door hangers|Door hanger|A simple message in the one place everyone looks.|Local promotions, hotel events|Single sided;Double sided;Die-cut
2c161f63d9|Cards|Thank-you card|A printed note that makes any package feel personal.|Swag kits, client gifts|Folded or flat;Envelope;Textured paper
ab5fbb1851|Business cards|Painted edges|Color on every side of the stack.|Sales teams, new hires|Match a brand color;Heavy stock;Any finish
2b4e2466c3|Print in kits|Print in a swag kit|Add a card or booklet to any kit and we pack it all together.|Onboarding, client gifts|Card;Booklet;Stickers
9ed5cbbdb4|Print sets|Matching print set|Every piece you need, designed together and printed to match.|Rebrands, launches|Brochure;Booklet;Mail;Stickers
6cc6162669|Stationery|Presentation folder|A pocket folder that holds the proposal, the one-sheet, and your card.|Sales meetings, onboarding|One or two pockets;Card slot;Soft-touch cover
5c9dc00733|Stationery|Stationery set|Letterhead, envelopes, and notepads that share one look.|Executive teams, offices|Letterhead;Lined envelopes;Notepads
2388e0dbd6|Stationery|Printed notebooks|Softcover notebooks with your design across the whole cover.|New hires, workshops|Lined, dotted, or blank;Stitched spine;Full cover print
e6dba13c57|Booklets|Event program|The agenda, speakers, and map in one piece people keep on their seat.|Conferences, summits|Folded or stapled;Any page count;Matching badges
d04b1e235e|Large format|Wall mural|A full wall printed to size, for offices, lobbies, and event spaces.|Offices, lobbies|Printed to size;Removable;Matte finish
7f7c8348ed|Large format|Window graphics|See-through or solid graphics that turn glass into your front page.|Storefronts, offices|Clear or solid;Cut to shape;Removable
73798413c1|Packaging|Printed boxes|Boxes and sleeves in your design, made to fit what goes inside.|Gifts, new hire kits|Box or sleeve;Printed inside;Tissue paper
45a865807c|Packaging|Hang tags|Thick printed tags that finish off apparel and gifts.|Apparel, gifts|Cotton cord;Two sided;Custom shape
03b14e661d|Cards|Table tent|A folded card for tables, with a menu, a message, or a code to scan.|Events, cafeterias|Two or three sided;QR code;Any size
348c9c4f29|Stationery|Desk calendar|A year of your brand on their desk, one month at a time.|Clients, year-end gifts|Wood stand;Twelve designs;Key dates added
3c21cb53b2|Cards|Gift card holder|A printed holder that makes a gift card feel like a gift.|Rewards, thank-yous|Card slot;Room for a note;Matching envelope
7bd06b4640|Business cards|Classic|A smooth, bright card with a matte or gloss coat.|Everyday use, large teams|Matte or gloss;One or two sided;Any size
1010bc5b6b|Business cards|Soft touch|A velvety matte card that feels as good as it looks.|Client meetings, leadership|Soft matte coat;Add foil or gloss;One or two sided
d6cdb1dc77|Business cards|Extra thick|Layered stock with a line of color through the edge.|Founders, sales leaders|Choose the edge color;Uncoated;Two sided
4c3ef88eb4|Business cards|Cotton|Soft, uncoated, and naturally textured. Easy to write on.|Design-led brands|Uncoated;Letterpress ready;Bright or natural white
ea1a6b21a9|Business cards|Recycled|Kraft stock with visible fibers and a natural finish.|Sustainability programs|Kraft or white;Uncoated;One or two sided
fecea8b26f|Business cards|Textured|A fine woven ridge you can feel under your thumb.|Hospitality, finance|Choose the color;Uncoated;Two sided
39abd92c44|Business cards|Gold foil|Metallic gold on a logo, a name, or a line drawing.|Executives, events|One or both sides;Any paper color;Matte or bright gold
46831ee558|Business cards|Silver foil|Metallic silver that catches the light on dark stock.|Executives, launches|One or both sides;Best on dark paper;Fine lines or solid
f58bb870d8|Business cards|Raised gloss|A clear raised layer that lifts your logo off the card.|Tech, product teams|Logo or full pattern;Matte base;One or both sides
13d18f2544|Business cards|Letterpress|Ink pressed deep into thick cotton stock.|Law, design, hospitality|Cotton stock;One or two inks;No-ink impression
f55169f3a8|Business cards|Rounded corners|Smooth corners that stay neat in a wallet.|Field teams, events|All corners or two;Any paper;Any size
`,
);

/* Second photos of a product in the wall: same pop-up copy, own picture. */
const SECOND = { bef52361e9: "3f13b8b56a", f6404319b1: "4d83d7d72d", "0a95482aba": "cc157bf565", "89e8db45e5": "08cd4a2753" } as Record<string, string>;

/* A tile is `id:height` (Figma px on a 150 wide column), optionally `:label`;
   a fact is `=value:height:line`. */
function wall(dir: string, products: Record<string, Product>, columns: string[]): MosaicItem[][] {
  return columns.map((column) =>
    column.split("|").map((tile, i): MosaicItem => {
      const [id, height, label] = tile.split(":");
      const h = Number(height) / 16;
      const delay = (i % 4) * 70;
      if (id.startsWith("=")) return { kind: "stat", stat: { value: id.slice(1), label }, h, delay };
      const base = products[id] ?? products[SECOND[id]];
      /* no pop-up in Figma (the show-floor photo): a picture, not a button */
      const product: Product = base
        ? { ...base, image: `/catalog-page/${dir}/${id}.jpg`, label }
        : { name: label ?? "", category: "", description: "", image: `/catalog-page/${dir}/${id}.jpg`, label, plain: true };
      return { kind: "product", product, h, delay };
    }),
  );
}

export const TRADE_WALL = wall("trade-shows", TRADE_PRODUCTS, [
  "b47a206a9e:180|=170+:150:countries we ship to|cc157bf565:190|d9b36b5174:190|bef52361e9:170",
  "7a116422ad:190:Lanyards|605e2388ec:160|=On time:150:Timed to land before setup|a4f870d794:170|43710fbeaf:190",
  "3f13b8b56a:170|82510accf4:200|b0f1d81246:170|a2b0031f7f:160|38fec2e08d:190",
  "=One team:150:Designs, makes, and ships it all|4d83d7d72d:190:Step and repeat|446be43733:190|2f94a05d0b:190|f6404319b1:160",
  "ac4f826f9f:200|=Stored:160:Held between shows, ready to ship again|3738033aec:160|c61908c5c0:180|dedaa3a3f9:170",
  "61c2efbe3d:190:Flags|dc8cb7f537:180|=Matched:150:Every piece in your brand|89b81a8f0a:170|2d455266c7:190",
  "=26K+:150:swag products to add|e8afcb7680:210|08cd4a2753:170|8effb6dac7:190|0a95482aba:160",
  "d6d652b3e9:180:Trade shows|=Reusable:150:Built to travel, show after show|ac3c7b0826:190|889f5414e8:160|89e8db45e5:190",
]);

export const PRINT_WALL = wall("print", PRINT_PRODUCTS, [
  "7bd06b4640:190:Classic|d39bf3ec07:180|46831ee558:160:Silver foil|4fa7f4879e:190|2388e0dbd6:190",
  "ea9de4cb79:190:Direct mail|39abd92c44:170:Gold foil|fecea8b26f:160:Textured|d04b1e235e:170|73798413c1:190",
  "=170+:150:countries we ship to|1010bc5b6b:190:Soft touch|06da1777b9:190|b6a5aa692a:180|45a865807c:160",
  "5aa0013afd:180|d6cdb1dc77:170:Extra thick|2c161f63d9:160:Thank-you cards|6cc6162669:190|03b14e661d:160",
  "f58bb870d8:190:Raised gloss|2c64ecea0d:180|13d18f2544:160:Letterpress|f442cde6c4:190|348c9c4f29:180",
  "a665e29635:210|4c3ef88eb4:180:Cotton|c0c6965b13:160|7f7c8348ed:170|5c9dc00733:190",
  "ab5fbb1851:190:Painted edges|9ed5cbbdb4:200|7782233e5c:170|f55169f3a8:160:Rounded corners|3c21cb53b2:190",
  "=Any run:150:A single batch or a year's supply|ea1a6b21a9:170:Recycled|2977d60cac:190|2b4e2466c3:170|e6dba13c57:160",
]);
