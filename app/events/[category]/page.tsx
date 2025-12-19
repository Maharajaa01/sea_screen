import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GalleryLightbox } from "@/components/gallery-lightbox"
import { ScrollReveal } from "@/components/scroll-reveal"

const CATEGORY_DATA = {
  weddings: {
    title: "Weddings That Tell Stories",
    subtitle: "Cinematic celebrations of love and commitment",
    description:
      "From intimate ceremonies to grand destination weddings, we capture and craft unforgettable experiences, ensuring every frame feels cinematic.",
    images: [
      { id: "w1", src: "/placeholder.svg?key=0bcac", alt: "Wedding ceremony", category: "Weddings" },
      { id: "w2", src: "/placeholder.svg?key=5cygv", alt: "Wedding reception", category: "Weddings" },
      { id: "w3", src: "/placeholder.svg?key=kccuu", alt: "Wedding florals", category: "Weddings" },
      { id: "w4", src: "/placeholder.svg?height=500&width=500", alt: "First dance", category: "Weddings" },
      { id: "w5", src: "/placeholder.svg?height=500&width=500", alt: "Vows moment", category: "Weddings" },
      { id: "w6", src: "/placeholder.svg?height=500&width=500", alt: "Sunset couple", category: "Weddings" },
    ],
    testimonials: [
      { quote: "They made our wedding look like a film scene!", author: "Sarah & James M." },
      { quote: "Every detail was captured beautifully and cinematically.", author: "Emma & David P." },
      { quote: "Professional, creative, and absolutely magical.", author: "Lisa & Michael T." },
    ],
  },
  corporate: {
    title: "Corporate Launches That Inspire",
    subtitle: "High-impact brand experiences and professional events",
    description:
      "We transform corporate visions into reality, creating memorable events that leave lasting impressions on your audience and stakeholders.",
    images: [
      { id: "c1", src: "/placeholder.svg?key=u3wo1", alt: "Corporate conference", category: "Corporate" },
      { id: "c2", src: "/placeholder.svg?key=hxlvc", alt: "Product launch", category: "Corporate" },
      { id: "c3", src: "/placeholder.svg?key=psk4x", alt: "Awards ceremony", category: "Corporate" },
      { id: "c4", src: "/placeholder.svg?height=500&width=500", alt: "Networking event", category: "Corporate" },
      { id: "c5", src: "/placeholder.svg?height=500&width=500", alt: "Presentation stage", category: "Corporate" },
      { id: "c6", src: "/corporate-gala-dinner.jpg", alt: "Gala dinner", category: "Corporate" },
    ],
    testimonials: [
      { quote: "Our product launch exceeded all expectations.", author: "Robert C., CEO" },
      { quote: "Exceptional execution and attention to detail.", author: "Jennifer L., Marketing Director" },
      { quote: "They brought our vision to life flawlessly.", author: "David K., Event Coordinator" },
    ],
  },
  entertainment: {
    title: "Entertainment That Captivates",
    subtitle: "Live productions and immersive experiences",
    description:
      "From concert productions to theatrical experiences, we create entertainment events that leave audiences breathless and yearning for more.",
    images: [
      { id: "e1", src: "/concert-stage-lighting.jpg", alt: "Concert stage", category: "Entertainment" },
      { id: "e2", src: "/music-festival-crowd.jpg", alt: "Music festival", category: "Entertainment" },
      { id: "e3", src: "/live-performance-stage.jpg", alt: "Live performance", category: "Entertainment" },
      { id: "e4", src: "/concert-audience-engagement.jpg", alt: "Audience engagement", category: "Entertainment" },
      { id: "e5", src: "/stage-production-setup.jpg", alt: "Production setup", category: "Entertainment" },
      { id: "e6", src: "/theatrical-performance-scene.jpg", alt: "Theatrical scene", category: "Entertainment" },
    ],
    testimonials: [
      { quote: "The production was world-class!", author: "Marcus T., Artist" },
      { quote: "Our concert was perfectly executed.", author: "Nina R., Festival Director" },
      { quote: "The technical and creative execution was impeccable.", author: "Tom B., Producer" },
    ],
  },
  fashion: {
    title: "Fashion Shows That Dazzle",
    subtitle: "Haute couture presentations and brand showcases",
    description:
      "We create stunning fashion events that showcase collections in their best light, combining artistry with technical excellence to elevate your brand.",
    images: [
      { id: "f1", src: "/fashion-show-runway.jpg", alt: "Fashion runway", category: "Fashion" },
      { id: "f2", src: "/fashion-collection-display.jpg", alt: "Fashion display", category: "Fashion" },
      { id: "f3", src: "/fashion-designer-presentation.jpg", alt: "Designer presentation", category: "Fashion" },
      { id: "f4", src: "/fashion-model-catwalk.jpg", alt: "Catwalk", category: "Fashion" },
      { id: "f5", src: "/fashion-backstage-preparation.jpg", alt: "Backstage", category: "Fashion" },
      { id: "f6", src: "/fashion-brand-launch.jpg", alt: "Brand launch", category: "Fashion" },
    ],
    testimonials: [
      { quote: "Our collection was presented beautifully.", author: "Isabella M., Fashion Designer" },
      { quote: "The production elevated our brand significantly.", author: "Vincent C., Creative Director" },
      { quote: "Flawless execution of our fashion vision.", author: "Sophie L., Brand Manager" },
    ],
  },
  destination: {
    title: "Destination Events That Inspire",
    subtitle: "Unforgettable experiences in stunning locations",
    description:
      "We specialize in bringing your events to life in the world's most beautiful destinations, combining logistics expertise with creative storytelling.",
    images: [
      { id: "d1", src: "/destination-wedding-beach.jpg", alt: "Beach wedding", category: "Destination" },
      { id: "d2", src: "/destination-mountain-event.jpg", alt: "Mountain venue", category: "Destination" },
      { id: "d3", src: "/destination-tropical-resort.jpg", alt: "Resort event", category: "Destination" },
      { id: "d4", src: "/destination-villa-ceremony.jpg", alt: "Villa ceremony", category: "Destination" },
      { id: "d5", src: "/placeholder.svg?height=500&width=500", alt: "Landscape venue", category: "Destination" },
      { id: "d6", src: "/placeholder.svg?height=500&width=500", alt: "Sunset event", category: "Destination" },
    ],
    testimonials: [
      { quote: "They managed our destination wedding flawlessly across continents.", author: "Michael & Jennifer S." },
      { quote: "Logistics were seamless despite the remote location.", author: "Thomas K., Event Planner" },
      { quote: "Our Bali event was executed to perfection.", author: "Amanda & Chris W." },
    ],
  },
}

