import { Link } from 'react-router-dom'

export default function TermsPage() {
  const sections = [
    {
      title: 'Acceptance of Terms',
      content: `By accessing and using FryDay Vibes website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.`
    },
    {
      title: 'Use License',
      content: `Permission is granted to temporarily download one copy of the materials (information or software) on FryDay Vibes website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not: modify or copy the materials; use the materials for any commercial purpose, or for any public display (commercial or non-commercial); attempt to decompile or reverse engineer any software contained on FryDay Vibes website; remove any copyright or other proprietary notations from the materials; or transfer the materials to another person or "mirror" the materials on any other server.`
    },
    {
      title: 'Reservation and Booking Terms',
      content: `All reservations are subject to availability and confirmation. We reserve the right to modify or cancel reservations due to unforeseen circumstances. Cancellations must be made at least 24 hours in advance. No-shows may result in a cancellation fee.`
    },
    {
      title: 'Payment Terms',
      content: `Payment is due at the time of service unless otherwise arranged. We accept cash, credit cards, and digital payments. Prices are subject to change without notice. All prices include applicable taxes unless otherwise stated.`
    },
    {
      title: 'Privacy and Data Protection',
      content: `Your privacy is important to us. We collect and use your information in accordance with our Privacy Policy. By using our services, you consent to the collection and use of your information as described in our Privacy Policy.`
    },
    {
      title: 'Food Safety and Allergies',
      content: `While we take every precaution to ensure food safety, we cannot guarantee that our food is free from allergens. Please inform our staff of any food allergies or dietary restrictions. We are not liable for any allergic reactions.`
    },
    {
      title: 'Limitation of Liability',
      content: `FryDay Vibes shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses.`
    },
    {
      title: 'Modifications to Terms',
      content: `We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services after any changes constitutes acceptance of the new terms.`
    },
    {
      title: 'Governing Law',
      content: `These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts in Kushinagar, Uttar Pradesh.`
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-6 space-y-12">
      {/* Header */}
      <div className="text-center py-16">
        <h1 className="section-title">Terms of Service</h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Please read these terms carefully before using our services. 
          By using FryDay Vibes, you agree to these terms and conditions.
        </p>
        <div className="mt-6 text-sm text-slate-500">
          Last updated: {new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Terms Content */}
      <div className="space-y-8">
        {sections.map((section, index) => (
          <div key={index} className="card">
            <h2 className="text-2xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Forum, serif' }}>
              {section.title}
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      {/* Additional Information */}
      <div className="card bg-gradient-to-br from-brand-50 to-accent-50 border-brand-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Forum, serif' }}>
          Contact Information
        </h2>
        <p className="text-slate-600 mb-6">
          If you have any questions about these Terms of Service, please contact us:
        </p>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="text-brand-600 font-medium">frydayvibesofficial@gmail.com</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+91 9839388192</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span>Sukrauli, Kushinagar, India</span>
          </div>
        </div>
      </div>

      {/* Related Links */}
      <div className="text-center py-8">
        <h3 className="text-xl font-semibold text-slate-800 mb-6">Related Information</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/privacy" className="btn-outline">
            Privacy Policy
          </Link>
          <Link to="/cookies" className="btn-outline">
            Cookie Policy
          </Link>
          <Link to="/contact" className="btn-outline">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Back to Home */}
      <div className="text-center py-8">
        <Link to="/" className="btn-primary">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>
      </div>
    </div>
  )
}
