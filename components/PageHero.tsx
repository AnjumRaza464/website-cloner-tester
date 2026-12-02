import Image from "next/image";
import { img } from "@/lib/mockData";

export default function PageHero({
  eyebrow,
  title,
  seed,
}: {
  eyebrow: string;
  title: string;
  seed: string;
}) {
  return (
    <section className="duotone-wrap grain relative flex h-[70vh] min-h-[460px] items-end overflow-hidden">
      <Image
        src={img(seed)}
        alt=""
        fill
        priority
        sizes="100vw"
        className="duotone object-cover"
      />
      {/* darken for text */}
      <div className="absolute inset-0 z-[3] bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      <div className="container-w relative z-10 pb-16">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display mt-4 max-w-4xl text-5xl text-white md:text-7xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
