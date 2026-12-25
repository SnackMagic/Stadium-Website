"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

import CarouselControls from "../common/CarouselControls";
import PillLink from "../common/PillLink";
import VideoModal from "./VideoModal";
import { useSlideImages } from "@/hooks/useSlideImages";

/* /about + /careers video-series / "Life at Stadium" rows. Same header and card language
   as HorizontalCarousel's "content" variant (#f7f7f7 r24 cards, Satoshi titles, #6b6c71
   copy), plus what these rows need: a small label per card ("Episode 3", "Desk setup"),
   a 16:9 thumbnail, an optional dark pill under the header, and a caller-supplied `id`
   so several carousels can share one page (HorizontalCarousel keys its track per variant).
   Cards with a `videoId` are buttons that open the YouTube lightbox (VideoModal). */

export type EpisodeItem = {
  label: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt?: string;
  /* YouTube id — the card becomes a button that plays it in a modal */
  videoId?: string;
};

export default function EpisodeCarousel({
  id,
  caption,
  captionColor = "#0e8850",
  title,
  description,
  cta,
  items,
}: {
  id: string;
  caption?: string;
  captionColor?: string;
  title: string;
  description?: string;
  cta?: { label: string; href: string };
  items: EpisodeItem[];
}) {
  const trackId = `episodes-${id}`;
  const { loading } = useSlideImages();
  const [video, setVideo] = useState<{ id: string; title: string } | null>(null);
  return (
    <section aria-labelledby={`${trackId}-title`} className="w-full overflow-x-hidden bg-white">
      <div className="flex flex-col gap-10">
        <div className="mx-auto flex w-full max-w-section flex-col items-start gap-6 px-section-x-sm md:px-section-x-md lg:px-section-x-lg">
          <div className="flex max-w-[52.5rem] flex-col gap-2">
            {caption && (
              <p
                data-animation="reveal"
                className="font-sans text-[0.75rem] font-bold uppercase leading-4 tracking-[0.0625rem]"
                style={{ color: captionColor }}
              >
                {caption}
              </p>
            )}
            <h2
              id={`${trackId}-title`}
              data-animation="reveal"
              className="font-display text-[1.75rem] font-bold leading-[1.08] tracking-[-0.03125rem] text-[#16171b] md:text-[2.25rem] lg:text-[2.75rem]"
            >
              {title}
            </h2>
            {description && (
              <p data-animation="reveal" className="mt-3 max-w-[42rem] font-sans text-[1.125rem] leading-[1.48] text-[#6b6c71]">
                {description}
              </p>
            )}
          </div>
          {cta && <PillLink label={cta.label} href={cta.href} />}
        </div>

        <div className="flex w-full flex-col gap-8 overflow-clip">
          <ul
            id={trackId}
            tabIndex={0}
            aria-label={`${title} — scrollable`}
            className="carousel-bleed flex gap-6 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, i) => (
              <li key={item.title} className="shrink-0">
                <article className="group relative flex w-[18rem] shrink-0 flex-col gap-5 overflow-hidden rounded-3xl bg-[#f7f7f7] p-2 transition-shadow duration-200 has-[button:hover]:shadow-[0_0.75rem_2rem_rgba(22,23,27,0.12)] md:w-[21.5rem]">
                  <div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-[#e0e0e0]">
                    <Image
                      src={item.image}
                      alt={item.alt ?? item.title}
                      fill
                      quality={85}
                      loading={loading(i < 3)}
                      fetchPriority="low"
                      sizes="(min-width: 768px) 20.5rem, 17rem"
                      className="object-cover transition-transform duration-500 ease-out group-has-[button:hover]:scale-105"
                    />
                    {item.videoId && (
                      <span aria-hidden className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.25)] transition-transform duration-200 group-has-[button:hover]:scale-110">
                        <svg viewBox="0 0 10 12" className="ml-0.5 h-4 w-3.5 fill-pricing-ink">
                          <path d="M0 0v12l10-6z" />
                        </svg>
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 px-4 pb-5">
                    <span className="font-sans text-[0.75rem] font-bold uppercase leading-4 tracking-[0.0625rem] text-[#6b6c71]">
                      {item.label}
                    </span>
                    <h3 className="font-display text-[1.25rem] font-bold leading-7 text-[#16171b]">
                      {item.videoId ? (
                        /* stretched button: the whole card is the click target */
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => setVideo({ id: item.videoId!, title: item.title })}
                          className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-pricing-ink"
                        >
                          {item.title}
                          <span className="sr-only"> — play video</span>
                        </button>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="font-sans text-[0.9375rem] leading-[1.45] text-[#6b6c71]">{item.description}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <CarouselControls trackId={trackId} scrollAmount={368} />
        </div>
      </div>
      <VideoModal video={video} onClose={() => setVideo(null)} />
    </section>
  );
}
