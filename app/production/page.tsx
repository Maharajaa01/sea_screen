"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { ArrowRight, Play, Tv, Film, Clapperboard } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function ProductionPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary/30">
      <Navigation />

      {/* 1. Hero Section - Visual Excellence */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] transform scale-100 hover:scale-110"
            style={{ backgroundImage: "url('/hero-film-production-set.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-black/60" />
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <ScrollReveal>
            <h1 className="text-7xl md:text-9xl font-display font-black tracking-normal mb-6 text-white leading-none mix-blend-overlay">
              VISUAL <br /> IMPACT
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-xl md:text-2xl text-gray-200 font-light max-w-2xl mx-auto mb-10 tracking-wide">
              We don't just shoot footage. We craft <span className="text-yellow-500 font-bold">culture</span> for screens of every size.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-black font-bold tracking-widest uppercase hover:bg-yellow-500 transition-colors duration-300"
              >
                View Showreel
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Feature Films & Web Series - CINEMATIC PRIORITY */}
      <section id="showcase" className="relative py-32 bg-zinc-950">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <ScrollReveal>
              <Clapperboard className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
              <h2 className="text-6xl md:text-8xl font-display font-black tracking-tight mb-6 uppercase">
                Feature <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-700">Films</span>
              </h2>
              <p className="text-2xl text-gray-400 max-w-3xl mx-auto">
                Long-form storytelling with Hollywood-grade production value.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Indie Features", img: "/direction-cinematography.jpg" },
              { title: "Web Series", img: "/post-production-editing.png" },
              { title: "Documentaries", img: "/pre-production-creative-meeting.jpg" }
            ].map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 200}>
                <div className="group relative aspect-[2/3] overflow-hidden rounded-md cursor-pointer">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute inset-0 border border-white/10 group-hover:border-yellow-500/50 transition-colors duration-500" />

                  <div className="absolute bottom-8 left-8">
                    <div className="w-12 h-1 bg-yellow-500 mb-4 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TV Commercials - High Energy */}
      <section className="relative py-32 bg-zinc-950 overflow-hidden">
        {/* Dynamic Background Elements */}
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

            {/* Image Side - Cinematic Display */}
            <ScrollReveal direction="left">
              <div className="relative group perspective-1000">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-50 transition duration-700" />
                <div className="relative aspect-video bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 ring-1 ring-white/5 transform transition-transform duration-700 group-hover:rotate-y-2">
                  <Image
                    src="/production-filming.jpg"
                    alt="TV Commercial Filming"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay UI */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

                  {/* Recording Badge */}
                  <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/90">REC</span>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 transform scale-50 group-hover:scale-100 transition-transform duration-500">
                      <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Content Side - Modern Layout */}
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="flex items-start gap-6 mb-8 group">
                  <div className="relative shrink-0">
                    <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                    <span className="relative z-10 flex items-center justify-center w-16 h-16 bg-zinc-900/80 backdrop-blur-sm border border-white/10 rounded-2xl text-blue-400 shadow-2xl">
                      <Tv className="w-8 h-8" />
                    </span>
                  </div>
                  <div>
                    <h4 className="text-blue-500 font-bold tracking-[0.2em] text-sm uppercase mb-2">Commercial Production</h4>
                    <h2 className="text-5xl lg:text-6xl font-display font-bold text-white leading-[0.9]">
                      Broadcast <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Excellence</span>
                    </h2>
                  </div>
                </div>

                <p className="text-xl text-gray-400 mb-10 leading-relaxed font-light border-l-2 border-blue-500/30 pl-6">
                  30 seconds to make a mark. We specialize in high-impact visuals that stick. From high-end automotive to FMCG, our TVCs are engineered to sell through <span className="text-white font-medium">cinematic storytelling</span>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Brand Storytelling', desc: 'Narrative driven ads' },
                    { label: 'Product Cinematography', desc: 'Macro & styling' },
                    { label: 'Motion Control', desc: 'High-speed robotics' },
                    { label: 'VFX Integration', desc: 'Seamless CGI' }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col p-4 bg-white/5 border border-white/5 rounded-xl hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group/card cursor-default">
                      <h3 className="text-white font-bold text-lg mb-1 group-hover/card:text-blue-400 transition-colors">{item.label}</h3>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. Short Films & Series - Artistic */}
      <section className="relative py-32 bg-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">

            <ScrollReveal direction="left" className="lg:order-2">
              <div className="relative group perspective-1000">
                <div className="absolute -inset-4 bg-gradient-to-tr from-purple-600 to-pink-600 rounded-full blur-[100px] opacity-20" />
                <div className="relative aspect-[9/16] md:aspect-video bg-zinc-900 rounded-xl overflow-hidden border border-white/10 transform transition-transform duration-500 group-hover:rotate-1">
                  <Image
                    src="/cinematic_short_film_production_1765903052381.png"
                    alt="Short Film Production"
                    fill
                    className="object-cover filter contrast-125 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6">
                    <p className="text-purple-400 font-bold tracking-widest text-xs uppercase mb-2">Now Playing</p>
                    <h3 className="text-3xl font-bold">Sonic Visuals</h3>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:order-1">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="p-3 bg-purple-500/10 rounded-full text-purple-400">
                    <Film className="w-8 h-8" />
                  </span>
                  <h2 className="text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    Short Films & Series
                  </h2>
                </div>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  Compelling narratives in compact formats. We produce pilot films, web series, and award-winning short films that capture attention.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
                    <h4 className="font-bold text-white mb-1">Short Films</h4>
                    <p className="text-sm text-gray-500">Festival-ready narratives</p>
                  </div>
                  <div className="p-4 border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
                    <h4 className="font-bold text-white mb-1">Pilot Films</h4>
                    <p className="text-sm text-gray-500">Proof of concept for networks</p>
                  </div>
                  <div className="p-4 border border-white/10 rounded-lg hover:bg-white/5 transition-colors md:col-span-2">
                    <h4 className="font-bold text-white mb-1">Web Series</h4>
                    <p className="text-sm text-gray-500">Episodic digital content</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. Talent Initiative ("Power Content") */}
      <section className="py-32 bg-black relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="mb-20 text-center">
            <ScrollReveal>
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-200 mb-6">
                Join The <br /> Revolution
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                We are building a legacy. Whether you are behind the camera, in front of it, or orchestrating the tech—we want you.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Directors Card */}
            <ScrollReveal delay={0}>
              <div className="group relative h-[500px] bg-zinc-900 border border-white/10 overflow-hidden rounded-none transition-all hover:border-yellow-500/50">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500 grayscale group-hover:grayscale-0"
                  style={{ backgroundImage: "url('/hero_director_monitor_1765818491181.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-4xl font-black italic uppercase mb-2 transform bg-yellow-500 text-black px-2 inline-block -skew-x-12">Directors</h3>
                  <p className="text-gray-300 mb-6 font-medium">We provide the platform for visionaries. Pitch your concept and get the <span className="text-white font-bold">chance to direct</span>.</p>
                  <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-yellow-500 hover:text-white transition-colors">
                    Pitch Your Vision <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Technicians Card */}
            <ScrollReveal delay={100}>
              <div className="group relative h-[500px] bg-zinc-900 border border-white/10 overflow-hidden rounded-none transition-all hover:border-yellow-500/50 mt-12 md:mt-0">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500 grayscale group-hover:grayscale-0"
                  style={{ backgroundImage: "url('/hero_film_production_set_1765819545371.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-4xl font-black italic uppercase mb-2 transform bg-white text-black px-2 inline-block -skew-x-12">Technicians</h3>
                  <p className="text-gray-300 mb-6 font-medium">Train with the best and get placed. We offer workshops and <span className="text-yellow-500 font-bold">live project opportunities</span>.</p>
                  <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-white hover:text-yellow-500 transition-colors">
                    Start Training & Work <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Actors Card */}
            <ScrollReveal delay={200}>
              <div className="group relative h-[500px] bg-zinc-900 border border-white/10 overflow-hidden rounded-none transition-all hover:border-yellow-500/50">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500 grayscale group-hover:grayscale-0"
                  style={{ backgroundImage: "url('/hero_modern_studio_1765817056551.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-4xl font-black italic uppercase text-white mb-2 transform bg-zinc-700 px-2 inline-block -skew-x-12">Actors</h3>
                  <p className="text-gray-300 mb-6 font-medium">Training + Casting. Hone your skills and get <span className="text-yellow-500 font-bold">breakthrough roles</span> in our productions.</p>
                  <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-white hover:text-yellow-500 transition-colors">
                    Train & Audition <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden flex items-center justify-center bg-black">
        <div className="absolute inset-0 bg-[url('/hero-film-production-set.jpg')] bg-cover bg-center opacity-20 blur-sm" />
        <div className="relative z-10 text-center max-w-4xl px-4">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
            Have a script? <br /> Let's make it <span className="italic text-yellow-500">legendary.</span>
          </h2>
          <a
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-6 bg-white text-black font-bold text-xl rounded-none hover:bg-yellow-500 transition-all duration-300 transform hover:-translate-y-1"
          >
            Start Production <ArrowRight className="w-6 h-6" />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
