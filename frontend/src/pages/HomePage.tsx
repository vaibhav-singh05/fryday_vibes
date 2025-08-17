import HeroSlider from '../components/HeroSlider'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const features = [
    { 
      title: 'Hygienic Food', 
      desc: 'Quality you can taste in every bite. We maintain the highest standards of cleanliness and food safety.',
      icon: '🍽️',
      color: 'from-green-500 to-emerald-600'
    },
    { 
      title: 'Fresh Environment', 
      desc: 'Cozy place to hang with friends. Our restaurant provides a warm, welcoming atmosphere for all.',
      icon: '🏠',
      color: 'from-blue-500 to-cyan-600'
    },
    { 
      title: 'Skilled Chefs', 
      desc: 'Crafted with passion and love. Our expert chefs bring years of experience and creativity to every dish.',
      icon: '👨‍🍳',
      color: 'from-orange-500 to-red-600'
    },
  ]

  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '50+', label: 'Delicious Dishes' },
    { number: '5+', label: 'Years Experience' },
    { number: '24/7', label: 'Customer Support' },
  ]

  return (
    <>
      <HeroSlider />
      
      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="px-6">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="section-title">Why Choose FryDay Vibes?</h2>
            <p className="text-lg text-slate-600">
              We're committed to providing you with the best dining experience, from our kitchen to your table.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="card group text-center hover:shadow-xl transition-all duration-500"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-brand-600 to-brand-700 text-white">
        <div className="px-6">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Forum, serif' }}>
              Our Success in Numbers
            </h2>
            <p className="text-brand-100 text-lg">
              Trusted by hundreds of customers for quality food and service
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-brand-100 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Forum, serif' }}>
              Ready to Experience the Best?
            </h2>
            <p className="text-xl text-slate-300 mb-10">
              Join us for an unforgettable dining experience. Book your table today and discover why FryDay Vibes is the talk of the town.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/menu" className="btn-primary text-lg px-10 py-4 group">
                <span>Explore Menu</span>
                <svg className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/reservations" className="btn-primary text-lg px-10 py-4 group bg-white text-slate-800 hover:bg-slate-100 border-2 border-white hover:border-slate-200">
                <span>Book Now</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-white">
        <div className="px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="section-title">A Taste of Tradition</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                At FryDay Vibes, we believe that great food brings people together. Our journey began with a simple passion for creating delicious, authentic dishes that celebrate the rich culinary heritage of our region.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Every ingredient is carefully selected, every recipe is perfected through generations, and every meal is prepared with love and attention to detail. We invite you to be part of our family and experience the magic of traditional flavors with a modern twist.
              </p>
              <Link to="/about" className="btn-primary">
                Discover Our Story
              </Link>
            </div>
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/assets/images/about-banner.jpg" 
                  alt="FryDay Vibes Restaurant" 
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-brand-400 to-brand-600 rounded-full opacity-20"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}


