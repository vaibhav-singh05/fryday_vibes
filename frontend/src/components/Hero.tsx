export default function Hero() {
  return (
    <section className="relative mb-10 overflow-hidden rounded-2xl">
      <div className="relative h-[420px] w-full bg-[url('/assets/images/hero-slider-1.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 text-center text-white">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-white/90">Traditional & Hygienic</p>
          <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">For the love of delicious food</h1>
          <p className="mt-3 max-w-2xl text-white/90">Come with family & feel the joy of mouthwatering food</p>
          <a href="/menu" className="btn-primary mt-6">View Our Menu</a>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[url('/assets/images/shape-5.png')] bg-contain bg-center opacity-10" />
    </section>
  )
}


