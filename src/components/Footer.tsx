
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#102D50] px-6 py-14 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">
        <div>
          <h2 className="text-3xl font-bold tracking-wider">ITB.</h2>
          <p className="mt-3 text-sm text-blue-200">
            My Future College
          </p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            A personal creative project dedicated to exploring
            the beauty and inspiration of Institut Teknologi Bandung.
          </p>
        </div>

        <div>
          <p className="mb-5 text-sm font-semibold">Explore</p>
          <div className="grid grid-cols-2 gap-x-10 gap-y-4 text-sm text-slate-300">
            <Link href="/about">About</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/motivation">Motivation</Link>
            <Link href="/majors">Study Programs</Link>
            <Link href="/quotes">Student Quotes</Link>
            <Link href="/videos">Videos</Link>
            <Link href="/find-major">Find Your Major</Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/20 pt-7 text-xs text-slate-400">
        <p>© 2026 ITB — My Future College. Independent personal project, not an official ITB website.</p>
      </div>
    </footer>
  );
}
