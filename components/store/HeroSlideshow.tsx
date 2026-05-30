'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const slides = [
  {
    src: '/images/slide1.png',
    headline: 'Elevate Your\nBathroom',
    sub: 'Premium shower systems & accessories for the discerning home.',
    cta: { label: 'Shop Shower Systems', href: '/shop?category=shower' },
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
    headline: 'Nairobi\'s\nPremium Hardware',
    sub: 'Visit our showroom at Familia Business Center or shop online.',
    cta: { label: 'Shop All Products', href: '/shop' },
  },
]

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0)
  const [transitioning, setTransitioning] = useState(false)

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

  const slide = slides[current]

  return (
    <section className="relative w-full overflow-hidden" style={{ height: 'min(100svh, 900px)', minHeight: '560px' }}>
      {/* Background image */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${transitioning ? 'opacity-0' : 'opacity-100'}`}>
        <Image
          src={slide.src}
          alt={slide.headline}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-5 md:px-8 flex flex-col justify-center pb-20 md:pb-0">
        <div className={`max-w-2xl transition-all duration-700 ${transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <p className="text-green text-[10px] md:text-xs font-semibold tracking-[0.3em] md:tracking-[0.4em] uppercase mb-3 md:mb-5">
            Homefixups Hardware — Nairobi
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight whitespace-pre-line">
            {slide.headline}
          </h1>
          <p className="text-white/70 mt-3 md:mt-5 text-sm md:text-lg leading-relaxed max-w-lg">
            {slide.sub}
          </p>
          <div className="mt-6 md:mt-8 flex flex-wrap gap-3">
            <Link href={slide.cta.href} className="btn-primary text-sm md:text-base px-5 md:px-8 py-3 md:py-4">
              {slide.cta.label} <FiArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </Link>
            <Link href="/shop" className="btn-outline text-sm md:text-base px-5 md:px-8 py-3 md:py-4">
              View All
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 glass rounded-full flex items-center justify-center text-white hover:border-green hover:text-green transition-colors z-10">
        <FiChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 glass rounded-full flex items-center justify-center text-white hover:border-green hover:text-green transition-colors z-10">
        <FiChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {slides.map((_, i) => (
          <button key={i} onClick={() => go(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current ? 'w-8 h-2 bg-green' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-8 text-xs text-white/40 font-mono">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  )
}
