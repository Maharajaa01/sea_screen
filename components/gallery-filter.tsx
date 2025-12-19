"use client"

import { useState, useMemo } from "react"
import { GalleryLightbox } from "./gallery-lightbox"

interface GalleryImage {
  id: string
  src: string
  alt: string
  category: string
}

interface GalleryFilterProps {
  images: GalleryImage[]
  categories: string[]
  columns?: number
}

export function GalleryFilter({ images, categories, columns = 3 }: GalleryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredImages = useMemo(() => {
    if (selectedCategory === "All") return images
    return images.filter((img) => img.category === selectedCategory)
  }, [images, selectedCategory])

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3 justify-center">
        {["All", ...categories].map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 md:px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === category
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/50"
                : "bg-card border border-border text-foreground hover:border-primary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery with smooth fade-in */}
      <div className="opacity-100 transition-opacity duration-300">
        <GalleryLightbox images={filteredImages} columns={columns} />
      </div>
    </div>
  )
}
