"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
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
  FlaskConical,
  Rocket,
  Users,
} from "lucide-react";

/* Ganti ekstensi jika file di /public bukan .jpg (misal /ITB.png atau /ITB.jpeg) */
const ITB_IMAGE = "/ITB.jpg";

const features = [
  { number: "01", title: "About ITB", description: "Discover the story, history, and identity of ITB.", href: "/about", icon: BookOpen },
  { number: "02", title: "Campus Gallery", description: "Explore beautiful buildings and campus scenery.", href: "/gallery", icon: Camera },
  { number: "03", title: "Motivation Board", description: "A little reminder to keep chasing your dreams.", href: "/motivation", icon: Heart },
  { number: "04", title: "Study Programs", description: "Discover faculties and academic programs.", href: "/majors", icon: GraduationCap },
  { number: "05", title: "Student Quotes", description: "Stories and perspectives from ITB students.", href: "/quotes", icon: Sparkles },
  { number: "06", title: "ITB Videos", description: "Watch and experience ITB through videos.", href: "/videos", icon: Play },
  { number: "07", title: "Find Your Major", description: "Let's see which ITB major matches your curiosity!", href: "/find-major", icon: Lightbulb },
];

const cubeFaces = [
  { label: "Learn", icon: BookOpen },
  { label: "Research", icon: FlaskConical },
  { label: "Create", icon: Lightbulb },
  { label: "Innovate", icon: Rocket },
];

const marquee = [
  "Knowledge", "Innovation", "Creativity", "Research", "Community",
  "Curiosity", "Future", "Bandung", "Dreams", "Excellence",
];

