"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { ScrollReveal } from "@/components/scroll-reveal"
import { X, ArrowRight, Camera, Instagram, Maximize2 } from "lucide-react"

export default function PhotographyPage() {
    const [selectedImage, setSelectedImage] = useState<number | null>(null)

    const categories = [
        { title: "Weddings", desc: "Eternal moments, cinematic grandeur.", image: "/photo_indian_wedding_1765983440238.png", id: "wedding" },
        { title: "Fashion", desc: "Avant-garde editorial & commercial modeling.", image: "/photo_high_fashion_1765983623876.png", id: "fashion" },
        { title: "Corporate", desc: "Professional branding & events.", image: "/hero_event_management.png", id: "corporate" }, // Fallback to existing asset
        { title: "Product", desc: "Luxury commercial photography.", image: "/production-filming.jpg", id: "product" }, // Fallback
    ]

    const galleryItems = [
        { id: 1, src: "/photo_indian_wedding_1765983440238.png", category: "Wedding", title: "Royal Union", span: "md:col-span-2 md:row-span-2" },
        { id: 2, src: "/photo_high_fashion_1765983623876.png", category: "Fashion", title: "Vogue Editorial", span: "md:col-span-1 md:row-span-2" },
        { id: 3, src: "/founder-action-3.jpg", category: "BTS", title: "On Set Action", span: "md:col-span-1 md:row-span-1" },
        { id: 4, src: "/hero_event_management.png", category: "Corporate", title: "Keynote Speaker", span: "md:col-span-1 md:row-span-1" },
        { id: 5, src: "/founder-portrait-dramatic.jpg", category: "Portrait", title: "Studio Session", span: "md:col-span-1 md:row-span-1" },
        { id: 6, src: "/hero_modern_studio_1765817056551.png", category: "Studio", title: "The Setup", span: "md:col-span-1 md:row-span-1" },
    ]

    return (
        <main className="min-h-screen bg-black text-white selection:bg-yellow-500/30">
            <Navigation />

            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('/photo_indian_wedding_1765983440238.png')] bg-cover bg-center opacity-60 scale-105 blur-sm" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <ScrollReveal>
                        <div className="flex justify-center mb-6">
                            <Camera className="w-12 h-12 text-yellow-500" />
                        </div>
                        <h1 className="text-6xl md:text-9xl font-display font-black tracking-tight mb-4 leading-none uppercase">
                            Captured <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-700">Perfection</span>
                        </h1>
                    </ScrollReveal>
                    <ScrollReveal delay={200}>
                        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto tracking-wide">
                            From grand Indian weddings to high-fashion editorials. We freeze time with cinematic excellence.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Masonry Gallery */}
            <section className="py-24 px-4 bg-zinc-950">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-6">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-2">Portfolio</h2>
                            <p className="text-gray-400">Selected Works 2024-2025</p>
                        </div>
                        <div className="hidden md:flex gap-4">
                            {['All', 'Wedding', 'Fashion', 'Corporate'].map(filter => (
                                <button key={filter} className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
                        {galleryItems.map((item, index) => (
                            <ScrollReveal key={item.id} delay={index * 100} className={`${item.span} relative group overflow-hidden rounded-xl cursor-pointer`}>
                                <div onClick={() => setSelectedImage(item.id)} className="w-full h-full relative">
                                    <Image
                                        src={item.src}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <span className="text-yellow-500 text-xs font-bold uppercase tracking-widest mb-1">{item.category}</span>
                                        <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                        <div className="w-full h-px bg-white/20 mb-4" />
                                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white">
                                            View Full <Maximize2 className="w-3 h-3" />
                                        </span>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories / Services */}
            <section className="py-24 bg-black relative">
                <div className="max-w-7xl mx-auto px-6">
                    <ScrollReveal>
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-16 text-center">Our Expertise</h2>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((cat, i) => (
                            <ScrollReveal key={i} delay={i * 100}>
                                <div className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-zinc-900 border border-white/10 hover:border-yellow-500/50 transition-colors">
                                    <Image
                                        src={cat.image}
                                        alt={cat.title}
                                        fill
                                        className="object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                                    />
                                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                        <h3 className="text-2xl font-black uppercase mb-2">{cat.title}</h3>
                                        <p className="text-sm text-gray-400 mb-6 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                                            {cat.desc}
                                        </p>
                                        <button className="flex items-center gap-2 text-yellow-500 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                                            Book Session <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button className="absolute top-8 right-8 text-white hover:text-yellow-500 transition-colors">
                            <X className="w-8 h-8" />
                        </button>

                        <div className="relative w-full max-w-5xl aspect-[16/9] md:aspect-auto md:h-[85vh] rounded-lg overflow-hidden border border-white/10 shadow-2xl">
                            {(() => {
                                const img = galleryItems.find(i => i.id === selectedImage)
                                if (!img) return null
                                return (
                                    <Image
                                        src={img.src}
                                        alt={img.title}
                                        fill
                                        className="object-contain"
                                    />
                                )
                            })()}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </main>
    )
}
