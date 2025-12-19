"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { Quote } from "lucide-react"

export function FounderSection() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    })

    // Parallax effect for the image
    const y = useTransform(scrollYProgress, [0, 1], [50, -50])
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0])

    return (
        <section ref={containerRef} className="relative py-32 bg-zinc-950 overflow-hidden">
            {/* Background Texture & Lighting */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("/noise.png")' }} />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-600/10 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-12 items-center">

                    {/* LEFT: Image (5 cols) */}
                    <div className="lg:col-span-5 relative">
                        <motion.div
                            style={{ y, opacity }}
                            className="relative h-[650px] w-full rounded-none overflow-hidden group border-r-4 border-yellow-500"
                        >
                            <Image
                                src="/founder-suit.png"
                                alt="Karranan Ramachandram - Alpha Global Founder"
                                fill
                                className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                                quality={100}
                                priority
                            />
                            {/* Cinematic Vignette */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />


                            {/* Signature Name on Image */}
                            <div className="absolute bottom-8 left-8">
                                <h3 className="text-4xl font-black text-white uppercase leading-none tracking-tighter mb-1">Karranan</h3>
                                <p className="text-yellow-500 font-serif italic text-xl">Ramachandram</p>
                            </div>
                        </motion.div>

                        {/* Visual offset element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-zinc-900 -z-10 border border-white/10 hidden md:block" />
                    </div>

                    {/* RIGHT: Content (7 cols) */}
                    <div className="lg:col-span-7 relative pl-0 lg:pl-12">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-5xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tighter">
                                The <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-700">Visionary.</span>
                            </h2>

                            <div className="flex flex-wrap gap-4 mb-10 text-sm font-medium text-gray-400 uppercase tracking-widest">
                                <span className="flex items-center gap-2"><span className="w-1 h-1 bg-yellow-500 rounded-full" />Founder & CEO</span>
                                <span className="flex items-center gap-2"><span className="w-1 h-1 bg-yellow-500 rounded-full" />Film Producer</span>
                                <span className="flex items-center gap-2"><span className="w-1 h-1 bg-yellow-500 rounded-full" />Professional Actor</span>
                            </div>

                            <div className="relative mb-12 p-8 bg-white/5 border-l-2 border-yellow-500 rounded-r-2xl backdrop-blur-sm">
                                <Quote className="absolute top-4 right-4 w-8 h-8 text-white/10" />
                                <p className="text-xl text-gray-200 font-light leading-relaxed italic">
                                    "Understanding the frame from both sides of the camera is my strength. As an actor, I know the vulnerability of performance. As a producer, I advocate for the environment that protects it."
                                </p>
                            </div>

                            <div className="space-y-6 text-gray-400 leading-relaxed text-lg mb-10 font-light">
                                <p>
                                    <strong className="text-white font-bold">Karranan Ramachandram</strong> is a dual-force in the Malaysian entertainment industry. With a commanding presence on screen and a strategic mind behind the scenes, he bridges the gap between creative talent and logistical execution.
                                </p>
                                <p>
                                    His unique perspective allows Sea Screen Production to offer a level of empathy and precision that pure logistics companies cannot match. He doesn't just manage sets; he curates ecosystems where art thrives.
                                </p>
                            </div>

                            {/* Signature Block */}
                            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0 border-t border-white/10 pt-8">
                                <div className="font-script text-5xl text-white/80 transform -rotate-3">
                                    Karranan.R
                                </div>
                                {/* Optional: IMDB or Social Link Placeholder */}
                                <a
                                    href="/founder"
                                    className="px-6 py-3 border border-white/20 hover:bg-white hover:text-black transition-colors rounded-full text-sm font-bold uppercase tracking-widest"
                                >
                                    View Profile
                                </a>
                            </div>

                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}