/* ---------- Reveal saat scroll ---------- */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} ${show ? "reveal-in" : "reveal-out"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Kartu 3D dengan tilt + glare mengikuti mouse ---------- */
function TiltCard({ children, className = "", max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="tilt-wrap">
      <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`tilt ${className}`}>
        {children}
        <span className="tilt-glare" />
      </div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);

  /* Parallax 3D hero mengikuti mouse */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      hero.style.setProperty("--mx", x.toFixed(3));
      hero.style.setProperty("--my", y.toFixed(3));
    };
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="overflow-x-hidden bg-white">
      <style>{`
        :root { --navy:#0B1F38; --navy2:#102D50; --sky:#4A90D9; }

        @keyframes kenburns { from { transform: scale(1.05) translate(0,0);} to { transform: scale(1.18) translate(-1.5%, -1%);} }
        @keyframes heroIn { from { opacity:0; transform: translateY(40px) rotateX(18deg);} to { opacity:1; transform: translateY(0) rotateX(0);} }
        @keyframes shimmer { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
        @keyframes floaty { 0%,100%{ transform: translateY(0);} 50%{ transform: translateY(-16px);} }
        @keyframes spinCube { from { transform: rotateX(-18deg) rotateY(0deg);} to { transform: rotateX(-18deg) rotateY(360deg);} }
        @keyframes spinRing { from { transform: rotateX(72deg) rotateZ(0deg);} to { transform: rotateX(72deg) rotateZ(360deg);} }
        @keyframes marqueeMove { from { transform: translateX(0);} to { transform: translateX(-50%);} }
        @keyframes scrollHint { 0%{ transform: translateY(0); opacity:1;} 100%{ transform: translateY(14px); opacity:0;} }
        @keyframes lineGrow { from { transform: scaleX(0);} to { transform: scaleX(1);} }

        .reveal-out { opacity:0; transform: translateY(36px) perspective(900px) rotateX(10deg); }
        .reveal-in  { opacity:1; transform: none; transition: opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1); }

        .text-shimmer {
          background: linear-gradient(90deg,#fff 0%,#8CC4FF 25%,#fff 50%,#8CC4FF 75%,#fff 100%);
          background-size:200% auto; -webkit-background-clip:text; background-clip:text;
          -webkit-text-fill-color:transparent; animation: shimmer 6s linear infinite;
        }
        .text-shimmer-dark {
          background: linear-gradient(90deg,#102D50 0%,#4A90D9 25%,#102D50 50%,#4A90D9 75%,#102D50 100%);
          background-size:200% auto; -webkit-background-clip:text; background-clip:text;
          -webkit-text-fill-color:transparent; animation: shimmer 6s linear infinite;
        }

        /* HERO */
        .hero { --mx:0; --my:0; perspective: 1200px; }
        .hero-bg {
          position:absolute; inset:-4%;
          background-image: url('${ITB_IMAGE}');
          background-size: cover; background-position: center;
          animation: kenburns 24s ease-in-out infinite alternate;
          transform: translate3d(calc(var(--mx) * -24px), calc(var(--my) * -16px), 0);
        }
        .hero-bg-wrap { position:absolute; inset:0; overflow:hidden; background:#0B1F38; }
        .hero-overlay {
          position:absolute; inset:0;
          background:
            linear-gradient(100deg, rgba(7,20,38,.94) 0%, rgba(11,31,56,.78) 42%, rgba(11,31,56,.25) 100%),
            linear-gradient(0deg, rgba(7,20,38,.9) 0%, transparent 35%);
        }
        .hero-grid {
          position:absolute; inset:0;
          background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
          background-size: 64px 64px;
          -webkit-mask-image: radial-gradient(ellipse at 30% 45%, black 15%, transparent 72%);
          mask-image: radial-gradient(ellipse at 30% 45%, black 15%, transparent 72%);
        }
        .hero-text { transform-style: preserve-3d; transform: rotateY(calc(var(--mx) * 5deg)) rotateX(calc(var(--my) * -4deg)); transition: transform .25s ease-out; }
        .hero-title-line { display:block; animation: heroIn 1s cubic-bezier(.22,1,.36,1) both; transform-origin: bottom; }
        .hero-title-line:nth-child(2){ animation-delay:.12s; }
        .hero-title-line:nth-child(3){ animation-delay:.24s; }
        .hero-fade { animation: heroIn 1s cubic-bezier(.22,1,.36,1) .45s both; }
        .hero-fade-2 { animation: heroIn 1s cubic-bezier(.22,1,.36,1) .6s both; }
        .line-accent { transform-origin:left; animation: lineGrow 1.2s cubic-bezier(.22,1,.36,1) .5s both; }

        /* panel kaca 3D di hero */
        .glass-stack { transform-style: preserve-3d; transform: rotateY(calc(-18deg + var(--mx) * 12deg)) rotateX(calc(8deg + var(--my) * -10deg)); transition: transform .25s ease-out; }
        .glass {
          background: linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.04));
          border:1px solid rgba(255,255,255,.22); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 30px 70px -20px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.25);
        }
        .glass-a { transform: translateZ(70px); animation: floaty 7s ease-in-out infinite; }
        .glass-b { transform: translateZ(20px); animation: floaty 8s ease-in-out 1.2s infinite; }
        .glass-c { transform: translateZ(110px); animation: floaty 6s ease-in-out .6s infinite; }

        .scroll-dot { animation: scrollHint 1.6s ease-in-out infinite; }

        /* MARQUEE */
        .marquee-track { display:flex; width:max-content; animation: marqueeMove 38s linear infinite; }
        .marquee:hover .marquee-track { animation-play-state: paused; }

        /* TILT CARD */
        .tilt-wrap { perspective: 1000px; height:100%; }
        .tilt {
          --rx:0deg; --ry:0deg; --gx:50%; --gy:0%;
          position:relative; height:100%; transform-style: preserve-3d;
          transform: rotateX(var(--rx)) rotateY(var(--ry));
          transition: transform .18s ease-out, box-shadow .4s ease, border-color .4s ease;
          will-change: transform;
        }
        .tilt:hover { box-shadow: 0 40px 80px -24px rgba(16,45,80,.35); border-color: rgba(74,144,217,.45); }
        .tilt-glare {
          position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0; transition: opacity .3s;
          background: radial-gradient(circle at var(--gx) var(--gy), rgba(255,255,255,.55), transparent 55%);
          mix-blend-mode: soft-light;
        }
        .tilt:hover .tilt-glare { opacity:1; }
        .tilt .pop { transform: translateZ(34px); }
        .tilt .pop-sm { transform: translateZ(18px); }
        .card-icon { transition: background .4s ease, color .4s ease; }
        .tilt:hover .card-icon { background: var(--navy2); color:#fff; }

        /* FOTO 3D di Intro */
        .photo-3d { perspective: 1400px; }
        .photo-layer { transform-style: preserve-3d; transform: rotateY(-14deg) rotateX(6deg); transition: transform .6s cubic-bezier(.22,1,.36,1); }
        .photo-3d:hover .photo-layer { transform: rotateY(-4deg) rotateX(2deg); }

        /* KUBUS 3D */
        .scene { perspective: 1100px; width:240px; height:240px; margin:auto; }
        .cube { position:relative; width:100%; height:100%; transform-style: preserve-3d; animation: spinCube 20s linear infinite; }
        .scene:hover .cube { animation-play-state: paused; }
        .face {
          position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;
          border:1px solid rgba(255,255,255,.25); border-radius:20px; color:#fff; backface-visibility: visible;
          background: linear-gradient(145deg, rgba(74,144,217,.42), rgba(16,45,80,.72));
          backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
          box-shadow: inset 0 0 40px rgba(140,196,255,.25);
        }
        .face:nth-child(1){ transform: rotateY(0deg)   translateZ(120px); }
        .face:nth-child(2){ transform: rotateY(90deg)  translateZ(120px); }
        .face:nth-child(3){ transform: rotateY(180deg) translateZ(120px); }
        .face:nth-child(4){ transform: rotateY(270deg) translateZ(120px); }
        .ring {
          position:absolute; left:50%; top:50%; width:380px; height:380px; margin:-190px 0 0 -190px;
          border-radius:9999px; border:1px dashed rgba(140,196,255,.45);
          animation: spinRing 18s linear infinite; transform-style: preserve-3d;
        }
        .ring::after { content:""; position:absolute; top:-7px; left:50%; width:14px; height:14px; margin-left:-7px; border-radius:9999px; background:#8CC4FF; box-shadow:0 0 24px 6px rgba(140,196,255,.8); }

        /* tombol */
        .btn-primary { position:relative; overflow:hidden; transition: transform .35s ease, box-shadow .35s ease; }
        .btn-primary::after { content:""; position:absolute; inset:0; background: linear-gradient(120deg, transparent 20%, rgba(74,144,217,.45) 50%, transparent 80%); transform: translateX(-120%); transition: transform .7s ease; }
        .btn-primary:hover::after { transform: translateX(120%); }
        .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 18px 40px -12px rgba(0,0,0,.5); }
        .btn-ghost { transition: background .35s ease, border-color .35s ease, transform .35s ease; }
        .btn-ghost:hover { transform: translateY(-3px); border-color: rgba(255,255,255,.85); background: rgba(255,255,255,.12); }
        .link-arrow .arrow { transition: transform .35s cubic-bezier(.22,1,.36,1); }
        .link-arrow:hover .arrow { transform: translateX(6px); }

        @media (max-width: 768px) {
          .glass-stack, .hero-text { transform:none; }
          .scene { width:190px; height:190px; }
          .face:nth-child(1){ transform: rotateY(0deg)   translateZ(95px); }
          .face:nth-child(2){ transform: rotateY(90deg)  translateZ(95px); }
          .face:nth-child(3){ transform: rotateY(180deg) translateZ(95px); }
          .face:nth-child(4){ transform: rotateY(270deg) translateZ(95px); }
          .ring { width:300px; height:300px; margin:-150px 0 0 -150px; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; }
          .reveal-out { opacity:1; transform:none; }
        }
      `}</style>

      {/* ================= HERO ================= */}
      <section
        ref={heroRef}
        className="hero relative flex min-h-[100svh] items-center overflow-hidden px-6 text-white"
      >
        <div className="hero-bg-wrap">
          <div className="hero-bg" />
          <div className="hero-overlay" />
          <div className="hero-grid" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 py-32 lg:grid-cols-[1.3fr_1fr]">
          <div className="hero-text">
            <div className="hero-fade mb-8 flex items-center gap-4">
              <span className="line-accent h-px w-14 bg-gradient-to-r from-blue-300 to-transparent" />
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-200">
                Institut Teknologi Bandung
              </p>
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.06] tracking-tight md:text-7xl lg:text-[5.2rem]">
              <span className="hero-title-line">A Place Where</span>
              <span className="hero-title-line">Dreams Become</span>
              <span className="hero-title-line text-shimmer">Possibilities.</span>
            </h1>

            <p className="hero-fade mt-8 max-w-xl text-base leading-8 text-slate-200/90">
              Discover the beauty, knowledge, innovation, and inspiration of
              Institut Teknologi Bandung.
            </p>

            <div className="hero-fade-2 mt-11 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="btn-primary group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0B1F38] shadow-lg shadow-black/20"
              >
                <span className="relative z-10">Discover ITB</span>
                <ArrowRight size={18} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/gallery"
                className="btn-ghost inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-sm font-medium backdrop-blur-sm"
              >
                Explore Gallery
              </Link>
            </div>
          </div>

          {/* panel kaca 3D */}
          <div className="hero-fade-2 hidden lg:block" style={{ perspective: "1200px" }}>
            <div className="glass-stack relative mx-auto h-[420px] w-[360px]">
              <div className="glass glass-b absolute left-0 top-10 w-72 rounded-3xl p-6">
                <p className="text-xs tracking-[0.25em] text-blue-200">MY FUTURE COLLEGE</p>
                <p className="mt-3 text-6xl font-bold tracking-[0.18em]">ITB</p>
                <p className="mt-2 text-sm text-slate-200">Bandung, Indonesia</p>
              </div>
              <div className="glass glass-a absolute right-0 top-48 flex w-60 items-center gap-4 rounded-2xl p-5">
                <div className="rounded-xl bg-white/15 p-3"><GraduationCap size={26} /></div>
                <div>
                  <p className="text-sm font-semibold">Faculties &amp; Programs</p>
                  <p className="text-xs text-slate-200">Find your path</p>
                </div>
              </div>
              <div className="glass glass-c absolute bottom-0 left-8 flex w-56 items-center gap-4 rounded-2xl p-5">
                <div className="rounded-xl bg-white/15 p-3"><Users size={26} /></div>
                <div>
                  <p className="text-sm font-semibold">Student Stories</p>
                  <p className="text-xs text-slate-200">Real voices</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* indikator scroll */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="text-[10px] tracking-[0.35em] text-blue-200/80">SCROLL</span>
          <span className="flex h-9 w-5 justify-center rounded-full border border-white/40 pt-2">
            <span className="scroll-dot h-1.5 w-1 rounded-full bg-white" />
          </span>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <section className="marquee overflow-hidden border-y border-slate-200 bg-[#0B1F38] py-5">
        <div className="marquee-track">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((w, i) => (
            <span key={i} className="mx-8 flex items-center gap-8 text-lg font-medium tracking-wide text-blue-100/90">
              {w}
              <Sparkles size={14} className="text-blue-400" />
            </span>
          ))}
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-16 md:grid-cols-2 md:items-center">
          <Reveal>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-700">
              <span className="h-px w-8 bg-blue-700" />
              Welcome to ITB
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#102D50] md:text-5xl">
              More Than a Campus,
              <br />
              <span className="text-shimmer-dark">A World of Dreams.</span>
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-slate-600">
              Institut Teknologi Bandung is a place of learning, creativity,
              research, and innovation. Explore its academic environment,
              beautiful campus, and the stories that make it special.
            </p>
            <Link href="/about" className="link-arrow mt-8 inline-flex items-center gap-2 font-semibold text-blue-800">
              Learn More <ArrowRight size={18} className="arrow" />
            </Link>
          </Reveal>

          <Reveal delay={150}>
            <div className="photo-3d">
              <div className="photo-layer relative mx-auto max-w-lg">
                <div className="absolute -bottom-6 -right-6 h-full w-full rounded-3xl bg-[#102D50]/10" style={{ transform: "translateZ(-60px)" }} />
                <div className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border border-blue-300/60" style={{ transform: "translateZ(-30px)" }} />
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-[#0B1F38]/40"
                  style={{ backgroundImage: `url('${ITB_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F38]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-xs tracking-[0.3em] text-blue-200">CAMPUS</p>
                    <p className="mt-1 text-2xl font-semibold">Ganesha, Bandung</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="relative bg-[#F5F8FC] px-6 py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-700">
              <span className="h-px w-8 bg-blue-700" />
              Discover More
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-[#102D50] md:text-5xl">
              Explore the World of ITB
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-500">
              Everything you need to discover, experience, and get inspired by ITB.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.number} delay={(i % 3) * 110}>
                  <Link href={feature.href} className="block h-full">
                    <TiltCard className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-8">
                      <div className="mb-8 flex items-center justify-between">
                        <div className="card-icon pop rounded-xl bg-blue-50 p-4 text-blue-800">
                          <Icon size={24} strokeWidth={1.8} />
                        </div>
                        <span className="font-mono text-sm text-slate-300 transition-colors duration-300 group-hover:text-blue-400">
                          {feature.number}
                        </span>
                      </div>
                      <h3 className="pop-sm text-xl font-semibold text-[#102D50]">{feature.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
                      <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                        <span className="text-sm font-semibold text-blue-800">Explore</span>
                        <ArrowUpRight
                          size={19}
                          className="text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-800"
                        />
                      </div>
                    </TiltCard>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= KUBUS 3D ================= */}
      <section className="relative overflow-hidden bg-[#071426] px-6 py-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,#1E4A7A_0%,transparent_60%)] opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <Reveal>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blue-300">
              <span className="h-px w-8 bg-blue-300" />
              The ITB Spirit
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Four ways to
              <br />
              shape the future.
            </h2>
            <p className="mt-6 max-w-md leading-8 text-slate-300">
              Learn deeply, research boldly, create freely, and innovate for
              the world. Hover the cube to pause it and take a closer look.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative flex h-[420px] items-center justify-center" style={{ perspective: "1100px" }}>
              <div className="ring" />
              <div className="scene">
                <div className="cube">
                  {cubeFaces.map(({ label, icon: Icon }) => (
                    <div key={label} className="face">
                      <Icon size={44} strokeWidth={1.5} />
                      <span className="text-2xl font-semibold tracking-wide">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= MOTIVATION ================= */}
      <section className="px-6 py-28">
        <Reveal>
          <TiltCard max={3} className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#0B1F38] text-center text-white">
            <div className="relative px-8 py-24 md:px-20">
              <div
                className="absolute inset-0 opacity-35"
                style={{ backgroundImage: `url('${ITB_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,rgba(30,74,122,.9)_0%,rgba(11,31,56,.92)_65%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />

              <div className="relative z-10">
                <div className="pop mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm">
                  <Sparkles className="text-blue-300" size={26} strokeWidth={1.6} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-300">A Little Motivation</p>
                <h2 className="pop-sm mt-7 text-3xl font-medium leading-relaxed tracking-tight md:text-5xl">
                  Big dreams begin with <span className="text-shimmer">small steps.</span>
                </h2>
                <p className="mx-auto mt-7 max-w-xl leading-8 text-slate-300">
                  Keep learning, keep growing, and never stop believing in the future you want to build.
                </p>
                <Link
                  href="/motivation"
                  className="btn-primary pop group mt-11 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0B1F38] shadow-lg shadow-black/20"
                >
                  <span className="relative z-10">Visit Motivation Board</span>
                  <ArrowRight size={18} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </section>
    </div>
  );
}