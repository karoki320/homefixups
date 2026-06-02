'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const slides = [
  {
    src: '/images/slide1.png',
    headline: 'Elevate Your\nBathroom',
    sub: 'Premium shower systems & accessories for the discerning home.',
    cta: { label: 'Shop Showers', href: '/shop?category=shower' },
  },
  {
    src: '/images/slide2.png',
    headline: 'Kitchen\nPerfected',
    sub: 'Designer sinks and taps that blend function with elegance.',
    cta: { label: 'Explore Kitchen', href: '/shop?category=kitchen' },
  },
  {
    src: '/images/slide3.png',
    headline: 'Luxury\nTaps & Mixers',
    sub: 'Precision-engineered mixers with timeless finishes.',
    cta: { label: 'View Taps', href: '/shop?category=taps' },
  },
  {
    src: '/images/slide4.png',
    headline: 'Complete\nBathroom Sets',
    sub: 'Curated accessories to transform every detail of your space.',
    cta: { label: 'Shop Accessories', href: '/shop?category=bathroom' },
  },
  {
    src: '/images/slide5.png',
    headline: "Nairobi's\nPremium Hardware",
    sub: 'Visit our showroom at Familia Business Center or shop online.',
    cta: { label: 'All Products', href: '/shop' },
  },
]

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)

  const go = useCallback((idx: number) => {
    if (transitioning) return
    setTransitioning(true)
    setTimeout(() => {
      setCurrent(idx)
      setTransitioning(false)
    }, 400)
  }, [transitioning])

  const next = useCallback(() => go((current + 1) % slides.length), [current, go])
  const prev = useCallback(() => go((current - 1 + slides.length) % slides.length), [current, go])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    const dy = e.changedTouches[0].clientY - touchStartY.current
    // Only swipe if horizontal movement dominates
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      if (dx < 0) next(); else prev()
    }
    touchStartX.current = null
    touchStartY.current = null
  }

  const slide = slides[current]

  return (
    <section
      className="relative w-full overflow-hidden select-none"
      style={{ height: 'min(100svh, 900px)', minHeight: '520px' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background image */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${transitioning ? 'opacity-0' : 'opacity-100'}`}>
        <Image
          src={slide.src}
          alt={slide.headline}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-5 md:px-8 flex flex-col justify-center pb-24 md:pb-0">
        <div className={`max-w-2xl transition-all duration-700 ${transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <p className="text-green text-[10px] md:text-xs font-semibold tracking-[0.3em] uppercase mb-3 md:mb-5">
            Homefixups Hardware — Nairobi
          </p>
          <h1 className="font-display text-[2.4rem] leading-[1.1] sm:text-5xl md:text-7xl font-bold text-white whitespace-pre-line">
            {slide.headline}
          </h1>
          <p className="text-white/70 mt-3 md:mt-5 text-sm md:text-lg leading-relaxed max-w-lg">
            {slide.sub}
          </p>
          <div className="mt-6 md:mt-8 flex flex-wrap gap-3">
            <Link href={slide.cta.href} className="btn-primary text-sm px-5 md:px-8 py-3 md:py-4">
              {slide.cta.label} <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/shop" className="btn-outline text-sm px-5 md:px-8 py-3 md:py-4">
              View All
            </Link>
          </div>
        </div>
      </div>

      {/* Nav arrows — hidden on small phones, visible on sm+ */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 glass rounded-full items-center justify-center text-white hover:border-green hover:text-green transition-colors z-10"
      >
        <FiChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 glass rounded-full items-center justify-center text-white hover:border-green hover:text-green transition-colors z-10"
      >
        <FiChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Slide ${i + 1}`}
            style={{ minHeight: '24px', minWidth: '24px' }}
            className="flex items-center justify-center"
          >
            <span className={`block transition-all duration-300 rounded-full ${
              i === current ? 'w-8 h-2 bg-green' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`} />
          </button>
        ))}
      </div>

      {/* Slide counter — top right */}
      <div className="absolute top-4 right-4 md:top-6 md:right-8 text-xs text-white/40 font-mono z-10">
        {String(current + 1).padStart(2,'0')} / {String(slides.length).padStart(2,'0')}
      </div>
    </section>
  )
}
