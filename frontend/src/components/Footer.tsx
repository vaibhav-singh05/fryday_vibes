import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  const quickLinks = [
    { name: 'Home', to: '/' },
    { name: 'Menu', to: '/menu' },
    { name: 'Reservations', to: '/reservations' },
    { name: 'About Us', to: '/about' },
    { name: 'Contact', to: '/contact' },
  ]

  const contactInfo = [
    { icon: '📍', text: 'Sukrauli, Kushinagar, India' },
    { icon: '📧', text: 'frydayvibesofficial@gmail.com', href: 'mailto:frydayvibesofficial@gmail.com' },
    { icon: '📞', text: '+91 9839388192', href: 'tel:+919839388192' },
    { icon: '🕒', text: 'Daily: 11:00 AM to 10:00 PM' },
  ]

  const socialLinks = [
    { name: 'Facebook', icon: '📘', url: 'https://facebook.com/' },
    { name: 'Instagram', icon: '📷', url: 'https://instagram.com/frydayvibes_official' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/' },
    { name: 'YouTube', icon: '📺', url: 'https://youtube.com/' },
  ]

  return (
    <footer className="relative mt-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 bg-[url('/assets/images/footer-bg.jpg')] bg-cover bg-center opacity-5" />
      
      <div className="relative z-10 px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 shadow-lg" />
              <span className="text-2xl font-bold tracking-wide">FryDay Vibes</span>
            </div>
            <p className="text-slate-300 leading-relaxed mb-6">
              Bringing you the authentic taste of traditional cuisine with a modern twist. 
              Every dish tells a story of passion, tradition, and excellence.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-brand-600 flex items-center justify-center transition-all duration-200 hover:scale-110"
                  aria-label={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-brand-400 transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Contact Info</h3>
            <ul className="space-y-4">
              {contactInfo.map((contact, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{contact.icon}</span>
                  {contact.href ? (
                    <a
                      href={contact.href}
                      className="text-slate-300 text-sm leading-relaxed hover:text-brand-400 transition-colors"
                    >
                      {contact.text}
                    </a>
                  ) : (
                    <span className="text-slate-300 text-sm leading-relaxed">{contact.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Stay Updated</h3>
            <p className="text-slate-300 text-sm mb-4">
              Subscribe to our newsletter for special offers and updates.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all duration-200"
              />
              <button
                type="submit"
                className="w-full btn-primary bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-slate-400 text-sm">
                © {currentYear} FryDay Vibes. All rights reserved.
              </p>
            </div>

            {/* Additional Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-slate-400 hover:text-brand-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-slate-400 hover:text-brand-400 transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-slate-400 hover:text-brand-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-brand-600 hover:bg-brand-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 z-50"
        aria-label="Back to top"
      >
        <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  )
}


