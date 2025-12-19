"use client"

import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    quote: "Sea Screen Production handled our international production seamlessly. Their attention to detail and logistics expertise was exceptional.",
    author: "Sarah J.",
    role: "Director, Major Film",
    initials: "SJ",
    color: "bg-blue-500",
  },
  {
    quote: "The crew coordination was impeccable. We were able to focus on creativity while they managed all the complexities.",
    author: "Michael C.",
    role: "Producer, Events",
    initials: "MC",
    color: "bg-emerald-500",
  },
  {
    quote: "Their visa consulting saved us weeks of paperwork. Highly recommended for international projects in Asia.",
    author: "Elena R.",
    role: "Production Mgr",
    initials: "ER",
    color: "bg-purple-500",
  },
  {
    quote: "World-class equipment and a team that really understands the local landscape. A vital partner for us.",
    author: "David K.",
    role: "Cinematographer",
    initials: "DK",
    color: "bg-orange-500",
  },
  {
    quote: "From location scouting to permits, they made shooting in Malaysia an absolute breeze. 10/10 service.",
    author: "James L.",
    role: "Line Producer",
    initials: "JL",
    color: "bg-red-500",
  },
]

// Duplicate for infinite loop
const marqueeItems = [...testimonials, ...testimonials, ...testimonials]

function TestimonialCard({ item }: { item: typeof testimonials[0] }) {
  return (
    <div className="w-[350px] md:w-[450px] flex-shrink-0 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm mx-4 relative group hover:bg-white/10 transition-colors">
      <Quote className="absolute top-6 right-6 text-white/10 w-8 h-8 group-hover:text-yellow-400/20 transition-colors" />

      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
        ))}
      </div>

      <p className="text-gray-300 leading-relaxed mb-6 font-light">"{item.quote}"</p>

      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
          {item.initials}
        </div>
        <div>
          <h4 className="font-bold text-white">{item.author}</h4>
          <p className="text-xs text-gray-500 uppercase tracking-wider">{item.role}</p>
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-black overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none"></div>

      {/* Header */}
      <div className="text-center mb-16 relative z-10 px-4">
        <span className="text-yellow-400 font-bold tracking-widest uppercase text-sm mb-4 block">Client Feedback</span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Trusted by Industry Leaders</h2>
      </div>

      {/* Marquee Row 1 (Left to Right) */}
      <div className="flex mb-8 relative z-10">
        <motion.div
          className="flex"
          animate={{ x: [0, -2000] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 50,
          }}
        >
          {marqueeItems.map((item, idx) => (
            <TestimonialCard key={`top-${idx}`} item={item} />
          ))}
        </motion.div>
      </div>

      {/* Marquee Row 2 (Right to Left / or slower) */}
      <div className="flex relative z-10">
        <motion.div
          className="flex"
          animate={{ x: [-2000, 0] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 60,
          }}
        >
          {marqueeItems.map((item, idx) => (
            <TestimonialCard key={`bottom-${idx}`} item={item} />
          ))}
        </motion.div>
      </div>

      {/* Gradient Masks */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none"></div>

    </section>
  )
}
