import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden pt-28">
      <div className="mesh-bg" />
      <div className="container-w relative z-10 text-center">
        <p className="display text-[26vw] leading-none text-gradient md:text-[18vw]">
          404
        </p>
        <h1 className="display mt-2 text-3xl md:text-4xl">Lost in the studio</h1>
        <p className="mono-body mx-auto mt-4 max-w-md text-sm text-muted">
          The page you&apos;re looking for drifted off into a dead-black sky.
          Let&apos;s get you back to where unicorns are born.
        </p>
        <Link href="/" className="btn-solid mt-8">
          Back home
        </Link>
      </div>
    </section>
  );
}
