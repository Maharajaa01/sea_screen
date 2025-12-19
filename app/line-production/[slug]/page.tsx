"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GalleryLightbox } from "@/components/gallery-lightbox"
import { ScrollReveal } from "@/components/scroll-reveal"
import { useParams } from "next/navigation"

const serviceDetails = {
  permits: {
    title: "Permits & Licensing",
    subtitle: "Complete handling of all local permits and legal requirements",
    image: "/permit-licensing-desk-documents.jpg",
    about: {
      title: "About Permits & Licensing",
      content:
        "Sea Screen Production ensures every project runs smoothly by securing all local filming permits, managing legal compliance, and coordinating with government and location authorities. Whether you're filming in urban streets or remote destinations, our production experts handle every detail.\n\nOur team stays updated on the latest regulations and maintains strong relationships with government agencies, ensuring your production adheres to all requirements while maintaining creative freedom.",
      image: "/professional-permit-coordinator-at-desk.jpg",
    },
    portfolio: [
      { id: "1", src: "/placeholder.svg?key=p1", alt: "Urban permit approval" },
      { id: "2", src: "/placeholder.svg?key=p2", alt: "Location permits setup" },
      { id: "3", src: "/placeholder.svg?key=p3", alt: "Compliance documentation" },
      { id: "4", src: "/placeholder.svg?key=p4", alt: "Government coordination" },
    ],
  },
  crew: {
    title: "Crew Management",
    subtitle: "Professional crew coordination and equipment sourcing",
    image: "/professional-film-crew-team-on-set.jpg",
    about: {
      title: "About Crew Management",
      content:
        "We connect you with Malaysia's finest production professionals - cinematographers, gaffers, grips, and specialized technicians. Each team member is carefully vetted and experienced in delivering cinema-quality work.\n\nFrom pre-production crew planning to on-set coordination, we ensure your team communicates seamlessly and executes your vision with precision. We also manage all equipment rentals and technical specifications.",
      image: "/experienced-film-crew-working-together.jpg",
    },
    portfolio: [
      { id: "1", src: "/placeholder.svg?key=c1", alt: "Cinematography team" },
      { id: "2", src: "/placeholder.svg?key=c2", alt: "Lighting crew setup" },
      { id: "3", src: "/placeholder.svg?key=c3", alt: "Sound department" },
      { id: "4", src: "/placeholder.svg?key=c4", alt: "Full production team" },
    ],
  },
  location: {
    title: "Location Scouting",
    subtitle: "Expert location finding and site management",
    image: "/scenic-film-location-scout-beautiful-landscape.jpg",
    about: {
      title: "About Location Scouting",
      content:
        "Finding the perfect location is crucial to your production's visual storytelling. Our location scouts have extensive knowledge of Malaysia's diverse landscapes - from urban Kuala Lumpur to tropical beaches and historic landmarks.\n\nWe handle site assessments, permits coordination, permissions from property owners, and on-location logistics. Each location is evaluated for camera angles, lighting conditions, accessibility, and production requirements.",
      image: "/film-location-scout-assessing-beautiful-site.jpg",
    },
    portfolio: [
      { id: "1", src: "/placeholder.svg?key=l1", alt: "Urban location" },
      { id: "2", src: "/placeholder.svg?key=l2", alt: "Nature location" },
      { id: "3", src: "/placeholder.svg?key=l3", alt: "Historic site" },
      { id: "4", src: "/placeholder.svg?key=l4", alt: "Beach location" },
    ],
  },
  budget: {
    title: "Budget Planning",
    subtitle: "Transparent budgeting and cost optimization",
    image: "/production-budget-planning-financial-analysis.jpg",
    about: {
      title: "About Budget Planning",
      content:
        "Successful productions require careful financial planning. Our budget experts work with you to create detailed production estimates, track expenses in real-time, and optimize costs without compromising quality.\n\nWe provide transparent breakdowns across all departments - crew, equipment, locations, catering, transportation - and help identify cost-saving opportunities while maintaining your creative vision.",
      image: "/budget-analyst-reviewing-production-expenses.jpg",
    },
    portfolio: [
      { id: "1", src: "/placeholder.svg?key=b1", alt: "Budget analysis" },
      { id: "2", src: "/placeholder.svg?key=b2", alt: "Cost tracking" },
      { id: "3", src: "/placeholder.svg?key=b3", alt: "Financial reports" },
      { id: "4", src: "/placeholder.svg?key=b4", alt: "Optimization strategy" },
    ],
  },
  transportation: {
    title: "Transportation",
    subtitle: "Logistics and transport solutions for cast and crew",
    image: "/film-production-fleet-transportation-logistics.jpg",
    about: {
      title: "About Transportation",
      content:
        "Coordinating movement for your entire production team is essential. We arrange transportation for cast, crew, and equipment across Malaysia and beyond, ensuring everyone arrives on time and ready to work.\n\nOur logistics network includes reliable vehicle providers, experienced drivers, and contingency planning for any scenario. We coordinate pick-up schedules, handle airport transfers, and manage equipment transport.",
      image: "/professional-transportation-coordinator-managing-f.jpg",
    },
    portfolio: [
      { id: "1", src: "/placeholder.svg?key=t1", alt: "Production vehicles" },
      { id: "2", src: "/placeholder.svg?key=t2", alt: "Equipment transport" },
      { id: "3", src: "/placeholder.svg?key=t3", alt: "Fleet management" },
      { id: "4", src: "/placeholder.svg?key=t4", alt: "Logistics coordination" },
    ],
  },
  accommodation: {
    title: "Accommodation",
    subtitle: "Coordinated lodging and catering arrangements",
    image: "/luxury-hotel-accommodation-catering-service.jpg",
    about: {
      title: "About Accommodation",
      content:
        "Long shoots require comfortable accommodations and quality catering to keep your team energized and productive. We partner with premium hotels and catering services across Malaysia to provide professional hospitality solutions.\n\nWe handle room bookings, meal planning, dietary requirements, and on-set catering coordination. Our network ensures your team enjoys top-tier comfort, allowing them to focus entirely on creating great content.",
      image: "/hospitality-coordinator-managing-catering-service.jpg",
    },
    portfolio: [
      { id: "1", src: "/placeholder.svg?key=a1", alt: "Hotel accommodation" },
      { id: "2", src: "/placeholder.svg?key=a2", alt: "Catering setup" },
      { id: "3", src: "/placeholder.svg?key=a3", alt: "On-set meals" },
      { id: "4", src: "/placeholder.svg?key=a4", alt: "Team dining" },
    ],
  },
}

