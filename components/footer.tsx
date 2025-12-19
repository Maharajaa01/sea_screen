"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { FOOTER_DATA } from "@/lib/constants"
import { ArrowUpRight, Instagram, Linkedin, Twitter, Youtube } from "lucide-react"

function DigitalClock() {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kuala_Lumpur",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      )
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-2 text-sm font-mono text-gray-400">
      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      <span>KUALA LUMPUR</span>
      <span className="text-white">{time}</span>
    </div>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()
  const { about, services, company, contact, legal } = FOOTER_DATA

  return (
    <footer className="bg-black text-white pt-24 pb-12 border-t border-white/10 overflow-hidden relative">
      {/* Background Noise */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* TOP: Massive CTA */}
        <div className="mb-24 border-b border-white/10 pb-12">
          <h2 className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase mb-8">
            Let's <span className="text-zinc-700">Talk.</span>
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <p className="text-xl md:text-2xl text-gray-400 max-w-xl font-light">
              Have a vision needed to be brought to life? We're ready to execute your next big project.
            </p>
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold uppercase tracking-wider overflow-hidden hover:bg-yellow-400 transition-colors duration-300"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* MIDDLE: Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">

          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <span className="text-2xl font-black tracking-tight uppercase border-2 border-white px-2 py-1">SEA SCREEN</span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-sm max-w-xs">{about.description}</p>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Services */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Services</h3>
              <ul className="space-y-4">
                {services.map((item, idx) => (
                  <li key={idx}>
                    <Link href={item.href} className="group flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                      <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 text-yellow-400">→</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Company</h3>
              <ul className="space-y-4">
                {company.map((item, idx) => (
                  <li key={idx}>
                    <Link href={item.href} className="text-gray-300 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Contact</h3>
              <ul className="space-y-4 text-gray-300">
                <li>
                  <a href={contact.phoneLink} className="hover:text-white transition-colors block">{contact.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors block">{contact.email}</a>
                </li>
                <li className="text-gray-500">{contact.address}</li>
                <li className="pt-4 flex gap-4">
                  <a href="#" className="hover:text-yellow-400 transition-colors"><Instagram className="w-5 h-5" /></a>
                  <a href="#" className="hover:text-yellow-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
                  <a href="#" className="hover:text-yellow-400 transition-colors"><Twitter className="w-5 h-5" /></a>
                  <a href="#" className="hover:text-yellow-400 transition-colors"><Youtube className="w-5 h-5" /></a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* BOTTOM: Legal & Status */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs md:text-sm text-gray-500">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-4 md:mb-0">
            <DigitalClock />
            <span>© {currentYear} {about.title}</span>
          </div>

          <div className="flex gap-6">
            {legal.map((item, idx) => (
              <Link key={idx} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
