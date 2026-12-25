/* Hero background rotation — the headline word and its background video advance
   together on one shared index (see Hero.tsx). This array is the single source
   of truth for both.

   TO UPDATE / SCALE:
   - Edit a `word`, or add / remove a slide — the word shuffle and the video
     background both follow the array automatically (any length works).
   - Point `video` at your own files. Drop dedicated hero clips in
     public/videos/hero/ and swap the paths below.
   - Keep clips muted-friendly (they autoplay muted, looping) and similar
     aspect so object-cover crops them consistently.

   `av1` = the same 720p picture in AV1, about 40% smaller; played where the browser can decode it,
   `video` (H.264) everywhere else. Re-make from the HD file when a clip changes:
     ffmpeg -i x-hd.mp4 -vf scale=1280:720:flags=lanczos -c:v libsvtav1 -preset 3 -crf 36 -g 48
       -pix_fmt yuv420p -an -movflags +faststart x-10s-av1.mp4

   NOTE: clips are muted, no audio: *-10s.mp4 = 1280x720 (~1-2.4 MB, plays first),
   *-hd.mp4 = 1920x1080 (~3-6 MB, downloaded in the background and swapped in). */

/* `video` = fast 720p clip that plays first; `hd` = 1080p version fetched in the background and swapped in */
export type HeroSlide = { word: string; video: string; av1?: string; hd: string; poster: string };

export const HERO_SLIDES: HeroSlide[] = [
  { word: "people", video: "/videos/hero/people-10s.mp4", av1: "/videos/hero/people-10s-av1.mp4", hd: "/videos/hero/people-hd.mp4", poster: "/videos/hero/people-10s.webp" },
  { word: "partners", video: "/videos/hero/partners-10s.mp4", av1: "/videos/hero/partners-10s-av1.mp4", hd: "/videos/hero/partners-hd.mp4", poster: "/videos/hero/partners-10s.webp" },
  { word: "customers", video: "/videos/hero/customers-10s.mp4", av1: "/videos/hero/customers-10s-av1.mp4", hd: "/videos/hero/customers-hd.mp4", poster: "/videos/hero/customers-10s.webp" },
  { word: "employees", video: "/videos/hero/employees-10s.mp4", av1: "/videos/hero/employees-10s-av1.mp4", hd: "/videos/hero/employees-hd.mp4", poster: "/videos/hero/employees-10s.webp" },
  { word: "community", video: "/videos/hero/community-10s.mp4", av1: "/videos/hero/community-10s-av1.mp4", hd: "/videos/hero/community-hd.mp4", poster: "/videos/hero/community-10s.webp" },
];

/* Fallback hold time, used only when no clip is playing (poster-only: Save-Data / autoplay blocked).
   With video, the active clip's end advances word + clip (100 ms crossfade), so no moment is cut. */
export const HERO_SLIDE_INTERVAL_MS = 9000;

/* /new-home order (2026-10-27): People → Employees → Customers → Partners → Community. */
const bySlideWord = (word: string) => HERO_SLIDES.find((s) => s.word === word)!;
export const HERO_SLIDES_NEW_HOME: HeroSlide[] = ["people", "employees", "customers", "partners", "community"].map(bySlideWord);
