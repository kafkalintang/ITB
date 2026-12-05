
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Motivation", href: "/motivation" },
  { label: "Majors", href: "/majors" },
  { label: "Quotes", href: "/quotes" },
  { label: "Videos", href: "/videos" },
  { label: "Find Major", href: "/find-major" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
        <Link href="/" className="shrink-0">
          <span className="block text-xl font-bold tracking-wider text-[#102D50]">
            ITB.
          </span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-slate-500">
            My Future College
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-xs font-medium text-slate-600 transition hover:text-blue-800"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/find-major"
          className="shrink-0 rounded-full bg-[#102D50] px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-800"
        >
          Explore ITB
        </Link>
      </nav>
    </header>
  );
}
// ITB - My Future College