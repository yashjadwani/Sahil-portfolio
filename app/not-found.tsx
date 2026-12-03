import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20">
      <p className="font-mono text-xs text-accent tracking-widest uppercase mb-4">
        404 / Route Not Found
      </p>
      <h1 className="font-display font-bold text-6xl sm:text-7xl md:text-8xl text-ink leading-none tracking-tight mb-6">
        Lost in{" "}
        <span className="text-highlight">
          Space
        </span>
      </h1>
      <p className="text-secondary font-body max-w-sm mb-10">
        This page doesn&apos;t exist—return home to explore selected UI/UX case studies.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-accent text-accent-ink font-display font-bold px-8 py-4 rounded-full text-sm hover:bg-accent-hover transition-colors duration-300"
      >
        Return Home →
      </Link>
    </div>
  );
}
