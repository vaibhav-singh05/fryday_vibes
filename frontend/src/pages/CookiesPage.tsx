import { Link } from 'react-router-dom'

export default function CookiesPage() {
  const cookieTypes = [
    {
      name: 'Essential Cookies',
      description: 'These cookies are necessary for the website to function properly. They enable basic functions like page navigation and access to secure areas of the website.',
      examples: ['Authentication cookies', 'Session management', 'Security features'],
      necessary: true
    },
    {
      name: 'Analytics Cookies',
      description: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.',
      examples: ['Page views', 'User behavior', 'Performance metrics'],
      necessary: false
    },
    {
      name: 'Functional Cookies',
      description: 'These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.',
      examples: ['Language preferences', 'Theme settings', 'Form data'],
      necessary: false
    },
    {
      name: 'Marketing Cookies',
      description: 'These cookies are used to track visitors across websites to display relevant and engaging advertisements.',
      examples: ['Social media integration', 'Advertising networks', 'Remarketing'],
      necessary: false
    }
  ]

  const cookieManagement = [
    {
      title: 'Browser Settings',
      description: 'You can control and manage cookies through your browser settings. Most browsers allow you to block or delete cookies.',
      action: 'Check your browser\'s help section for instructions'
    },
    {
      title: 'Third-Party Opt-Out',
      description: 'For third-party cookies, you can opt out through the respective service providers\' websites.',
      action: 'Visit the service provider\'s privacy settings'
    },
    {
      title: 'Cookie Consent',
      description: 'We provide a cookie consent banner that allows you to choose which types of cookies to accept.',
      action: 'Use the cookie settings in our footer'
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-6 space-y-12">
      {/* Header */}
      <div className="text-center py-16">
        <h1 className="section-title">Cookie Policy</h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          This policy explains how FryDay Vibes uses cookies and similar technologies to enhance your experience 
          on our website and how you can control them.
        </p>
        <div className="mt-6 text-sm text-slate-500">
          Last updated: {new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* What Are Cookies */}
      <div className="card">
        <h2 className="text-2xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Forum, serif' }}>
          What Are Cookies?
        </h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Cookies are small text files that are stored on your device when you visit our website. They help us 
          provide you with a better experience by remembering your preferences, analyzing how you use our site, 
          and personalizing content.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Cookies can be either "session cookies" (which are deleted when you close your browser) or "persistent cookies" 
          (which remain on your device for a set period of time).
        </p>
      </div>

      {/* Types of Cookies */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800 text-center" style={{ fontFamily: 'Forum, serif' }}>
          Types of Cookies We Use
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cookieTypes.map((cookie, index) => (
            <div key={index} className="card group hover:shadow-lg transition-all duration-300">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-slate-800">{cookie.name}</h3>
                {cookie.necessary && (
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                    Necessary
                  </span>
                )}
              </div>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                {cookie.description}
              </p>
              <div>
                <h4 className="text-sm font-medium text-slate-700 mb-2">Examples:</h4>
                <ul className="space-y-1 text-xs text-slate-600">
                  {cookie.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="flex items-center">
                      <span className="w-1.5 h-1.5 bg-brand-400 rounded-full mr-2"></span>
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How We Use Cookies */}
      <div className="card bg-gradient-to-br from-slate-50 to-white">
        <h2 className="text-2xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Forum, serif' }}>
          How We Use Cookies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Website Functionality</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Remember your login status</li>
              <li>• Store your preferences</li>
              <li>• Enable shopping cart features</li>
              <li>• Provide secure access to your account</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Analytics & Improvement</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Understand how visitors use our site</li>
              <li>• Identify and fix technical issues</li>
              <li>• Improve website performance</li>
              <li>• Optimize user experience</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Cookie Management */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800 text-center" style={{ fontFamily: 'Forum, serif' }}>
          Managing Your Cookie Preferences
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cookieManagement.map((method, index) => (
            <div key={index} className="card text-center group hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-2xl text-white group-hover:scale-110 transition-transform duration-300">
                {index === 0 ? '⚙️' : index === 1 ? '🔗' : '✅'}
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">{method.title}</h3>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                {method.description}
              </p>
              <div className="text-xs text-brand-600 font-medium">
                {method.action}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Specific Cookies */}
      <div className="card">
        <h2 className="text-2xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Forum, serif' }}>
          Specific Cookies We Use
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 font-semibold text-slate-700">Cookie Name</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700">Purpose</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700">Duration</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-3 px-4 font-mono text-xs bg-slate-50">sessionid</td>
                <td className="py-3 px-4">Maintains your session</td>
                <td className="py-3 px-4">Session</td>
                <td className="py-3 px-4"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Essential</span></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-xs bg-slate-50">csrftoken</td>
                <td className="py-3 px-4">Security protection</td>
                <td className="py-3 px-4">Session</td>
                <td className="py-3 px-4"><span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Essential</span></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-xs bg-slate-50">_ga</td>
                <td className="py-3 px-4">Analytics tracking</td>
                <td className="py-3 px-4">2 years</td>
                <td className="py-3 px-4"><span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Analytics</span></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-xs bg-slate-50">preferences</td>
                <td className="py-3 px-4">User preferences</td>
                <td className="py-3 px-4">1 year</td>
                <td className="py-3 px-4"><span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">Functional</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Third-Party Cookies */}
      <div className="card bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Forum, serif' }}>
          Third-Party Cookies
        </h2>
        <p className="text-slate-600 mb-4">
          Some cookies on our website are set by third-party services that we use to enhance functionality:
        </p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>• <strong>Google Analytics:</strong> Website analytics and performance monitoring</li>
          <li>• <strong>Social Media:</strong> Integration with social media platforms</li>
          <li>• <strong>Payment Processors:</strong> Secure payment processing</li>
          <li>• <strong>Content Delivery:</strong> Faster website loading and content delivery</li>
        </ul>
        <p className="text-slate-600 mt-4 text-sm">
          These third parties have their own privacy policies and cookie practices. We recommend reviewing their policies 
          for more information.
        </p>
      </div>

      {/* Updates and Contact */}
      <div className="card bg-gradient-to-br from-brand-50 to-accent-50 border-brand-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Forum, serif' }}>
          Updates and Questions
        </h2>
        <p className="text-slate-600 mb-6">
          We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, 
          legal, or regulatory reasons. If you have any questions about our use of cookies, please contact us:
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
        </div>
      </div>

      {/* Related Links */}
      <div className="text-center py-8">
        <h3 className="text-xl font-semibold text-slate-800 mb-6">Related Information</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/privacy" className="btn-outline">
            Privacy Policy
          </Link>
          <Link to="/terms" className="btn-outline">
            Terms of Service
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
