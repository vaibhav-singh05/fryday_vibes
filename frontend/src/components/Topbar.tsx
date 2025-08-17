export default function Topbar() {
  return (
    <div className="hidden border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white text-xs text-slate-600 sm:block">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Left Side - Location & Hours */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-medium">Sukrauli, Kushinagar, India</span>
          </div>
          
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">Daily: 11:00 AM to 10:00 PM</span>
          </div>
        </div>

        {/* Right Side - Contact Info */}
        <div className="flex items-center gap-6">
          <a 
            href="tel:+919839388192" 
            className="flex items-center gap-2 hover:text-brand-600 transition-colors duration-200 group"
          >
            <svg className="w-4 h-4 text-brand-600 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="font-medium">+91 9839388192</span>
          </a>
          
          <a 
            href="mailto:frydayvibesofficial@gmail.com" 
            className="flex items-center gap-2 hover:text-brand-600 transition-colors duration-200 group"
          >
            <svg className="w-4 h-4 text-brand-600 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="text-brand-600 font-medium">frydayvibesofficial@gmail.com</span>
          </a>

          {/* Special Offer Badge */}
          <div className="flex items-center gap-2 bg-gradient-to-r from-brand-500 to-accent-500 text-white px-3 py-1.5 rounded-full text-xs font-medium shadow-sm">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            Special Offers Available
          </div>
        </div>
      </div>
    </div>
  )
}


