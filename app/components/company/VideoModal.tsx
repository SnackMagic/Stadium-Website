"use client";

import { useEffect, useRef } from "react";

/* YouTube lightbox for the /about + /careers episode cards (the live pages open each
   card's video in a modal). Same approach as pricing/PackagesModal: native <dialog> +
   showModal() gives the top layer, focus trap, Escape and an inert page for free;
   clicking the scrim closes it and page scroll is locked while open. The iframe is only
   mounted while a video is selected, so closing stops playback. */
export default function VideoModal({
  video,
  onClose,
}: {
  video: { id: string; title: string } | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (video && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!video && d.open) d.close();
  }, [video]);

  return (
    <dialog
      ref={ref}
      aria-label={video?.title ?? "Video"}
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto w-[min(100%-2rem,60rem)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80"
    >
      <div className="flex flex-col items-end gap-3">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close video"
          className="flex size-10 items-center justify-center rounded-full bg-white text-pricing-ink transition-colors hover:bg-[#ececee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-4 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
          {video && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          )}
        </div>
      </div>
    </dialog>
  );
}
