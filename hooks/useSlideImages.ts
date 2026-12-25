"use client";

import { useEffect, useState } from "react";

/* Loading rule for anything you swipe, tab or wait through to see (design.md, "Slide images"):
   the item on screen loads with the page, everything behind it is fetched as soon as the page has
   finished loading, so nothing shows an empty box when it is revealed.
   Save-Data visitors keep plain lazy loading. */

const saveData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/* `media`: for markup that only exists at some widths (display:none otherwise), so the hidden
   copy is never downloaded. */
export function useSlideImages(media?: string) {
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const mq = media ? window.matchMedia(media) : null;
    const sync = () => setLive(mq ? mq.matches : true);
    sync();
    mq?.addEventListener("change", sync);
    return () => mq?.removeEventListener("change", sync);
  }, [media]);

  useEffect(() => {
    if (saveData()) return;
    const done = () => setLoaded(true);
    if (document.readyState === "complete") {
      const timer = window.setTimeout(done, 0);
      return () => window.clearTimeout(timer);
    }
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  return {
    /** true once the rest may be fetched: render hidden copies of unmounted slides then */
    warm: live && loaded,
    /** `loading` for an image that is in the DOM; `first` = part of the item on screen at the start */
    loading: (first = false): "eager" | "lazy" => (live && (first || loaded) ? "eager" : "lazy"),
  };
}

/* The same for plain <img> files that are not in the DOM yet (another tab's photos). */
export function useWarmUrls(urls: readonly string[]) {
  const { warm } = useSlideImages();
  useEffect(() => {
    if (!warm) return;
    urls.forEach((src) => {
      const img = new window.Image();
      img.fetchPriority = "low";
      img.src = src;
    });
  }, [warm, urls]);
}
