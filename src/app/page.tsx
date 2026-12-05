import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  GraduationCap,
  Heart,
  Lightbulb,
  Play,
  Sparkles,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "About ITB",
    description: "Discover the story, history, and identity of ITB.",
    href: "/about",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Campus Gallery",
    description: "Explore beautiful buildings and campus scenery.",
    href: "/gallery",
    icon: Camera,
  },
  {
    number: "03",
    title: "Motivation Board",
    description: "A little reminder to keep chasing your dreams.",
    href: "/motivation",
    icon: Heart,
  },
  {
    number: "04",
    title: "Study Programs",
    description: "Discover faculties and academic programs.",
    href: "/majors",
    icon: GraduationCap,
  },
  {
    number: "05",
    title: "Student Quotes",
    description: "Stories and perspectives from ITB students.",
    href: "/quotes",
    icon: Sparkles,
  },
  {
    number: "06",
    title: "ITB Videos",
    description: "Watch and experience ITB through videos.",
    href: "/videos",
    icon: Play,
  },
  {
    number: "07",
    title: "Find Your Major",
    description: "Let's see which ITB major matches your curiosity!",
    href: "/find-major",
    icon: Lightbulb,
  },
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.94); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-14px); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.4; }
          50%      { opacity: 0.8; }
        }
        @keyframes lineGrow {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        .anim-fade-up  { animation: fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both; }
        .anim-fade-in  { animation: fadeIn 1.1s ease both; }
        .anim-scale-in { animation: scaleIn 0.8s cubic-bezier(0.22,1,0.36,1) both; }
        .anim-float    { animation: float 7s ease-in-out infinite; }
        .anim-glow     { animation: pulseGlow 5s ease-in-out infinite; }
        .delay-1 { animation-delay: 0.12s; }
        .delay-2 { animation-delay: 0.24s; }
        .delay-3 { animation-delay: 0.36s; }
        .delay-4 { animation-delay: 0.48s; }
        .delay-5 { animation-delay: 0.6s; }
        .delay-6 { animation-delay: 0.72s; }
        .delay-7 { animation-delay: 0.84s; }
        .delay-8 { animation-delay: 0.96s; }
        .text-shimmer {
          background: linear-gradient(90deg, #102D50 0%, #4A90D9 25%, #102D50 50%, #4A90D9 75%, #102D50 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 6s linear infinite;
        }
        .feature-card {
          position: relative;
          overflow: hidden;
          transition: transform 0.45s cubic-bezier(0.22,1,0.36,1),
                      border-color 0.4s ease,
                      box-shadow 0.5s ease;
        }
        .feature-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 0%, rgba(74,144,217,0.09), transparent 65%);
          opacity: 0;
          transition: opacity 0.5s ease;
          pointer-events: none;
        }
        .feature-card:hover::before { opacity: 1; }
        .feature-card:hover {
          transform: translateY(-8px);
          border-color: rgba(74,144,217,0.35);
          box-shadow: 0 24px 60px -18px rgba(16,45,80,0.22);
        }
        .feature-card .card-icon {
          transition: transform 0.5s cubic-bezier(0.22,1,0.36,1),
                      background 0.4s ease,
                      color 0.4s ease;
        }
        .feature-card:hover .card-icon {
          transform: scale(1.08) rotate(-4deg);
          background: #102D50;
          color: #fff;
        }
        .hero-grid {
          background-image:
            linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: radial-gradient(ellipse at 30% 40%, black 20%, transparent 75%);
          -webkit-mask-image: radial-gradient(ellipse at 30% 40%, black 20%, transparent 75%);
        }
        .btn-primary {
          position: relative;
          overflow: hidden;
          transition: background 0.35s ease, transform 0.35s ease;
        }
        .btn-primary::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.5) 50%, transparent 80%);
          transform: translateX(-120%);
          transition: transform 0.7s ease;
        }
        .btn-primary:hover::after { transform: translateX(120%); }
        .btn-primary:hover { transform: translateY(-2px); }
        .btn-ghost {
          transition: background 0.35s ease, border-color 0.35s ease, transform 0.35s ease;
        }
        .btn-ghost:hover { transform: translateY(-2px); border-color: rgba(255,255,255,0.8); }
        .link-arrow .arrow {
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .link-arrow:hover .arrow { transform: translateX(6px); }
        .line-accent {
          transform-origin: left;
          animation: lineGrow 1.2s cubic-bezier(0.22,1,0.36,1) 0.6s both;
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#0B1F38] px-6 text-white">
        {/* layered background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,#1E4A7A_0%,#0B1F38_55%,#071426_100%)]" />
        <div className="absolute inset-0 hero-grid" />

        {/* floating orbs */}
        <div className="anim-float absolute -left-24 top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />
        <div className="anim-float anim-glow absolute -right-16 bottom-10 h-96 w-96 rounded-full bg-sky-400/15 blur-[120px]" style={{ animationDelay: "1.5s" }} />
        <div className="anim-float absolute right-1/4 top-1/3 h-56 w-56 rounded-full bg-indigo-400/10 blur-[90px]" style={{ animationDelay: "3s" }} />

        <div className="relative mx-auto w-full max-w-7xl py-32">
          <div className="anim-fade-up flex items-center gap-4 mb-8">
            <span className="line-accent h-px w-14 bg-gradient-to-r from-blue-300 to-transparent" />
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-200">
              Institut Teknologi Bandung
            </p>
          </div>

          <h1 className="anim-fade-up delay-1 max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl lg:text-[5.2rem]">
            A Place Where
            <br />
            Dreams Become
            <span className="text-shimmer block">
              Possibilities.
            </span>
          </h1>

          <p className="anim-fade-up delay-2 mt-8 max-w-xl text-base leading-8 text-slate-300/90">
            Discover the beauty, knowledge, innovation, and
            inspiration of Institut Teknologi Bandung.
          </p>

          <div className="anim-fade-up delay-3 mt-11 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="btn-primary group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0B1F38] shadow-lg shadow-black/20"
            >
              <span className="relative z-10">Discover ITB</span>
              <ArrowRight size={18} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/gallery"
              className="btn-ghost inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-medium backdrop-blur-sm"
            >
              Explore Gallery
            </Link>
          </div>

          <div className="anim-fade-in delay-5 mt-24 flex items-center gap-4 text-[11px] tracking-[0.35em] text-blue-200/80">
            <span className="h-px w-12 bg-blue-300/60" />
            EXPLORE YOUR FUTURE
          </div>
        </div>

        <div className="anim-fade-up delay-4 absolute bottom-12 right-12 hidden text-right md:block">
          <p className="text-[11px] tracking-[0.3em] text-blue-200/70">MY FUTURE COLLEGE</p>
          <p className="mt-2 bg-gradient-to-br from-white via-blue-100 to-blue-300 bg-clip-text text-5xl font-bold tracking-[0.2em] text-transparent">
            ITB
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div className="anim-fade-up">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-700">
              <span className="h-px w-8 bg-blue-700" />
              Welcome to ITB
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#102D50] md:text-5xl">
              More Than a Campus,
              <br />
              A World of Dreams.
            </h2>
          </div>

          <div className="anim-fade-up delay-2">
            <p className="text-base leading-8 text-slate-600">
              Institut Teknologi Bandung is a place of learning,
              creativity, research, and innovation. Explore its
              academic environment, beautiful campus, and the
              stories that make it special.
            </p>

            <Link
              href="/about"
              className="link-arrow mt-8 inline-flex items-center gap-2 font-semibold text-blue-800"
            >
              Learn More <ArrowRight size={18} className="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative bg-[#F5F8FC] px-6 py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <div className="mx-auto max-w-7xl">
          <div className="anim-fade-up mb-16">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-700">
              <span className="h-px w-8 bg-blue-700" />
              Discover More
            </p>

            <h2 className="text-4xl font-semibold tracking-tight text-[#102D50]">
              Explore the World of ITB
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-slate-500">
              Everything you need to discover, experience,
              and get inspired by ITB.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.number}
                  href={feature.href}
                  className={`feature-card anim-fade-up delay-${(i % 7) + 1} group rounded-2xl border border-slate-200 bg-white p-8`}
                >
                  <div className="relative z-10">
                    <div className="mb-8 flex items-center justify-between">
                      <div className="card-icon rounded-xl bg-blue-50 p-4 text-blue-800">
                        <Icon size={24} strokeWidth={1.8} />
                      </div>
                      <span className="font-mono text-sm text-slate-300 transition-colors duration-300 group-hover:text-blue-400">
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-[#102D50]">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {feature.description}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="text-sm font-semibold text-blue-800">
                        Explore
                      </span>
                      <ArrowUpRight
                        size={19}
                        className="text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-blue-800"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MOTIVATION */}
      <section className="px-6 py-28">
        <div className="anim-scale-in relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#0B1F38] px-8 py-24 text-center text-white md:px-20">
          {/* decorative background */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,#1E4A7A_0%,transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div className="anim-float pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-500/20 blur-[70px]" />
          <div className="anim-float pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-sky-400/10 blur-[80px]" style={{ animationDelay: "2s" }} />

          <div className="relative z-10">
            <div className="anim-fade-up mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <Sparkles className="text-blue-300" size={26} strokeWidth={1.6} />
            </div>

            <p className="anim-fade-up delay-1 text-xs font-semibold uppercase tracking-[0.35em] text-blue-300">
              A Little Motivation
            </p>

            <h2 className="anim-fade-up delay-2 mt-7 text-3xl font-medium leading-relaxed tracking-tight md:text-5xl">
              Big dreams begin with
              <span className="text-shimmer"> small steps.</span>
            </h2>

            <p className="anim-fade-up delay-3 mx-auto mt-7 max-w-xl leading-8 text-slate-300">
              Keep learning, keep growing, and never stop believing
              in the future you want to build.
            </p>

            <Link
              href="/motivation"
              className="btn-primary anim-fade-up delay-4 group mt-11 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0B1F38] shadow-lg shadow-black/20"
            >
              <span className="relative z-10">Visit Motivation Board</span>
              <ArrowRight size={18} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}