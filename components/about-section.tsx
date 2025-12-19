"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { ArrowRight, CheckCircle2, Globe2, Trophy, Users } from "lucide-react"

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0])

  const stats = [
    { label: "Years Experience", value: "10+", icon: Trophy },
    { label: "Projects Completed", value: "500+", icon: CheckCircle2 },
    { label: "Global Partners", value: "50+", icon: Globe2 },
    { label: "Expert Crew", value: "100+", icon: Users },
  ]

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 bg-black text-white overflow-hidden" id="about">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-yellow-400/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* LEFT: Sticky Text Content */}
          <div className="lg:sticky lg:top-32 self-start">
            <motion.div style={{ opacity }} className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-yellow-400">Who We Are</span>
              </div>

              {/* Title */}
              <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
                Where Vision Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Precision.</span>
              </h2>

              {/* Description */}
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-light">
                Established in Malaysia, <span className="text-white font-medium">Sea Screen Production</span> is your premier partner for seamless filming and event execution. We bridge the gap between creative ambition and on-ground reality.
              </p>

              <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-light">
                From securing complex permits to managing large-scale logistics, our team ensures that every frame, every event, and every moment is captured perfectly.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 pt-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <stat.icon className="w-6 h-6 text-yellow-400 mb-2" />
                    <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="pt-8">
                <a href="/contact" className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold uppercase tracking-wider rounded-sm hover:bg-gray-200 transition-all">
                  <span>Partner With Us</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Bento Grid Images */}
          <motion.div style={{ y }} className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

            {/* Main Large Image */}
            <div className="md:col-span-2 relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden group">
              <Image
                src="/team_collap.jpg"
                alt="Our Production Team"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <span className="text-white font-medium">Expert Team on Location</span>
              </div>
            </div>

            {/* Sub Image 1 */}
            <div className="relative h-[250px] rounded-2xl overflow-hidden group">
              <Image
                src="/hero_director_monitor_1765818491181.png"
                alt="Director View"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
            </div>

            {/* Sub Image 2 */}
            <div className="relative h-[250px] rounded-2xl overflow-hidden group">
              <Image
                src="/hero_film_production_set_1765819545371.png"
                alt="Set Equipment"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
            </div>

            {/* Bottom Wide Image */}
            <div className="md:col-span-2 relative h-[200px] rounded-2xl overflow-hidden group">
              <Image
                src="/hero_aerial_filming_1765818369583.png"
                alt="Aerial Filming"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-transparent mix-blend-overlay" />
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
