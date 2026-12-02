"use client";

import dynamic from "next/dynamic";

// decorative, non-critical client effects — loaded after the page is interactive
const Intro = dynamic(() => import("./Intro"), { ssr: false });
const SmoothScroll = dynamic(() => import("./SmoothScroll"), { ssr: false });
const CustomCursor = dynamic(() => import("./CustomCursor"), { ssr: false });
const ScrollProgress = dynamic(() => import("./ScrollProgress"), { ssr: false });
const BackToTop = dynamic(() => import("./BackToTop"), { ssr: false });

export default function ClientEnhancements() {
  return (
    <>
      <Intro />
      <SmoothScroll />
      <CustomCursor />
      <ScrollProgress />
      <BackToTop />
    </>
  );
}
