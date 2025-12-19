"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Play, ArrowRight, MousePointerClick } from "lucide-react"
import { HERO_SLIDES as slides, MOBILE_SLIDES as mobileSlides } from "@/lib/constants"

export function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Handle hydration and resizing
  useEffect(() => {
    setMounted(true)
    const checkScreen = () => setIsMobile(window.innerWidth < 768)
    checkScreen()
    window.addEventListener("resize", checkScreen)
    return () => window.removeEventListener("resize", checkScreen)
  }, [])

  // Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  // Manual Navigation Handlers
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  // Prevent hydration mismatch by determining initial content safely
  if (!mounted) return <div className="h-screen w-full bg-black" />

  const slide = isMobile ? mobileSlides[current] : slides[current]

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black text-white font-sans">

      {/* --- BACKGROUND LAYER --- */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.2, ease: "easeInOut" },
            scale: { duration: 10, ease: "easeOut" }
          }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover object-center"
            priority={true}
            quality={95}
          />

          {/* Mobile Overlay: Stronger bottom gradient for Story style text */}
          <div className="md:hidden absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />

          {/* Desktop Overlay: Vignette + Center focus */}
          <div className="hidden md:block absolute inset-0 bg-black/40" />
          <div className="hidden md:block absolute inset-0 bg-radial-gradient from-transparent to-black/80" />
        </motion.div>
      </AnimatePresence>

      {/* --- MOBILE STORY PROGRESS BARS (Top) --- */}


      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 h-full w-full flex flex-col justify-end md:justify-center items-center pb-32 md:pb-0 px-6 pointer-events-none md:pointer-events-auto">

        <AnimatePresence mode="wait">
          <motion.div
            key={isMobile ? `mobile-${current}` : `desktop-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`text-center md:max-w-5xl ${isMobile ? "w-full text-left" : ""}`}
          >
            {/* Mobile: Feature Tag */}
            <div className="md:hidden mb-4">
              <span className="inline-block px-3 py-1 bg-yellow-400 text-black text-[10px] font-black uppercase tracking-widest rounded-sm">
                Featured
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] mb-4 md:mb-8 drop-shadow-2xl">
              {slide.title.split(" ").map((word, i) => (
                <span key={i} className="inline-block whitespace-nowrap mr-2 md:mr-4 text-white">
                  {word}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-2xl text-gray-200 md:text-gray-200/90 max-w-[95%] md:max-w-3xl md:mx-auto mb-8 md:mb-12 leading-relaxed font-normal md:font-light drop-shadow-md line-clamp-3 md:line-clamp-none">
              {slide.subtitle}
            </p>

            {/* Buttons (Pointer events re-enabled for buttons on mobile) */}
            <div className="flex flex-col md:flex-row gap-3 justify-start md:justify-center items-center w-full pointer-events-auto">
              <a
                href="#services"
                className="w-full md:w-auto md:flex-none px-6 py-4 md:px-8 md:py-4 bg-yellow-400 text-black font-bold uppercase tracking-widest rounded-sm hover:bg-yellow-300 transition-all flex items-center justify-center gap-2 text-sm md:text-base active:scale-95 duration-200"
              >
                <span>Explore</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="/contact"
                className="w-full md:w-auto md:flex-none px-6 py-4 md:px-8 md:py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold uppercase tracking-widest rounded-sm hover:bg-white/20 transition-all flex items-center justify-center gap-2 text-sm md:text-base active:scale-95 duration-200"
              >
                <MousePointerClick size={16} />
                <span>Contact</span>
              </a>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>

    </section>
  )
}
