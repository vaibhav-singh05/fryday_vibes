import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useState } from 'react'

export default function Header() {
  const location = useLocation()
  const { isAuthenticated, logout } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  const linkCls = (to: string) =>
    `px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover:bg-slate-100 ${
      location.pathname === to 
        ? 'text-brand-700 bg-brand-50 border border-brand-200' 
        : 'text-slate-600 hover:text-slate-900'
    }`

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 animate-pulse-glow" />
          <span className="text-xl font-bold tracking-wide gradient-text">FryDay Vibes</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 lg:flex">
          <Link to="/" className={linkCls('/')}>Home</Link>
          <Link to="/menu" className={linkCls('/menu')}>Menu</Link>
          <Link to="/about" className={linkCls('/about')}>About</Link>
          <Link to="/contact" className={linkCls('/contact')}>Contact</Link>
          <Link to="/reservations" className={linkCls('/reservations')}>Reservations</Link>
          {isAuthenticated && (
            <Link to="/profile" className={linkCls('/profile')}>Profile</Link>
          )}
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="btn-outline">Login</Link>
              <Link to="/register" className="btn-primary">Get Started</Link>
            </>
          ) : (
            <>
              <Link to="/reservations" className="btn-primary bg-brand-600 hover:bg-brand-700 text-white">
                Book Table
              </Link>
              <button 
                onClick={logout} 
                className="btn-secondary hover:bg-red-50 hover:text-red-700 hover:border-red-200"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Toggle mobile menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md animate-fade-in-up">
          <div className="px-6 py-4 space-y-2">
            <Link 
              to="/" 
              className={`block px-4 py-3 rounded-lg transition-colors ${linkCls('/')}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/menu" 
              className={`block px-4 py-3 rounded-lg transition-colors ${linkCls('/menu')}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Menu
            </Link>
            <Link 
              to="/about" 
              className={`block px-4 py-3 rounded-lg transition-colors ${linkCls('/about')}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className={`block px-4 py-3 rounded-lg transition-colors ${linkCls('/contact')}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link 
              to="/reservations" 
              className={`block px-4 py-3 rounded-lg transition-colors ${linkCls('/reservations')}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Reservations
            </Link>
            {isAuthenticated && (
              <Link 
                to="/profile" 
                className={`block px-4 py-3 rounded-lg transition-colors ${linkCls('/profile')}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Profile
              </Link>
            )}
            
            <div className="pt-4 border-t border-slate-200 space-y-2">
              {!isAuthenticated ? (
                <>
                  <Link 
                    to="/login" 
                    className="btn-outline w-full justify-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="btn-primary w-full justify-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <>
                  <Link 
                    to="/reservations" 
                    className="btn-primary w-full justify-center bg-brand-600 hover:bg-brand-700 text-white"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Book Table
                  </Link>
                  <button 
                    onClick={() => {
                      logout()
                      setIsMobileMenuOpen(false)
                    }} 
                    className="btn-secondary w-full justify-center hover:bg-red-50 hover:text-red-700 hover:border-red-200"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}


