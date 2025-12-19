"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Mail, Phone, MapPin, ArrowRight, Clapperboard, User, Calendar, MessageSquare, Send, Briefcase } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<'production' | 'talent' | 'events' | 'general' | 'line-production' | 'visa-manpower'>('production')
  const [showPopup, setShowPopup] = useState(false)
  const [loading, setLoading] = useState(false)

  const tabs = [
    { id: 'production', label: 'Production Inquiry', icon: Clapperboard, desc: "Script to Screen" },
    { id: 'visa-manpower', label: 'Visa & Manpower', icon: Briefcase, desc: "Immigration & Crew" },
    { id: 'talent', label: 'Talent & Career', icon: User, desc: "Join the Crew" },
    { id: 'events', label: 'Event Planning', icon: Calendar, desc: "Create an Experience" },
    { id: 'general', label: 'General / Other', icon: MessageSquare, desc: "Say Hello" },
  ] as const

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    // Simulate API call or real fetch
    await new Promise(resolve => setTimeout(resolve, 1500))
    // await fetch("https://formsubmit.co/ajax/...", { method: "POST", body: formData });
    setLoading(false)
    setShowPopup(true)
    e.currentTarget.reset()
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-yellow-500/30">
      <Navigation />

      {/* Popup Message */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-white/10 p-8 max-w-sm w-full text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 to-transparent" />
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-500">
                <Send className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-2 uppercase tracking-wide">Message Received</h2>
              <p className="text-gray-400 mb-8 font-light">
                Your message has been dispatched to our production team. We will be in touch shortly.
              </p>
              <button
                className="w-full py-4 font-bold uppercase tracking-wider text-black bg-white hover:bg-yellow-500 transition-colors duration-300"
                onClick={() => setShowPopup(false)}
              >
                Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/hero-film-production-set.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black" />
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 pointer-events-none" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <ScrollReveal>
            <h1 className="text-7xl md:text-9xl font-display font-black tracking-normal mb-6 leading-none">
              START YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-200">LEGACY</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide max-w-2xl mx-auto">
              Every masterpiece begins with a conversation. <br className="hidden md:block" /> Connect with us to build something legendary.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Interaction Section */}
      <div className="relative z-20 -mt-32 pb-32 container mx-auto px-4">
        <ScrollReveal delay={400}>
          <div className="bg-zinc-950/80 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[800px]">

              {/* Sidebar Tabs */}
              <div className="lg:col-span-4 bg-black/50 border-r border-white/5 p-8 flex flex-col justify-center gap-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Select Inquiry Type</h3>
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`group flex items-center gap-4 p-4 text-left transition-all duration-500 ${activeTab === tab.id
                      ? "bg-white/10 border-l-2 border-yellow-500 translate-x-2"
                      : "hover:bg-white/5 border-l-2 border-transparent hover:translate-x-1"
                      }`}
                  >
                    <div className={`p-3 rounded-none transition-colors ${activeTab === tab.id ? "bg-yellow-500 text-black" : "bg-black text-gray-400 group-hover:text-white"}`}>
                      <tab.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className={`font-bold uppercase tracking-wider ${activeTab === tab.id ? "text-white" : "text-gray-400 group-hover:text-white"}`}>
                        {tab.label}
                      </div>
                      <div className="text-xs text-gray-600 group-hover:text-gray-500">{tab.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Form Area */}
              <div className="lg:col-span-8 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
                <div className="absolute top-0 right-0 p-32 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="relative z-10"
                  >
                    <h2 className="text-4xl font-display font-bold mb-2 uppercase">{tabs.find(t => t.id === activeTab)?.label}</h2>
                    <p className="text-gray-400 mb-10 border-b border-white/10 pb-6">
                      {activeTab === 'production' && "Fill us in on your project details. We're ready to mobilize."}
                      {activeTab === 'visa-manpower' && "Immigration support and skilled manpower supply for your production."}
                      {activeTab === 'talent' && "Looking for directors, actors, or technicians. Send us your reel."}
                      {activeTab === 'events' && "Planning a concert or corporate gala? Let's make it spectacular."}
                      {activeTab === 'general' && "Questions, collaborations, or press inquiries."}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Name</label>
                          <input type="text" required className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-yellow-500 focus:outline-none transition-colors" placeholder="Your Name" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Email</label>
                          <input type="email" required className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-yellow-500 focus:outline-none transition-colors" placeholder="email@example.com" />
                        </div>
                      </div>

                      {activeTab === 'production' && (
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Project Type</label>
                          <select className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-yellow-500 focus:outline-none transition-colors appearance-none">
                            <option>Feature Film</option>
                            <option>TV Commercial</option>
                            <option>Music Video</option>
                            <option>Web Series</option>
                            <option>Line Production</option>
                          </select>
                        </div>
                      )}

                      {activeTab === 'talent' && (
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Role</label>
                          <select className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-yellow-500 focus:outline-none transition-colors appearance-none">
                            <option>Actor</option>
                            <option>Director</option>
                            <option>Technician</option>
                            <option>Other Crew</option>
                          </select>
                        </div>
                      )}

                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Message</label>
                        <textarea required rows={5} className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-yellow-500 focus:outline-none transition-colors resize-none" placeholder="Tell us about your vision..."></textarea>
                      </div>

                      <div className="pt-4">
                        <button
                          type="submit"
                          disabled={loading}
                          className="group flex items-center justify-center gap-4 w-full md:w-auto px-12 py-5 bg-white text-black font-bold uppercase tracking-wider text-sm hover:bg-yellow-500 transition-all duration-300 disabled:opacity-50"
                        >
                          {loading ? "Transmitting..." : "Initiate Contact"}
                          {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Cinematic Credits - Contact Info */}
      <section className="bg-black py-20 border-t border-white/10">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="group">
                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10 group-hover:border-yellow-500 transition-colors">
                  <Phone className="w-6 h-6 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-gray-500">Studio Line</h3>
                <p className="text-xl font-display text-white">+60 (0) XXX XXXX</p>
              </div>
              <div className="group">
                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10 group-hover:border-yellow-500 transition-colors">
                  <Mail className="w-6 h-6 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-gray-500">Email Inquiries</h3>
                <p className="text-xl font-display text-white">hello@seascreen.production</p>
              </div>
              <div className="group">
                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10 group-hover:border-yellow-500 transition-colors">
                  <MapPin className="w-6 h-6 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-gray-500">Headquarters</h3>
                <p className="text-xl font-display text-white">Kuala Lumpur, Malaysia</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
