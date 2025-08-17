import { Link } from 'react-router-dom'

export default function PrivacyPage() {
  const sections = [
    {
      title: 'Information We Collect',
      content: `We collect information you provide directly to us, such as when you make a reservation, create an account, or contact us. This may include your name, email address, phone number, and any other information you choose to provide. We also collect information about your use of our website, including your IP address, browser type, and pages visited.`
    },
    {
      title: 'How We Use Your Information',
      content: `We use the information we collect to provide, maintain, and improve our services, process reservations, communicate with you, and ensure the security of our website. We may also use your information to send you updates about our services or promotional offers, with your consent.`
    },
    {
      title: 'Information Sharing',
      content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with service providers who assist us in operating our website and providing our services, or when required by law.`
    },
    {
      title: 'Data Security',
      content: `We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.`
    },
    {
      title: 'Cookies and Tracking',
      content: `We use cookies and similar tracking technologies to enhance your experience on our website. These technologies help us remember your preferences, analyze website traffic, and personalize content. You can control cookie settings through your browser preferences.`
    },
    {
      title: 'Your Rights',
      content: `You have the right to access, update, or delete your personal information. You may also opt out of receiving promotional communications from us. To exercise these rights, please contact us using the information provided below.`
    },
    {
      title: 'Data Retention',
      content: `We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this policy. We may retain certain information for longer periods to comply with legal obligations or resolve disputes.`
    },
    {
      title: 'Children\'s Privacy',
      content: `Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.`
    },
    {
      title: 'Changes to This Policy',
      content: `We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date. Your continued use of our services after any changes constitutes acceptance of the updated policy.`
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-6 space-y-12">
      {/* Header */}
      <div className="text-center py-16">
        <h1 className="section-title">Privacy Policy</h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Your privacy is important to us. This policy explains how we collect, use, and protect your information 
          when you use FryDay Vibes services.
        </p>
        <div className="mt-6 text-sm text-slate-500">
          Last updated: {new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Privacy Content */}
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

      {/* Data Collection Summary */}
      <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Forum, serif' }}>
          What Information We Collect
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Personal Information</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Name and contact details</li>
              <li>• Reservation preferences</li>
              <li>• Account credentials</li>
              <li>• Communication history</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Technical Information</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• IP address and location</li>
              <li>• Browser and device info</li>
              <li>• Website usage data</li>
              <li>• Cookies and analytics</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="card bg-gradient-to-br from-brand-50 to-accent-50 border-brand-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Forum, serif' }}>
          Contact Us
        </h2>
        <p className="text-slate-600 mb-6">
          If you have any questions about this Privacy Policy or our data practices, please contact us:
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
          <Link to="/terms" className="btn-outline">
            Terms of Service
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
