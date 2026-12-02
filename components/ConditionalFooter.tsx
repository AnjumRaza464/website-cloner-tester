"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function ConditionalFooter() {
  const pathname = usePathname();
  // the home page is a full-screen, non-scrolling slider — no footer there
  if (pathname === "/") return null;
  return <Footer />;
}
