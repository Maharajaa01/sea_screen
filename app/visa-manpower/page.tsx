"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import {
  Users, HardHat, Globe, CheckCircle2,
  ArrowRight, Briefcase, FileText, Shield,
  Plane, Anchor, Building2, Clapperboard, Camera, Hammer, Truck
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function VisaManpowerPage() {
  return (
    <main className="bg-zinc-950 min-h-screen text-white overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <CoreServicesSection />
      <ProductionCrewSection />
      <WhyUsSection />
      <CTASection />
      <Footer />
    </main>
  )
}

function HeroSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 200])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <motion.div style={{ y }} className="absolute w-full h-[125%] -top-[15%] z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage: "url('/visaimmigration.avif')", // Corporate/Team vibe
            backgroundPosition: "center"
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
            Global Talent. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Local Compliance.
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            From foreign worker recruitment to elite film crews, we manage the people who power your projects with over 10 years of expertise.
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-widest uppercase text-gray-400">Services</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-yellow-500 to-transparent" />
      </motion.div>
    </section>
  )
}

function CoreServicesSection() {
  return (
    <section className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Manpower & Immigration</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Comprehensive solutions modelled after global best practices. We handle the bureaucracy so you can focus on operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Visa & Immigration */}
          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 md:p-12 hover:border-yellow-500/30 transition-colors group">
            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-500/20 transition-colors">
              <FileText className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">Visa & Immigration</h3>
            <ul className="space-y-4">
              <ListItem>Professional Visit Pass (PVP) - <span className="text-gray-500 italic">Essential for Film Crews</span></ListItem>
              <ListItem>Employment Pass (EP) & Expatriate Services</ListItem>
              <ListItem>Labour Recalibration Programme (RTK 2.0)</ListItem>
              <ListItem>Foreign Worker Legalization & Permits</ListItem>
              <ListItem>Student & Dependent Passes</ListItem>
            </ul>
          </div>

          {/* Manpower Solutions */}
          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 md:p-12 hover:border-yellow-500/30 transition-colors group">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-emerald-500/20 transition-colors">
              <HardHat className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">Manpower Solutions</h3>
            <ul className="space-y-4">
              <ListItem>Foreign Worker Recruitment (Source Countries)</ListItem>
              <ListItem>Local Manpower Supply & outsourcing</ListItem>
              <ListItem>Factory & Construction Labor</ListItem>
              <ListItem>Cleaning & Maintenance Staff</ListItem>
              <ListItem>Payroll & HR Management</ListItem>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-lg text-gray-300">
      <CheckCircle2 className="w-6 h-6 text-yellow-500 shrink-0 mt-0.5" />
      <span>{children}</span>
    </li>
  )
}

function ProductionCrewSection() {
  const roles = [
    {
      category: "The Leadership",
      icon: Clapperboard,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      jobs: ["Directors", "Producers", "Unit Production Managers", "1st/2nd ADs"]
    },
    {
      category: "The Vision",
      icon: Camera,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      jobs: ["Cinematographers (DOP)", "Camera Operators", "Focus Pullers", "DITs"]
    },
    {
      category: "The Builders",
      icon: Hammer,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      jobs: ["Art Directors", "Set Builders", "Gaffers & Sparks", "Riggers & Grips"]
    },
    {
      category: "The Support",
      icon: Truck,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
      jobs: ["Transport Captains", "Catering Teams", "Location Marshals", "Runners"]
    }
  ]

  return (
    <section className="py-32 bg-zinc-900 relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10">
              <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">Production Crew</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              We Assemble <br />
              <span className="text-white">Your Dream Team.</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Need a 1st AD who knows KL traffic? A Gaffer who speaks the local language? We curate bespoke production teams tailored to your specific shoot requirements.
            </p>
            <div className="p-6 bg-black/50 rounded-2xl border border-white/10 backdrop-blur-md">
              <div className="flex items-center gap-4 mb-2">
                <Shield className="w-8 h-8 text-green-500" />
                <span className="text-lg font-bold">Vetted Professionals</span>
              </div>
              <p className="text-gray-400 pl-12 text-sm">Every crew member is background-checked, experienced, and insured.</p>
            </div>
          </div>

          <div className="grid gap-6">
            {roles.map((role, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-800 p-6 rounded-2xl border border-white/5 flex items-center gap-6 hover:translate-x-2 transition-transform cursor-default"
              >
                <div className={`w-14 h-14 ${role.bg} rounded-xl flex items-center justify-center shrink-0`}>
                  <role.icon className={`w-7 h-7 ${role.color}`} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{role.category}</h4>
                  <p className="text-sm text-gray-400">{role.jobs.join(" • ")}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyUsSection() {
  const stats = [
    { label: "Years Experience", value: "10+" },
    { label: "Successful Placements", value: "5000+" },
    { label: "Corporate Clients", value: "150+" },
    { label: "Film Projects", value: "50+" },
  ]

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-8 bg-zinc-900/50 rounded-2xl border border-white/5">
              <div className="text-5xl font-black text-yellow-500 mb-2">{s.value}</div>
              <div className="text-sm font-bold uppercase tracking-widest text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center text-center px-6 bg-yellow-500 text-black">
      <div className="relative z-10 max-w-3xl">
        <h2 className="text-4xl md:text-6xl font-black mb-8">Build Your Team Today.</h2>
        <p className="text-xl font-medium opacity-90 mb-10 max-w-2xl mx-auto">
          Whether you need a thousand factory workers or one brilliant Director of Photography, we have the network to make it happen.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-black text-white font-bold text-lg rounded-full hover:scale-105 transition-transform"
          >
            Request Consultation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
