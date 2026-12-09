"use client";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  GraduationCap,
  BookOpen,
  Lightbulb,
  Compass,
  Quote,
  Sparkles,
  Play,
  Heart,
  ChevronRight,
  MapPin,
  Search,
  Shuffle,
  Globe,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const majors = [
    { name: "Teknik Informatika", faculty: "STEI-K", code: "IF", description: "Mempelajari komputasi, algoritma, kecerdasan buatan, dan pengembangan perangkat lunak." },
    { name: "Sistem dan Teknologi Informasi", faculty: "STEI-K", code: "STI", description: "Menggabungkan teknologi informasi, sistem bisnis, dan pengelolaan teknologi." },
    { name: "Teknik Elektro", faculty: "STEI-R", code: "EL", description: "Mempelajari elektronika, sistem tenaga, telekomunikasi, dan teknologi digital." },
    { name: "Teknik Mesin", faculty: "FTMD", code: "MS", description: "Mempelajari desain, mekanika, energi, dan teknologi manufaktur." },
    { name: "Teknik Sipil", faculty: "FTSL", code: "SI", description: "Berfokus pada pembangunan infrastruktur dan rekayasa konstruksi." },
    { name: "Arsitektur", faculty: "SAPPK", code: "AR", description: "Mengembangkan kreativitas dalam merancang ruang dan lingkungan binaan." },
    { name: "Manajemen", faculty: "SBM", code: "MB", description: "Mempelajari bisnis, kepemimpinan, strategi, dan kewirausahaan." },
    { name: "Teknik Industri", faculty: "FTI", code: "TI", description: "Mengoptimalkan sistem yang melibatkan manusia, teknologi, dan proses." },
];

const gallery = [
    {
        title: "Ganesha Campus",
        category: "Kehidupan Kampus",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?w=900",
    },
    {
        title: "A Place to Grow",
        category: "Pendidikan",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900",
    },
    {
        title: "Beyond the Classroom",
        category: "Pengalaman",
        image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=900",
    },
];

const quotes = [
    {
        quote: "Jangan takut untuk bermimpi besar. Setiap perjalanan hebat selalu dimulai dari langkah kecil.",
        author: "A Reminder for Dreamers",
    },
    {
        quote: "Pendidikan bukan hanya tentang apa yang kita pelajari, tetapi juga tentang siapa diri kita setelah menjalaninya.",
        author: "A Note to Future Students",
    },
    {
        quote: "Your dreams are valid. Keep going, even when the journey feels difficult.",
        author: "For the Future You",
    },
];

const videos = [
    {
        title: "Mengenal Kampus ITB",
        description: "Melihat lebih dekat kehidupan dan suasana kampus.",
        url: "https://www.youtube.com/results?search_query=Institut+Teknologi+Bandung+campus",
    },
    {
        title: "Cerita Kehidupan Mahasiswa",
        description: "Mengenal pengalaman belajar dan aktivitas mahasiswa.",
        url: "https://www.youtube.com/results?search_query=kehidupan+mahasiswa+ITB",
    },
];

