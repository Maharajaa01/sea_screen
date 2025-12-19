"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Play, Star, Calendar, ArrowRight, Instagram, Linkedin, Twitter, Film, Award, MapPin } from "lucide-react"
import { useRef } from "react"

export default function FounderPage() {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

    const credits = [
        { year: "2024", title: "The Last Tiger", role: "Lead / Detective Malik", type: "Feature Film", director: "James Wan" },
        { year: "2023", title: "Shadows of KL", role: "Supporting / Gangster Boss", type: "TV Series", director: "Syamsul Yusof" },
        { year: "2023", title: "Mumbai Connection", role: "Antagonist / Vikram", type: "Indian Feature Film", director: "Kabir Khan" },
        { year: "2022", title: "Rainforest Echoes", role: "Lead / Ranger", type: "Short Film", director: "Tan Chui Mui" },
        { year: "2021", title: "Corporate Deception", role: "Supporting / CEO", type: "Feature Film", director: "Adrian Teh" },
    ]

    return (
        <main ref={containerRef} className="bg-zinc-950 text-zinc-100 min-h-screen font-sans selection:bg-yellow-600/30 overflow-x-hidden">
            <Navigation />

            {/* --- HERO SECTION --- */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Parallax Background */}
                <motion.div style={{ y }} className="absolute inset-0 z-0">
                    <Image
                        src="/founder-portrait-dramatic.jpg"
                        alt="Karranan Ramachandram - Visionary"
                        fill
                        className="object-cover object-center opacity-80"
                        priority
                        quality={100}
                    />
                    {/* Noise Overlay */}
                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
                    {/* Cinematic Gradients - Adjusted for clearer face visibility while keeping text readable */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/80" />
                </motion.div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                    >
                        <h2 className="text-yellow-500 font-bold tracking-[0.5em] text-sm md:text-base uppercase mb-8">
                            Actor &bull; Producer &bull; Visionary
                        </h2>
                        <h1 className="text-[10vw] md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] mb-8 mix-blend-overlay text-white opacity-90">
                            Karranan <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400">Ramachandram</span>
                        </h1>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                    className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500">Scroll</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-yellow-500 to-transparent"></div>
                </motion.div>
            </section>


            {/* --- PREMIERE/REEL SECTION (Designed for Low Res) --- */}
            <section className="py-32 bg-zinc-950 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-zinc-950 to-transparent z-10"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-20">
                    <div className="flex flex-col items-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-4">
                            The <span className="text-yellow-600">Showreel</span>
                        </h2>
                        <div className="h-1 w-24 bg-yellow-600 rounded-full"></div>
                    </div>

                    {/* "Floating Glass" Container for Low Res Video */}
                    <div className="relative isolate group">
                        {/* Glow Effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 to-amber-900 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

                        <div className="relative max-w-3xl mx-auto bg-black p-2 rounded-2xl border border-zinc-800 shadow-2xl">
                            {/* Vintage Screen Overlay (Scanlines) */}
                            <div className="absolute inset-0 z-30 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/3/3a/Scan_lines_continuous.gif')] opacity-[0.03] rounded-xl mix-blend-overlay"></div>

                            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-zinc-900">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src="https://www.youtube.com/embed/ixazWK-7jbM?si=hw2njeCr9V6gItPI"
                                    title="Karranan Ramachandram Showreel"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                    className="absolute inset-0 w-full h-full object-cover filter contrast-[1.1] grayscale-[0.2]"
                                ></iframe>
                            </div>
                        </div>

                        {/* Decoration */}
                        <div className="absolute -bottom-12 -right-12 text-[10rem] font-black text-zinc-900 -z-10 leading-none select-none">REEL</div>
                    </div>
                </div>
            </section>


            {/* --- DUALITY (BIO) --- */}
            <section className="py-32 bg-zinc-900/30 border-y border-zinc-900 relative">
                {/* Background for Bio Section using the 'Main' intense portrait */}
                <div className="absolute inset-0 z-0 opacity-10">
                    <Image
                        src="/founder-portrait-main.jpg"
                        alt="Background Texture"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-zinc-950/90"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">

                    {/* Left: Statement */}
                    <div>
                        <h3 className="text-yellow-600 font-mono text-sm uppercase tracking-widest mb-6 flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-yellow-600"></span> Biography
                        </h3>
                        <h2 className="text-3xl md:text-5xl font-bold leading-tight text-white mb-8">
                            <span className="text-zinc-500">"</span>I don't just play the role. <br />
                            I build the world it lives in.<span className="text-zinc-500">"</span>
                        </h2>
                        <p className="text-lg text-zinc-400 font-light leading-relaxed mb-8">
                            Karranan represents a new breed of industry talent—one that bridges the gap between the visceral emotion of performance and the strategic precision of production. <br /><br />
                            Standing at 5'11", his physical presence has dominated screens across Malaysia and India, bringing life to characters ranging from hardened detectives to complex antagonists.
                        </p>

                        <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-white">
                            {/* If signature image doesn't exist, this alt text handles it gracefully or we can use text */}
                            <span className="opacity-50 ml-4 font-serif italic text-lg lowercase">karranan.r</span>
                        </div>
                    </div>

                    {/* Right: Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            { icon: Star, label: "Height", value: "5' 11\" / 180cm" },
                            { icon: Calendar, label: "Playing Age", value: "35 - 45 Years" },
                            { icon: MapPin, label: "Base", value: "Kuala Lumpur, MY" },
                            { icon: Award, label: "Specialty", value: "Action / Drama" },
                        ].map((stat, i) => (
                            <div key={i} className="bg-zinc-950 p-6 border border-zinc-800 hover:border-yellow-600/50 transition-colors group">
                                <stat.icon className="w-5 h-5 text-zinc-600 group-hover:text-yellow-500 mb-4 transition-colors" />
                                <h4 className="text-xs uppercase tracking-widest text-zinc-500 mb-1">{stat.label}</h4>
                                <p className="text-white font-bold text-lg">{stat.value}</p>
                            </div>
                        ))}

                        <div className="col-span-1 sm:col-span-2 bg-zinc-950 p-6 border border-zinc-800">
                            <h4 className="text-xs uppercase tracking-widest text-zinc-500 mb-4">Key Skills</h4>
                            <div className="flex flex-wrap gap-2">
                                {['Stunt Fighting', 'Firearms', 'Horse Riding', 'Fluent Tamil', 'Fluent English', 'Fluent Malay'].map((skill) => (
                                    <span key={skill} className="px-2 py-1 bg-zinc-900 text-zinc-300 text-xs uppercase tracking-wider border border-zinc-800">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </section>


            {/* --- INTERACTIVE FILMOGRAPHY --- */}
            <section className="py-32 bg-zinc-950">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-end justify-between mb-20">
                        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white">
                            Selected <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-700">Works</span>
                        </h2>
                        <div className="hidden md:block text-right">
                            <p className="text-zinc-500 text-sm uppercase tracking-widest">Full Filmography Available</p>
                            <p className="text-zinc-500 text-sm uppercase tracking-widest">Upon Request</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        {credits.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative flex flex-col md:flex-row md:items-center justify-between p-8 bg-zinc-900/20 border-b border-zinc-800 hover:bg-zinc-900 hover:pl-12 transition-all duration-300 cursor-pointer"
                            >
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-600 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>

                                <div className="flex items-baseline gap-8 mb-4 md:mb-0">
                                    <span className="font-mono text-zinc-600 text-sm group-hover:text-yellow-500 transition-colors">0{i + 1}</span>
                                    <div>
                                        <h3 className="text-3xl font-bold text-zinc-300 group-hover:text-white transition-colors">{item.title}</h3>
                                        <p className="md:hidden text-zinc-500 text-sm uppercase tracking-widest mt-1">{item.role}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-12 text-right">
                                    <div className="hidden md:block">
                                        <p className="text-white font-medium">{item.role}</p>
                                        <p className="text-zinc-600 text-xs uppercase tracking-wider">{item.director}</p>
                                    </div>
                                    <div className="text-zinc-500 font-mono text-sm group-hover:text-yellow-500 transition-colors">
                                        {item.year}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* --- CINEMATIC BENTO GALLERY --- */}
            <section className="py-24 bg-zinc-950 border-t border-zinc-900">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="md:flex items-end justify-between mb-12">
                        <div>
                            <h2 className="text-3xl font-black uppercase tracking-tighter text-white mb-2">
                                Life on <span className="text-yellow-600">Set</span>
                            </h2>
                            <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
                                Behind the scenes &bull; In Character &bull; Raw Moments
                            </p>
                        </div>
                        <div className="hidden md:block">
                            <div className="flex items-center gap-2 text-zinc-600 text-xs uppercase tracking-widest border border-zinc-800 px-3 py-1 rounded-full">
                                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                                Live Production Stills
                            </div>
                        </div>
                    </div>

                    {/* The Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-4 h-[900px] md:h-[600px]">

                        {/* 1. HERO BLOCK (Large Dramatic) */}
                        <div className="col-span-1 md:col-span-2 md:row-span-2 relative bg-zinc-900 rounded-2xl overflow-hidden group border border-zinc-800">
                            <Image
                                src="/founder-portrait-dramatic.jpg"
                                alt="Visionary Look"
                                fill
                                className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                            <div className="absolute bottom-6 left-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                <span className="text-white font-bold uppercase tracking-widest text-sm">The Vision</span>
                            </div>
                        </div>

                        {/* 2. CHARACTER BLOCK (Main Headshot - Square) */}
                        <div className="col-span-1 md:col-span-1 md:row-span-1 relative bg-zinc-900 rounded-2xl overflow-hidden group border border-zinc-800">
                            <Image
                                src="/founder-portrait-main.jpg"
                                alt="Intensity"
                                fill
                                className="object-cover object-top transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute top-4 right-4 bg-yellow-600 text-black text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">
                                Lead
                            </div>
                        </div>

                        {/* 3. QUOTE BLOCK (Text Only) */}
                        <div className="col-span-1 md:col-span-1 md:row-span-1 bg-zinc-900 rounded-2xl p-6 flex flex-col justify-center border border-zinc-800 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-yellow-600/5 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                            <Film className="w-8 h-8 text-yellow-600 mb-4" />
                            <p className="text-zinc-400 font-serif italic text-sm leading-relaxed relative z-10">
                                "Every frame is a promise to the audience. Don't break it."
                            </p>
                        </div>

                        {/* 4. CANDID BLOCK (Seated Portrait) */}
                        <div className="col-span-1 md:col-span-1 md:row-span-2 relative bg-zinc-900 rounded-2xl overflow-hidden group border border-zinc-800">
                            <Image
                                src="/founder-portrait-seated.jpg"
                                alt="Studio Session"
                                fill
                                className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                        </div>

                        {/* 5. TEXTURE/CONTEXT BLOCK (Wide) */}
                        <div className="col-span-1 md:col-span-2 md:row-span-1 bg-zinc-900 rounded-2xl overflow-hidden relative group border border-zinc-800">
                            {/* Reuse dramatic image but zoomed in for texture */}
                            <Image
                                src="/founder-portrait-dramatic.jpg"
                                alt="Texture"
                                fill
                                className="object-cover object-left opacity-20 hover:opacity-10 transition-opacity grayscale"
                            />
                            <div className="absolute inset-0 flex items-center justify-between px-8">
                                <div>
                                    <h3 className="text-white font-bold text-lg uppercase tracking-wider">Ready to Collaborate?</h3>
                                    <p className="text-zinc-500 text-sm">Available for 2025 Productions</p>
                                </div>
                                <div className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center group-hover:border-yellow-600 group-hover:text-yellow-600 transition-colors cursor-pointer">
                                    <ArrowRight className="w-5 h-5" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            {/* --- CONTACT / AGENT --- */}
            <section className="py-32 bg-zinc-950 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 mix-blend-overlay"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white mb-8">
                        Let's <span className="text-yellow-600">Create</span>
                    </h2>
                    <p className="text-xl text-zinc-400 mb-12 max-w-xl mx-auto">
                        For casting inquiries, appearance requests, and production partnerships.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <a href="/contact" className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-widest overflow-hidden">
                            <span className="relative z-10 group-hover:text-white transition-colors duration-300">Contact Management</span>
                            <div className="absolute inset-0 bg-yellow-600 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                        </a>
                    </div>

                    <div className="mt-16 flex justify-center gap-8 opacity-50">
                        <Instagram className="w-6 h-6 hover:text-white transition-colors cursor-pointer" />
                        <Linkedin className="w-6 h-6 hover:text-white transition-colors cursor-pointer" />
                        <Twitter className="w-6 h-6 hover:text-white transition-colors cursor-pointer" />
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
