"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ArrowRight, Mic2, Star, PartyPopper, Briefcase, Crown } from "lucide-react"
import Link from "next/link"

export default function EventsPage() {
  return (
    <main className="bg-background min-h-screen">
      <Navigation />

      {/* Hero Section - Immersive Cinematic */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 transform scale-105 hover:scale-100"
            style={{ backgroundImage: "url('/cinematic-event-production.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 mx-auto">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium tracking-wide text-white/90">ALL OVER SEA ARTIST MANAGEMENT</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 tracking-tight text-white drop-shadow-2xl">
              Beyond <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Entertainment</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto font-light leading-relaxed mb-10">
              From international celebrity concerts to exclusive private galas.
              We curate moments that the world watches.
            </p>
          </ScrollReveal>
        </div>

        <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center animate-bounce opacity-50">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </div>
      </section>

      {/* Singing & Concerts Section */}
      <section className="relative py-32 overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-primary rounded-2xl opacity-30 group-hover:opacity-50 blur-xl transition-opacity duration-500" />
                <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                  {/* Placeholder for Singing Image - Ideally use a real image if available */}
                  <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                    <Mic2 className="w-32 h-32 text-white/10" />
                  </div>
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: "url('/concert-stage-lighting.jpg')" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 p-4">
                    <p className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Live Experience</p>
                    <h3 className="text-3xl font-display font-bold text-white">World-Class Vocals</h3>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <h2 className="text-5xl md:text-6xl font-display font-bold mb-8">
                  Singing & <span className="text-primary">Concerts</span>
                </h2>
                <div className="space-y-8">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    We bring the rhythm to life. From soulful intimate sessions to massive stadium tours, our artist management team connects you with top-tier vocal talent from around the globe.
                  </p>

                  <ul className="space-y-4">
                    {['International Pop Stars', 'Classical Maestros', 'Bollywood Sensations', 'Indie Bands'].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-4 group">
                        <span className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors duration-300">
                          <Mic2 className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                        </span>
                        <span className="text-xl font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-8">
                    <Link href="/contact" className="group inline-flex items-center gap-2 text-primary font-semibold text-lg hover:text-primary/80 transition-colors">
                      <span className="border-b-2 border-primary group-hover:border-primary/80">Book an Artist</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Celebrity Shows Section (Red Carpet Vibe) */}
      <section className="relative py-32 bg-zinc-950">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at center, #333 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <ScrollReveal>
              <div className="inline-block p-3 rounded-full bg-yellow-500/10 mb-6">
                <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
              </div>
              <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
                Movie <span className="italic font-serif text-yellow-500">Celebrity</span> Shows
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Bring the silver screen glamor to your event. Exclusive access to A-list movie stars for appearances, inaugurations, and talk shows.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Red Carpet Premieres", img: "/fashion-show-runway.jpg" },
                { title: "Celebrity Meet & Greets", img: "/corporate-awards-ceremony.jpg" },
                { title: "Brand Endorsements", img: "/fashion-designer-presentation.jpg" }
              ].map((item, idx) => (
                <div key={idx} className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    style={{ backgroundImage: `url('${item.img}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="w-12 h-0.5 bg-yellow-500 mb-4 w-0 group-hover:w-12 transition-all duration-500" />
                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Comedy & Funny Events */}
      <section className="relative py-32 overflow-hidden bg-white/5">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <PartyPopper className="w-8 h-8 text-pink-500" />
                  <span className="text-pink-500 font-bold tracking-widest uppercase">Laughter Therapy</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
                  Comedy & <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">Funny Events</span>
                </h2>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  From international stand-up headliners to improv troupes that keep the energy high. We curate comedy acts that leave your audience in splits.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-background/50 border border-white/5 hover:border-pink-500/30 transition-colors">
                    <h4 className="text-lg font-bold mb-2 text-white">Stand-up Specials</h4>
                    <p className="text-sm text-muted-foreground">Top touring comedians provided for your venue.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-background/50 border border-white/5 hover:border-pink-500/30 transition-colors">
                    <h4 className="text-lg font-bold mb-2 text-white">Corporate Roasts</h4>
                    <p className="text-sm text-muted-foreground">Clean, customized humor for company gatherings.</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-pink-500/20 blur-[100px] rounded-full" />
                <div className="relative z-10 grid grid-cols-2 gap-4">
                  <div className="space-y-4 translate-y-8">
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-800">
                      <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('/music-festival-crowd.jpg')" }} />
                    </div>
                    <div className="aspect-square rounded-2xl overflow-hidden bg-zinc-800">
                      <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('/live-performance-stage.jpg')" }} />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-zinc-800">
                      <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('/concert-stage-lighting.jpg')" }} />
                    </div>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-800">
                      <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('/product-launch-event-stage.jpg')" }} />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Corporate & Private Events - Split Section */}
      <section className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Corporate */}
          <div className="relative h-[80vh] group overflow-hidden border-r border-white/10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ backgroundImage: "url('/corporate-conference-hall.jpg')" }}
            />
            <div className="absolute inset-0 bg-zinc-900/80 group-hover:bg-zinc-900/70 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <Briefcase className="w-16 h-16 text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">Corporate Events</h2>
              <p className="text-lg text-gray-300 max-w-md mb-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                Product launches, conferences, and award ceremonies executed with military precision and creative flair.
              </p>
              <Link href="/contact" className="px-8 py-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all duration-300">
                Plan Business Event
              </Link>
            </div>
          </div>

          {/* Private */}
          <div className="relative h-[80vh] group overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ backgroundImage: "url('/wedding-reception-outdoor.jpg')" }}
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <Crown className="w-16 h-16 text-yellow-200 mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight text-yellow-100">Private & Elite</h2>
              <p className="text-lg text-gray-200 max-w-md mb-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                Ultra-exclusive parties, destination weddings, and milestone celebrations designed for the extraordinary.
              </p>
              <Link href="/contact" className="px-8 py-3 rounded-full border border-yellow-200/40 text-yellow-100 hover:bg-yellow-100 hover:text-black transition-all duration-300">
                Design Private Event
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Wrapper */}
      <section className="py-24 px-4 bg-background border-t border-white/10">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
              We handle the chaos. <br /> You enjoy the <span className="text-primary">applause.</span>
            </h2>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-black font-bold text-lg rounded-full hover:scale-105 hover:shadow-xl hover:shadow-white/20 transition-all duration-300"
            >
              Start Planning Today
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </main>
  )
}