export default function Home() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedMajor, setSelectedMajor] = useState<(typeof majors)[number] | null>(null);
    const [search, setSearch] = useState("");
    const [randomMajor, setRandomMajor] = useState<(typeof majors)[number] | null>(null);

    const filteredMajors = majors.filter((major) =>
        `${major.name} ${major.faculty}`.toLowerCase().includes(search.toLowerCase())
    );

    const chooseRandomMajor = () => {
        const random = majors[Math.floor(Math.random() * majors.length)];
        setRandomMajor(random);
    };

    const navItems = [
        ["About", "#about"],
        ["Gallery", "#gallery"],
        ["Study Programs", "#majors"],
        ["Inspiration", "#inspiration"],
        ["Videos", "#videos"],
    ];

    return (
        <main className="min-h-screen overflow-hidden bg-white text-slate-900">
            {/* NAVBAR */}
            <header className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-xl">
                <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10">
                    <a href="#" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-white">
                            <GraduationCap size={23} />
                        </div>
                        <div>
                            <p className="text-lg font-extrabold tracking-tight">ITB.</p>
                            <p className="text-[10px] font-medium tracking-[0.2em] text-slate-400">MY FUTURE COLLEGE</p>
                        </div>
                    </a>

                    <nav className="hidden items-center gap-8 md:flex">
                        {navItems.map(([label, href]) => (
                            <a key={label} href={href} className="text-sm font-medium text-slate-600 transition hover:text-blue-700">
                                {label}
                            </a>
                        ))}
                    </nav>

                    <a href="#inspiration" className="hidden items-center gap-2 rounded-full bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 md:flex">
                        Explore ITB <ArrowUpRight size={16} />
                    </a>

                    <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" aria-label="Toggle menu">
                        {menuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {menuOpen && (
                    <nav className="border-t border-slate-100 bg-white px-6 py-5 md:hidden">
                        {navItems.map(([label, href]) => (
                            <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block py-3 text-sm font-medium">
                                {label}
                            </a>
                        ))}
                    </nav>
                )}
            </header>

            {/* HERO */}
            <section className="relative flex min-h-[750px] items-center overflow-hidden bg-[#f2f7ff] pt-24">
                <div className="absolute -right-32 -top-32 h-[550px] w-[550px] rounded-full bg-blue-200/40 blur-3xl" />
                <div className="absolute -bottom-48 left-1/3 h-[450px] w-[450px] rounded-full bg-sky-200/40 blur-3xl" />

                <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
                    <div className="animate-fade-up">
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-semibold text-blue-800">
                            <Sparkles size={14} /> A LITTLE SPACE FOR BIG DREAMS
                        </div>

                        <h1 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight text-blue-950 md:text-7xl">
                            Where Dreams
                            <br />
                            <span className="text-blue-600">Meet the Future.</span>
                        </h1>

                        <p className="mt-7 max-w-lg text-base leading-8 text-slate-600">
                            A little journey to discover Institut Teknologi Bandung.
                            Explore knowledge, find inspiration, and let your dreams
                            take you somewhere extraordinary.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <a href="#about" className="inline-flex items-center gap-3 rounded-full bg-blue-950 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-800">
                                Discover ITB <ArrowRight size={17} />
                            </a>
                            <a href="#majors" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-blue-500">
                                Explore Majors
                            </a>
                        </div>

                        <div className="mt-14 flex items-center gap-4 border-t border-blue-200 pt-7">
                            <div className="flex -space-x-2">
                                <span className="h-9 w-9 rounded-full border-2 border-[#f2f7ff] bg-blue-300" />
                                <span className="h-9 w-9 rounded-full border-2 border-[#f2f7ff] bg-sky-400" />
                                <span className="h-9 w-9 rounded-full border-2 border-[#f2f7ff] bg-indigo-300" />
                            </div>
                            <p className="text-xs leading-5 text-slate-500">
                                For every dreamer who believes
                                <br />in the power of education.
                            </p>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-xl">
                        <div className="absolute -left-5 -top-5 z-10 rounded-2xl bg-white p-4 shadow-xl shadow-blue-950/10">
                            <p className="text-xs font-semibold text-slate-400">YOUR NEXT CHAPTER</p>
                            <p className="mt-1 text-sm font-extrabold text-blue-950">Starts with a dream.</p>
                        </div>
                        <div className="relative h-[420px] overflow-hidden rounded-[35px] shadow-2xl shadow-blue-950/15 md:h-[540px]">
                            <img
                                src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200"
                                alt="University campus architecture"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent" />
                            <div className="absolute bottom-8 left-8 text-white">
                                <p className="text-xs font-semibold tracking-[0.25em] text-blue-100">INSTITUT TEKNOLOGI BANDUNG</p>
                                <h2 className="mt-2 text-3xl font-bold">Dream. Learn. Create.</h2>
                            </div>
                        </div>
                        <div className="absolute -bottom-7 -right-4 rounded-2xl bg-white p-5 shadow-xl">
                            <Lightbulb className="text-blue-600" size={25} />
                            <p className="mt-2 text-sm font-bold text-blue-950">Keep dreaming.</p>
                            <p className="text-xs text-slate-400">Your future is waiting.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section id="about" className="scroll-mt-24 px-6 py-28 lg:px-10">
                <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
                    <div>
                        <p className="section-label">01 — ABOUT ITB</p>
                        <h2 className="section-title mt-5">
                            More than a university.
                            <span className="text-blue-600"> A place to become.</span>
                        </h2>
                        <p className="mt-7 leading-8 text-slate-500">
                            Institut Teknologi Bandung (ITB) merupakan perguruan tinggi
                            negeri yang berlokasi di Bandung, Jawa Barat. ITB dikenal
                            sebagai salah satu institusi pendidikan tinggi yang memiliki
                            fokus kuat pada sains, teknologi, seni, dan bisnis.
                        </p>
                        <p className="mt-4 leading-8 text-slate-500">
                            Bukan hanya tempat untuk menimba ilmu, kampus juga menjadi
                            ruang bagi mahasiswa untuk mengeksplorasi potensi,
                            membangun relasi, dan menciptakan berbagai inovasi.
                        </p>
                        <a href="https://www.itb.ac.id/" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700 hover:gap-4">
                            Visit Official ITB Website <ArrowUpRight size={18} />
                        </a>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="overflow-hidden rounded-3xl">
                            <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700" alt="Students on campus" className="h-64 w-full object-cover" />
                        </div>
                        <div className="mt-12 overflow-hidden rounded-3xl">
                            <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=700" alt="University building" className="h-64 w-full object-cover" />
                        </div>
                        <div className="col-span-2 rounded-3xl bg-blue-950 p-7 text-white">
                            <Quote className="mb-3 text-blue-300" size={27} />
                            <p className="text-xl font-semibold leading-relaxed">
                                “Knowledge is the beginning of every great possibility.”
                            </p>
                            <p className="mt-3 text-xs tracking-widest text-blue-300">A NOTE FOR EVERY DREAMER</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* GALLERY */}
            <section id="gallery" className="scroll-mt-24 bg-[#f7faff] px-6 py-28 lg:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="section-label">02 — CAMPUS GALLERY</p>
                            <h2 className="section-title mt-5">A glimpse of <span className="text-blue-600">campus life.</span></h2>
                        </div>
                        <p className="max-w-sm text-sm leading-7 text-slate-500">
                            Every corner has a story. Explore the beauty of learning,
                            growing, and creating together.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {gallery.map((item, index) => (
                            <div key={item.title} className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                                <div className="h-72 overflow-hidden">
                                    <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                                </div>
                                <div className="flex items-center justify-between p-6">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">{item.category}</p>
                                        <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                                    </div>
                                    <span className="text-sm text-slate-300">0{index + 1}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* MAJORS */}
            <section id="majors" className="scroll-mt-24 px-6 py-28 lg:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center">
                        <p className="section-label">03 — STUDY PROGRAMS</p>
                        <h2 className="section-title mt-5">Find your <span className="text-blue-600">passion.</span></h2>
                        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
                            Discover different fields of knowledge and explore the
                            possibilities waiting for you.
                        </p>
                    </div>

                    <div className="mx-auto mt-10 flex max-w-md items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4">
                        <Search size={19} className="text-slate-400" />
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search study programs..." className="w-full bg-transparent text-sm outline-none" />
                    </div>

                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {filteredMajors.map((major) => (
                            <button key={major.code} onClick={() => setSelectedMajor(major)} className="rounded-3xl border border-slate-100 bg-white p-6 text-left transition hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 font-black text-blue-700">
                                    {major.code}
                                </div>
                                <p className="mt-7 text-xs font-semibold tracking-wider text-blue-600">{major.faculty}</p>
                                <h3 className="mt-2 min-h-14 font-bold leading-6">{major.name}</h3>
                                <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
                                    Learn more <ChevronRight size={17} />
                                </div>
                            </button>
                        ))}
                    </div>

                    {filteredMajors.length === 0 && (
                        <p className="mt-8 text-center text-slate-500">Program studi tidak ditemukan.</p>
                    )}
                </div>
            </section>

            {/* MAJOR DETAIL MODAL */}
            {selectedMajor && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-blue-950/60 p-5" onClick={() => setSelectedMajor(null)}>
                    <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-start justify-between">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 font-black text-blue-700">{selectedMajor.code}</div>
                            <button onClick={() => setSelectedMajor(null)} aria-label="Close"><X /></button>
                        </div>
                        <p className="mt-7 text-xs font-bold tracking-widest text-blue-600">{selectedMajor.faculty}</p>
                        <h3 className="mt-2 text-2xl font-black">{selectedMajor.name}</h3>
                        <p className="mt-4 leading-7 text-slate-500">{selectedMajor.description}</p>
                        <a href="https://admission.itb.ac.id/" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 font-bold text-blue-700">
                            Admission information <ArrowUpRight size={17} />
                        </a>
                    </div>
                </div>
            )}

            {/* FIND YOUR MAJOR */}
            <section className="bg-blue-950 px-6 py-24 text-white lg:px-10">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                    <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-blue-300">
                            <Compass size={18} /> A LITTLE FUN SECTION
                        </div>
                        <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
                            What if your future major is just one click away?
                        </h2>
                        <p className="mt-6 max-w-lg leading-8 text-blue-100/70">
                            Still exploring your interests? Let us surprise you with
                            a random study program. Maybe you will discover something new!
                        </p>
                    </div>

                    <div className="rounded-[32px] bg-white p-8 text-slate-900 md:p-10">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                            <Shuffle size={26} />
                        </div>
                        <h3 className="mt-6 text-2xl font-black">Find Your Major</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">Let curiosity guide your next discovery.</p>
                        <button onClick={chooseRandomMajor} className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700">
                            Surprise Me <Shuffle size={18} />
                        </button>
                        {randomMajor && (
                            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                                <p className="text-xs font-bold tracking-widest text-blue-600">YOUR RANDOM DISCOVERY</p>
                                <h4 className="mt-2 text-xl font-black text-blue-950">{randomMajor.name}</h4>
                                <p className="mt-1 text-xs font-semibold text-blue-600">{randomMajor.faculty}</p>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{randomMajor.description}</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* INSPIRATION */}
            <section id="inspiration" className="scroll-mt-24 px-6 py-28 lg:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center">
                        <p className="section-label">04 — MOTIVATION BOARD</p>
                        <h2 className="section-title mt-5">A reminder to <span className="text-blue-600">keep going.</span></h2>
                        <p className="mt-5 text-slate-500">For the dreams that deserve to be chased.</p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {quotes.map((item, index) => (
                            <div key={item.author} className="rounded-3xl border border-slate-100 p-8 transition hover:-translate-y-2 hover:shadow-xl">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                    <Quote size={23} />
                                </div>
                                <p className="mt-7 text-lg font-semibold leading-8 text-slate-800">“{item.quote}”</p>
                                <div className="mt-8 border-t border-slate-100 pt-5">
                                    <p className="text-xs font-bold tracking-wider text-blue-600">NOTE 0{index + 1}</p>
                                    <p className="mt-1 text-sm text-slate-400">{item.author}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* VIDEOS */}
            <section id="videos" className="scroll-mt-24 bg-[#f7faff] px-6 py-28 lg:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="section-label">05 — ITB VIDEOS</p>
                            <h2 className="section-title mt-5">See. Explore. <span className="text-blue-600">Get inspired.</span></h2>
                        </div>
                        <a href="https://www.youtube.com/results?search_query=Institut+Teknologi+Bandung" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-blue-700">
                            Explore on YouTube <ArrowUpRight size={17} />
                        </a>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2">
                        {videos.map((video, index) => (
                            <a key={video.title} href={video.url} target="_blank" rel="noreferrer" className="group flex flex-col justify-between rounded-3xl bg-blue-950 p-8 text-white transition hover:-translate-y-2 md:min-h-64">
                                <div className="flex items-start justify-between">
                                    <span className="text-xs font-bold tracking-widest text-blue-300">VIDEO 0{index + 1}</span>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue-950 transition group-hover:scale-110">
                                        <Play size={19} fill="currentColor" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">{video.title}</h3>
                                    <p className="mt-3 text-sm leading-6 text-blue-100/70">{video.description}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* CLOSING */}
            <section className="px-6 py-28 text-center lg:px-10">
                <div className="mx-auto max-w-3xl">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                        <Heart size={25} />
                    </div>
                    <p className="section-label mt-7">TO EVERY DREAMER</p>
                    <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight text-blue-950 md:text-6xl">
                        One day, this dream
                        <span className="text-blue-600"> will be a memory.</span>
                    </h2>
                    <p className="mx-auto mt-7 max-w-xl leading-8 text-slate-500">
                        Until that day comes, keep learning, keep growing, and keep
                        believing. Your journey is just as meaningful as your destination.
                    </p>
                    <a href="#top" className="mt-9 inline-flex items-center gap-2 rounded-full bg-blue-950 px-8 py-4 font-bold text-white hover:bg-blue-800">
                        Back to top <ArrowRight size={17} />
                    </a>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-blue-950 px-6 py-12 text-white lg:px-10">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
                    <div>
                        <p className="text-2xl font-black">ITB.</p>
                        <p className="mt-2 text-xs tracking-widest text-blue-300">MY FUTURE COLLEGE</p>
                        <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100/60">
                            A little digital space built for curiosity, inspiration, and big dreams.
                        </p>
                    </div>
                    <div className="flex gap-5 text-blue-200">
                        <a href="https://www.itb.ac.id/" aria-label="Website ITB" target="_blank" rel="noreferrer"><Globe /></a>

                        <div className="flex gap-5 text-blue-200">
                            <a
                                href="https://www.itb.ac.id/"
                                aria-label="Website ITB"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Globe />
                            </a>

                            <a
                                href="https://www.instagram.com/itb1920/"
                                aria-label="Instagram ITB"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Heart />
                            </a>

                            <a
                                href="https://www.youtube.com/results?search_query=ITB"
                                aria-label="YouTube ITB"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Play />
                            </a>
                        </div>

                    </div>
                </div>
                <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-blue-200/50 md:text-left">
                    © 2026 ITB — My Future College. An independent fan-made website, not an official ITB website.
                </div>
            </footer>
        </main>
    );
}