interface PageProps {
  params: Promise<{
    category: string
  }>
}

export async function generateStaticParams() {
  return Object.keys(CATEGORY_DATA).map((category) => ({
    category,
  }))
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params
  const data = CATEGORY_DATA[category as keyof typeof CATEGORY_DATA]

  if (!data) {
    return (
      <main className="bg-background">
        <Navigation />
        <div className="min-h-screen flex items-center justify-center">
          <p>Category not found</p>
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
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url('/placeholder.svg?height=600&width=1200')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4 text-balance animate-text-reveal">
            {data.title}
          </h1>
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-text-reveal"
            style={{ animationDelay: "0.1s" }}
          >
            {data.subtitle}
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                  About Our {data.title.split(" ")[0]} Service
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{data.description}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <div className="aspect-video md:aspect-square rounded-lg overflow-hidden">
                <img
                  src={`/placeholder.svg?height=500&width=500&query=${category}-service-highlight`}
                  alt="Service highlight"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold mb-4">Our Portfolio</h2>
              <p className="text-lg text-muted-foreground">
                Explore our finest {data.title.split(" ")[0].toLowerCase()} productions
              </p>
            </div>
          </ScrollReveal>
          <GalleryLightbox images={data.images} columns={3} />
        </div>
      </section>

      {/* Behind the Scenes Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold mb-4">Behind the Scenes</h2>
              <p className="text-lg text-muted-foreground">See how we bring events to life</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <ScrollReveal key={i}>
                <div className="aspect-video rounded-lg overflow-hidden">
                  <img
                    src={`/placeholder.svg?height=400&width=400&query=${category}-behind-scenes-${i}`}
                    alt={`Behind the scenes ${i}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold mb-4">What Our Clients Say</h2>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {data.testimonials.map((testimonial, i) => (
              <ScrollReveal key={i}>
                <div className="p-8 bg-card border border-border rounded-lg">
                  <p className="text-lg mb-6 italic text-muted-foreground">"{testimonial.quote}"</p>
                  <p className="font-semibold text-primary">— {testimonial.author}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-4xl font-display font-bold mb-6">Plan Your {data.title.split(" ")[0]} Experience</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Ready to create an unforgettable moment? Let's work together.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 animate-glow"
            >
              Contact Us Now
            </a>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
