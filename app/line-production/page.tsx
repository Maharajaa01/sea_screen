"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { MapPin, Calendar, Film, DollarSign, CheckCircle2, ArrowRight, Plane, FileText, Users, Truck, Coffee, Clapperboard } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function LineProductionPage() {
  return (
    <main className="bg-zinc-950 min-h-screen text-white overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <WhatIsSection />
      <WorkflowSection />
      <IncentivesSection />
      <LocationsSection />
      <ServicesSection />
      <CTASection />
      <Footer />
    </main>
  )
}

function HeroSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 200])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      {/* Background */}
      <motion.div style={{ y }} className="absolute w-full h-[125%] top-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage: "url('/malayisia-tour.avif')",
            backgroundPosition: "center top"
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-tight">
            Filming in Malaysia. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Managed from A to Z.
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Your vision. Our logistics. We handle the chaos of permits, crews, and locations so you can focus on creating art.
          </p>
          <button
            onClick={() => document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white text-black font-bold text-lg rounded-full hover:bg-yellow-400 transition-colors"
          >
            Explore Locations
          </button>
        </motion.div>
      </div>
    </section>
  )
}

function WhatIsSection() {
  return (
    <section className="py-24 px-6 bg-zinc-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold text-yellow-500 uppercase tracking-widest mb-2">The Backbone of Production</h2>
          <h3 className="text-4xl md:text-5xl font-black mb-6">What is Line Production?</h3>
          <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
            <p>
              It's the engine that drives your film. While the Director dreams and the DOP lights, the <strong className="text-white">Line Producer</strong> makes it physically possible.
            </p>
            <p>
              We act as your local partners, managing the budget, hiring the crew, securing the permits, and ensuring that every dollar spent appears on screen. We are the bridge between your script and the logistical reality of shooting in a foreign country.
            </p>
          </div>
        </div>
        <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2622&auto=format&fit=crop"
            alt="Film Set logistics"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
            <blockquote className="text-white font-medium italic border-l-4 border-yellow-500 pl-4">
              "Great movies aren't just written or directed. They are produced."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

function WorkflowSection() {
  const steps = [
    {
      step: "01",
      title: "Pre-Production",
      desc: "Budgeting, Scouting, Government Liaisons (PUSPAL), Scheduling.",
      icon: FileText
    },
    {
      step: "02",
      title: "Arrival",
      desc: "Visa processing, Customs clearance for gear, Accommodation, Transport.",
      icon: Plane
    },
    {
      step: "03",
      title: "Production",
      desc: "Crew management, Equipment rental, Catering, Daily logistics.",
      icon: Clapperboard
    },
    {
      step: "04",
      title: "Wrap & Post",
      desc: "Accounting, VAT/Tax Rebate filing, Export of footage, Departure.",
      icon: CheckCircle2
    }
  ]

  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6">The A-Z Workflow</h2>
          <p className="text-gray-400 text-lg">We handle the entire lifecycle of your shoot.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="relative group">
              {/* Connector Line */}
              {i !== steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-zinc-800 z-0" />
              )}

              <div className="relative z-10 bg-zinc-950 p-6 rounded-2xl border border-white/5 hover:border-yellow-500/50 transition-colors h-full">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 text-2xl font-black text-yellow-500 shadow-lg group-hover:scale-110 transition-transform">
                  <s.icon className="w-8 h-8" />
                </div>
                <span className="text-xs font-bold text-gray-500 tracking-widest mb-2 block">PHASE {s.step}</span>
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function IncentivesSection() {
  return (
    <section className="py-24 bg-yellow-500 text-black">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">30% <br /> CASH REBATE</h2>
          <p className="text-xl md:text-2xl font-bold mb-4">Filming in Malaysia pays back.</p>
          <p className="text-lg opacity-90 leading-relaxed mb-8">
            The Film in Malaysia Incentive (FIMI) offers a 30% cash rebate on all Qualifying Malaysian Production Expenditure (QMPE). We handle the application via PUSPAL to ensure you qualify.
          </p>
          <div className="flex gap-4">
            <div className="bg-black/10 px-6 py-3 rounded-lg backdrop-blur-sm">
              <span className="block text-3xl font-bold">1.5x</span>
              <span className="text-sm font-semibold uppercase">Buying Power</span>
            </div>
            <div className="bg-black/10 px-6 py-3 rounded-lg backdrop-blur-sm">
              <span className="block text-3xl font-bold">TOP</span>
              <span className="text-sm font-semibold uppercase">Tier Equipment</span>
            </div>
          </div>
        </div>
        <div className="relative h-full min-h-[400px] bg-black border-4 border-black rounded-3xl overflow-hidden p-8 flex flex-col justify-between text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2659&auto=format&fit=crop')] bg-cover bg-center opacity-60" />
          <div className="relative z-10">
            <CheckCircle2 className="w-16 h-16 text-yellow-500" />
          </div>
          <h3 className="relative z-10 text-4xl font-black uppercase leading-none text-yellow-500">Hollywood Quality.<br />Asian Budget.</h3>
        </div>
      </div>
    </section>
  )
}

function LocationsSection() {
  const locations = [
    {
      name: "Kuala Lumpur",
      tag: "The Cyberpunk City",
      desc: "Futuristic skyscrapers (Petronas Towers), monorails, and urban density perfect for sci-fi and action.",
      img: "/kuala-lumpur.png"
    },
    {
      name: "Penang",
      tag: "Heritage & Street Culture",
      desc: "UNESCO World Heritage sites, colonial architecture, and vibrant street food scenes. Doubles for period Asia.",
      img: "/penang.png"
    },
    {
      name: "Borneo (Sabah/Sarawak)",
      tag: "The Wild Jungle",
      desc: "Ancient rainforests, massive caves, and wildlife. The ultimate location for adventure and nature documentaries.",
      img: "/borneo.png"
    },
    {
      name: "Langkawi",
      tag: "Tropical Luxury",
      desc: "99 islands, white sand beaches, mangroves, and luxury marinas. Ideal for high-end lifestyle shoots.",
      img: "/Langkawi.jpg"
    },
    {
      name: "Putrajaya",
      tag: "The Future Seat",
      desc: "Modern Islamic architecture, massive bridges, and planned city layouts. Perfect for spy thrillers and government HQs.",
      img: "/Putrajaya.jpg"
    },
    {
      name: "Cameron Highlands",
      tag: "The Misty Mountains",
      desc: "Rolling tea plantations, mossy forests, and cool climates. Offers a European or dream-like aesthetic.",
      img: "/Cameron Highlands.jpg"
    }

  ]

  return (
    <section id="locations" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4">Locations</h2>
          <p className="text-xl text-gray-400">A whole world in one country.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={loc.img}
                alt={loc.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end">
                <span className="text-yellow-500 text-xs font-bold tracking-widest uppercase mb-2">{loc.tag}</span>
                <h3 className="text-3xl font-bold mb-2">{loc.name}</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  {loc.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  const serviceList = [
    { icon: FileText, title: "Permits & Legal", desc: "Full handling of PUSPAL applications and local government clearances." },
    { icon: MapPin, title: "Location Scouting", desc: "Finding the perfect backdrop and managing site negotiations." },
    { icon: Users, title: "Casting & Talent", desc: "Access to a diverse pool of local actors and extras." },
    { icon: Film, title: "Equipment Rental", desc: "Sourcing Arri/Red cameras, lights, and grips from trusted local partners." },
    { icon: Coffee, title: "Catering & Craft", desc: "High-quality halal and international food services for your crew." },
    { icon: Truck, title: "Logistics & Transport", desc: "Fleet management for moving crew and gear efficiently." },
  ]

  return (
    <section className="py-24 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {serviceList.map((s, i) => (
            <div key={i} className="flex gap-4 items-start p-6 rounded-xl bg-zinc-950/50 border border-white/5">
              <div className="shrink-0 w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center text-yellow-500">
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">{s.title}</h4>
                <p className="text-sm text-gray-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden flex flex-col items-center justify-center text-center px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-yellow-900/10 pointer-events-none" />
      <h2 className="text-5xl md:text-7xl font-black mb-8 max-w-4xl tracking-tighter">
        Ready to Roll in Malaysia?
      </h2>
      <p className="text-xl text-gray-400 mb-10 max-w-2xl">
        Let's discuss your script and budget. We'll build the plan.
      </p>
      <Link
        href="/contact"
        className="inline-flex items-center gap-3 px-10 py-5 bg-yellow-500 text-black font-bold text-xl rounded-full hover:bg-yellow-400 transition-all hover:scale-105"
      >
        Start Your Project <ArrowRight className="w-6 h-6" />
      </Link>
    </section>
  )
}