export default function ServiceDetailPage() {
  const params = useParams()
  const slug = params?.slug as string
  const service = serviceDetails[slug as keyof typeof serviceDetails]

  if (!service) {
    return (
      <main className="bg-background">
        <Navigation />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-display font-bold mb-4">Service not found</h1>
            <Link href="/line-production" className="text-primary hover:underline">
              Back to Line Production
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('${service.image}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />

        <div className="relative z-10 max-w-5xl mx-auto text-center animate-fade-in-up">
          <Link
            href="/line-production"
            className="inline-block text-primary hover:text-secondary mb-6 transition-colors"
          >
            ← Back to Line Production
          </Link>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 text-balance text-primary">
            {service.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{service.subtitle}</p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal className="animate-slide-in-left">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-primary">{service.about.title}</h2>
              <div className="space-y-4 text-muted-foreground">
                {service.about.content.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="animate-slide-in-right">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={service.about.image || "/placeholder.svg"}
                  alt={service.about.title}
                  className="w-full h-full object-cover rounded-lg border border-primary/30 shadow-lg shadow-primary/20"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Example Showcase / Portfolio */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-primary">Recent Projects</h2>
              <p className="text-lg text-muted-foreground">Examples of our work and behind-the-scenes moments</p>
            </div>
          </ScrollReveal>

          <GalleryLightbox images={service.portfolio} columns={3} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold mb-6 text-primary">Plan your next production with us</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss how we can support your vision with professional {service.title.toLowerCase()}.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground font-medium rounded-sm hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
            >
              Contact Line Production Team
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </main>
  )
}
