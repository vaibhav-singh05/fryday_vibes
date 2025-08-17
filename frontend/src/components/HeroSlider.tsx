import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function HeroSlider() {
  const slides = useMemo(
    () => [
      { 
        imageUrl: '/assets/images/hero-slider-1.jpg', 
        subtitle: 'Traditional & Hygienic', 
        title: 'For the love of delicious food',
        description: 'Come with family & feel the joy of mouthwatering food'
      },
      { 
        imageUrl: '/assets/images/hero-slider-2.jpg', 
        subtitle: 'Delightful experience', 
        title: 'Flavors Inspired by the Seasons',
        description: 'Every dish tells a story of tradition and innovation'
      },
      { 
        imageUrl: '/assets/images/hero-slider-3.jpg', 
        subtitle: 'Amazing & Delicious', 
        title: 'Where every flavor tells a story',
        description: 'Experience culinary excellence in every bite'
      },
    ],
    []
  )

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % slides.length)
    }, 5000) // Change image every 5 seconds
    return () => clearInterval(id)
  }, [])

  const active = slides[currentIndex]

  return (
    <section className="relative mb-0 overflow-hidden">
      <div className="relative w-full">
        <div
          className="relative h-[80vh] md:h-[90vh] bg-cover bg-center transition-all duration-700 ease-out"
          style={{ 
            backgroundImage: `url(${active.imageUrl})`,
            backgroundColor: '#1f2937' // Fallback color if image fails to load
          }}
        >
          {/* Overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/60" />
          
          {/* Content */}
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
            <div className="max-w-6xl mx-auto">
              <p className="text-sm uppercase tracking-[0.35em] text-white/90 md:text-base font-medium">
                {active.subtitle}
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl lg:text-7xl"
                   style={{ fontFamily: 'Forum, serif' }}>
                {active.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg text-white/90 md:text-xl leading-relaxed mx-auto">
                {active.description}
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/menu" className="btn-primary text-base px-8 py-4 group">
                  <span>View Our Menu</span>
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link to="/reservations" className="btn-primary text-base px-8 py-4 group bg-white text-slate-800 hover:bg-slate-100 border-2 border-white hover:border-slate-200">
                  <span>Book a Table</span>
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>


        </div>
      </div>



      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}


