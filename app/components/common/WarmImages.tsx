"use client";

import { useEffect, useRef } from "react";
import { useSlideImages } from "@/hooks/useSlideImages";

/* For server-rendered marquees: drop inside the container, and once the page has loaded every lazy
   image in it is fetched, so none appears as an empty box as it moves into view. */
export default function WarmImages() {
  const ref = useRef<HTMLSpanElement>(null);
  const { warm } = useSlideImages();
  useEffect(() => {
    if (!warm) return;
    ref.current?.parentElement?.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
      img.fetchPriority = "low";
      img.loading = "eager";
    });
  }, [warm]);
  return <span ref={ref} hidden />;
}
