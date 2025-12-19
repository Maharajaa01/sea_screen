"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${(scrolled || isOpen) ? "bg-background/95 backdrop-blur" : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-display text-primary font-bold tracking-wider">Sea Screen Production</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              HOME
            </Link>
            <Link href="/production" className="text-sm font-medium hover:text-primary transition-colors">
              PRODUCTION
            </Link>
            <Link href="/line-production" className="text-sm font-medium hover:text-primary transition-colors">
              LINE PRODUCTION
            </Link>
            <Link href="/visa-manpower" className="text-sm font-medium hover:text-primary transition-colors">
              VISA & MANPOWER
            </Link>
            <Link href="/events" className="text-sm font-medium hover:text-primary transition-colors">
              EVENTS
            </Link>
            <Link href="/photography" className="text-sm font-medium hover:text-primary transition-colors">
              PHOTOGRAPHY
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2 bg-primary text-primary-foreground rounded-sm text-sm font-medium hover:opacity-90 transition-opacity"
            >
              CONTACT
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-4">
            <Link href="/" className="block text-sm font-medium hover:text-primary transition-colors">
              HOME
            </Link>
            <Link href="/production" className="block text-sm font-medium hover:text-primary transition-colors">
              PRODUCTION
            </Link>
            <Link href="/line-production" className="block text-sm font-medium hover:text-primary transition-colors">
              LINE PRODUCTION
            </Link>
            <Link href="/visa-manpower" className="block text-sm font-medium hover:text-primary transition-colors">
              VISA & MANPOWER
            </Link>
            <Link href="/events" className="block text-sm font-medium hover:text-primary transition-colors">
              EVENTS
            </Link>
            <Link href="/photography" className="block text-sm font-medium hover:text-primary transition-colors">
              PHOTOGRAPHY
            </Link>
            <Link
              href="/contact"
              className="block px-6 py-2 bg-primary text-primary-foreground rounded-sm text-sm font-medium hover:opacity-90 transition-opacity"
            >
              CONTACT
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
