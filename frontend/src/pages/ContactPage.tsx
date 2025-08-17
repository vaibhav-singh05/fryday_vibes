import { FormEvent, useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setSuccess(null)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess('Thank you for your message! We will get back to you soon.')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (error) {
      setError('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Us',
      details: ['Sukrauli, Kushinagar, India']
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['+91 9839388192']
    },
    {
      icon: '📧',
      title: 'Email Us',
      details: ['frydayvibesofficial@gmail.com']
    },
    {
      icon: '🕒',
      title: 'Opening Hours',
      details: ['Monday - Sunday', '11:00 AM - 10:00 PM']
    }
  ]

  const subjects = [
    'General Inquiry',
    'Reservation Request',
    'Feedback & Suggestions',
    'Catering Services',
    'Partnership Opportunities',
    'Other'
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-16">
      {/* Header */}
      <div className="px-6 space-y-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="section-title">Get in Touch</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Have a question, feedback, or want to make a reservation? 
            We'd love to hear from you. Reach out to us through any of the channels below.
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {contactInfo.map((info, index) => (
          <div key={index} className="card text-center group hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
              {info.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">{info.title}</h3>
            <div className="space-y-2">
              {info.details.map((detail, detailIndex) => (
                <p key={detailIndex} className="text-slate-600">{detail}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Map and Contact Form */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Map */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800">Find Us</h2>
          <div className="card p-0 overflow-hidden">
            <div className="h-80 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-slate-600">Interactive Map Coming Soon</p>
                <p className="text-sm text-slate-500 mt-2">Sukrauli, Kushinagar, India</p>
              </div>
            </div>
          </div>
          
          {/* Additional Info */}
          <div className="card bg-gradient-to-br from-brand-50 to-accent-50 border-brand-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Getting Here</h3>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>Located in the heart of Sukrauli, easily accessible from main roads</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Ample parking space available</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Open daily for lunch and dinner</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800">Send us a Message</h2>
          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="input-field"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="input-field"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Phone and Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="input-field"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="input-field"
                    value={formData.subject}
                    onChange={handleInputChange}
                  >
                    <option value="">Select a subject</option>
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="input-field resize-none"
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={handleInputChange}
                />
              </div>

              {/* Success and Error Messages */}
              {success && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-green-700">{success}</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn-primary w-full py-3 text-base"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Sending Message...
                  </div>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-white rounded-3xl">
        <div className="text-center mb-16">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Quick answers to common questions
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="card">
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Do you accept reservations?</h3>
            <p className="text-slate-600">
              Yes! We highly recommend making reservations, especially during peak hours and weekends. 
              You can book online or call us directly.
            </p>
          </div>
          
          <div className="card">
            <h3 className="text-lg font-semibold text-slate-800 mb-3">What are your operating hours?</h3>
            <p className="text-slate-600">
              We're open daily from 11:00 AM to 10:00 PM, serving both lunch and dinner. 
              Our kitchen closes at 9:30 PM for last orders.
            </p>
          </div>
          
          <div className="card">
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Do you offer catering services?</h3>
            <p className="text-slate-600">
              Yes! We provide catering for events, parties, and corporate functions. 
              Contact us for custom menus and pricing.
            </p>
          </div>
          
          <div className="card">
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Is parking available?</h3>
            <p className="text-slate-600">
              Yes, we have ample parking space available for our customers. 
              Parking is free and secure.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
