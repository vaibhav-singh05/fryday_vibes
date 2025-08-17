import { Link } from 'react-router-dom'

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Chef Rajesh Kumar',
      role: 'Head Chef',
      description: 'With over 15 years of experience in traditional Indian cuisine, Chef Rajesh brings authentic flavors to every dish.',
      image: '/assets/images/chef-1.jpg'
    },
    {
      name: 'Priya Sharma',
      role: 'Restaurant Manager',
      description: 'Ensuring every guest receives exceptional service and a memorable dining experience.',
      image: '/assets/images/manager-1.jpg'
    },
    {
      name: 'Amit Patel',
      role: 'Sous Chef',
      description: 'Specializing in regional specialties and modern interpretations of classic dishes.',
      image: '/assets/images/chef-2.jpg'
    }
  ]

  const milestones = [
    { year: '2019', title: 'Restaurant Founded', description: 'FryDay Vibes opened its doors with a vision to serve authentic Indian cuisine.' },
    { year: '2020', title: 'Community Recognition', description: 'Became a favorite among locals for our traditional recipes and warm hospitality.' },
    { year: '2021', title: 'Menu Expansion', description: 'Introduced new regional specialties and seasonal dishes.' },
    { year: '2022', title: 'Quality Certification', description: 'Received food safety and hygiene excellence awards.' },
    { year: '2023', title: 'Growing Family', description: 'Served over 10,000 happy customers and counting.' }
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-16">
      {/* Hero Section */}
      <div className="px-6 space-y-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="section-title">Our Story</h1>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
            FryDay Vibes is more than just a restaurant - it's a celebration of India's rich culinary heritage, 
            where every dish tells a story of tradition, passion, and love for authentic flavors.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Forum, serif' }}>
            Our Mission
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            To preserve and celebrate the authentic flavors of Indian cuisine while creating a warm, 
            welcoming atmosphere where families and friends can gather to enjoy delicious food and create lasting memories.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            We believe that great food has the power to bring people together, and every meal should be 
            an experience that nourishes both the body and the soul.
          </p>
        </div>
        <div className="relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="/assets/images/about-banner.jpg" 
              alt="FryDay Vibes Restaurant Interior" 
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-brand-400 to-brand-600 rounded-full opacity-20"></div>
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full opacity-20"></div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-white rounded-3xl">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Values</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            These core principles guide everything we do at FryDay Vibes
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <span className="text-3xl">🌱</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Authenticity</h3>
            <p className="text-slate-600">
              We stay true to traditional recipes and cooking methods, ensuring every dish 
              carries the authentic taste of India.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
              <span className="text-3xl">❤️</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Passion</h3>
            <p className="text-slate-600">
              Every dish is prepared with love and dedication, reflecting our passion for 
              creating exceptional culinary experiences.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
              <span className="text-3xl">🤝</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Community</h3>
            <p className="text-slate-600">
              We're proud to be part of our local community, serving not just food but 
              creating a space for connection and celebration.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section>
        <div className="text-center mb-16">
          <h2 className="section-title">Our Journey</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            From humble beginnings to becoming a beloved local restaurant
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-200 via-brand-400 to-brand-200 transform -translate-x-1/2"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Content */}
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                    <div className="text-2xl font-bold text-brand-600 mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{milestone.title}</h3>
                    <p className="text-slate-600">{milestone.description}</p>
                  </div>
                </div>
                
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-brand-600 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gradient-to-br from-brand-50 to-accent-50 rounded-3xl">
        <div className="text-center mb-16">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            The passionate individuals behind every delicious meal
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="bg-white rounded-2xl p-6 shadow-lg text-center group hover:shadow-xl transition-all duration-300">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.nextElementSibling!.style.display = 'flex'
                  }}
                />
                <span className="text-3xl text-slate-600" style={{ display: 'none' }}>👨‍🍳</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{member.name}</h3>
              <div className="text-brand-600 font-medium mb-3">{member.role}</div>
              <p className="text-slate-600 text-sm leading-relaxed">{member.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl">
        <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Forum, serif' }}>
          Experience Our Story
        </h2>
        <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
          Come taste the tradition, feel the passion, and be part of our growing family. 
          Book your table today and discover why FryDay Vibes is more than just a restaurant.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/menu" className="btn-primary text-lg px-10 py-4 group">
            <span>View Our Menu</span>
            <svg className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link to="/reservations" className="btn-primary text-lg px-10 py-4 group bg-white text-slate-800 hover:bg-slate-100 border-2 border-white hover:border-slate-200">
            <span>Book a Table</span>
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}
