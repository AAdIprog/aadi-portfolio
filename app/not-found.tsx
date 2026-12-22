import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-shell flex-col justify-center px-5 sm:px-8">
      <p className="mono">Error 404 · off the flight plan</p>
      <h1 className="display h1 mt-5 max-w-[16ch]">
        You&apos;ve left the <span className="accent">map</span>.
      </h1>
      <p className="lede mt-6">
        Nothing lives at this address. It might be a typo, or a page I have not built yet.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Link href="/" className="sweep press">
          Back to the runway <span aria-hidden="true">→</span>
        </Link>
        <Link href="/projects" className="mono underline-grow">
          Or see the work
        </Link>
      </div>
      <p className="mono mt-16">404 · {new Date().getFullYear()}</p>
    </section>
  );
}
