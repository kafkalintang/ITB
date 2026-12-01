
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
    <div>
      {/* HERO */}
      <section className="relative flex min-h-[680px] items-center overflow-hidden bg-[#102D50] px-6 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#102D50] via-[#102D50]/90 to-[#102D50]/20" />

        <div className="relative mx-auto w-full max-w-7xl py-32">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-blue-200">
            Institut Teknologi Bandung
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
            A Place Where
            <br />
            Dreams Become
            <span className="block text-blue-300">
              Possibilities.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-slate-200">
            Discover the beauty, knowledge, innovation, and
            inspiration of Institut Teknologi Bandung.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#102D50] transition hover:bg-blue-100"
            >
              Discover ITB <ArrowRight size={18} />
            </Link>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-medium transition hover:bg-white/10"
            >
              Explore Gallery
            </Link>
          </div>

          <div className="mt-24 flex items-center gap-3 text-xs tracking-widest text-blue-200">
            <span className="h-px w-12 bg-blue-300" />
            EXPLORE YOUR FUTURE
          </div>
        </div>

        <div className="absolute bottom-12 right-12 hidden text-right md:block">
          <p className="text-sm text-blue-200">MY FUTURE COLLEGE</p>
          <p className="mt-1 text-5xl font-bold tracking-widest">ITB</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-blue-700">
              Welcome to ITB
            </p>

            <h2 className="text-4xl font-semibold leading-tight text-[#102D50] md:text-5xl">
              More Than a Campus,
              <br />
              A World of Dreams.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-600">
              Institut Teknologi Bandung is a place of learning,
              creativity, research, and innovation. Explore its
              academic environment, beautiful campus, and the
              stories that make it special.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-800 hover:gap-4"
            >
              Learn More <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#F5F8FC] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-blue-700">
              Discover More
            </p>

            <h2 className="text-4xl font-semibold text-[#102D50]">
              Explore the World of ITB
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-slate-500">
              Everything you need to discover, experience,
              and get inspired by ITB.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Link
                  key={feature.number}
                  href={feature.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="rounded-xl bg-blue-50 p-4 text-blue-800">
                      <Icon size={24} />
                    </div>

                    <span className="text-sm text-slate-400">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#102D50]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between">
                    <span className="text-sm font-semibold text-blue-800">
                      Explore
                    </span>
                    <ArrowUpRight
                      size={19}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MOTIVATION */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#102D50] px-8 py-20 text-center text-white md:px-20">
          <Sparkles className="mx-auto mb-8 text-blue-300" size={32} />

          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
            A Little Motivation
          </p>

          <h2 className="mt-7 text-3xl font-medium leading-relaxed md:text-5xl">
            Big dreams begin with
            <span className="text-blue-300"> small steps.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl leading-8 text-slate-300">
            Keep learning, keep growing, and never stop believing
            in the future you want to build.
          </p>

          <Link
            href="/motivation"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#102D50] hover:bg-blue-100"
          >
            Visit Motivation Board <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
