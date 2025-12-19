"use client"

import Link from "next/link"
import { useRef, MouseEvent } from "react"
import { motion, useInView, useMotionTemplate, useMotionValue } from "framer-motion"
import { Camera, Users, Plane, Briefcase, Film, ArrowRight, Clapperboard } from "lucide-react"

const services = [
  {
    icon: Clapperboard,
    title: "Film Production",
    description: "Full-scale cinematic production services. From concept development to the final cut, we craft visual masterpieces.",
    href: "/production",
  },
  {
    icon: Film,
    title: "Line Production",
    description: "End-to-end production management including location scouting, permits, logistics, and on-ground execution.",
    href: "/line-production",
  },
  {
    icon: Users,
    title: "Event Management",
    description: "Creating immersive experiences for corporate events, product launches, and large-scale entertainment shows.",
    href: "/events",
  },
  {
    icon: Plane,
    title: "Visa, Immigration & Manpower",
    description: "Complete support for international crews including fast visa processing and providing skilled technical talent.",
    href: "/visa-manpower",
  },
  {
    icon: Camera,
    title: "Photography & Video",
    description: "Capturing cinematic visuals and timeless moments with industry-leading equipment.",
    href: "/photography",
  },
]

function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <div
      className={`group relative border border-white/10 bg-zinc-900/50 overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(250, 204, 21, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  )
}

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section id="services" className="relative py-24 md:py-32 bg-zinc-950 text-white overflow-hidden">
      {/* Global Grain/Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("/noise.png")' }}></div>

      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-yellow-400 font-bold tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
              World-Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Production Services.</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              We provide comprehensive solutions to bring your creative vision to reality, handling every detail with precision.
            </p>
          </motion.div>
        </div>

        {/* Dynamic Layout: Carousel (Mobile) -> Grid (Desktop) */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 scrollbar-hide"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="min-w-[85vw] md:min-w-0 snap-center"
              >
                <Link href={service.href} className="block h-full">
                  <SpotlightCard className="h-full rounded-2xl p-8 transition-colors hover:bg-zinc-900/80">
                    <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                      <ArrowRight className="text-yellow-400 w-6 h-6" />
                    </div>

                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/5 shadow-2xl shadow-black/50">
                      <Icon className="w-7 h-7 text-yellow-400" />
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                      {service.title}
                    </h3>

                    <p className="text-gray-400 leading-relaxed text-sm md:text-base group-hover:text-gray-300 transition-colors">
                      {service.description}
                    </p>
                  </SpotlightCard>
                </Link>
              </motion.div>
            )
          })}

          {/* Call to Action Card */}
          <motion.div
            variants={itemVariants}
            className="min-w-[85vw] md:min-w-0 snap-center relative p-8 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 text-black flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute inset-0 bg-black/10 mix-blend-overlay opacity-50" style={{ backgroundImage: 'url("/noise.png")' }} />

            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-2">Need a Custom Solution?</h3>
              <p className="font-medium opacity-90 mb-6">Let's discuss your specific requirements.</p>
            </div>

            <Link href="/contact" className="relative z-10 inline-flex items-center gap-2 font-bold uppercase tracking-wide hover:gap-3 transition-all">
              <span>Contact Us</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

        </motion.div>

      </div>
    </section>
  )
}
