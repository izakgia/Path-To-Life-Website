import { useState } from 'react'
import { Heart, Send, Shield, Users, BookOpen } from 'lucide-react'

function PrayerRequests() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    requestType: 'personal',
    prayerRequest: '',
    isPrivate: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // TODO: Replace with actual form submission
    // Example: Submit to Formspree, Netlify Forms, or your backend
    // const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // })
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({
      name: '',
      email: '',
      requestType: 'personal',
      prayerRequest: '',
      isPrivate: false,
    })
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Prayer Requests</p>
            <h1 className="text-4xl md:text-5xl text-white mb-6">
              We're Here to Pray With You
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Share your prayer requests with our caring community. Whether you're facing 
              challenges, celebrating victories, or seeking guidance, we believe in the 
              power of prayer and want to lift you up.
            </p>
          </div>
        </div>
      </section>

      {/* Scripture Section */}
      <section className="bg-accent py-8">
        <div className="container-custom px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">James 5:16</span>
          </div>
          <p className="text-primary/90 font-serif text-lg italic max-w-2xl mx-auto">
            "Therefore confess your sins to each other and pray for each other so that 
            you may be healed. The prayer of a righteous person is powerful and effective."
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl text-primary font-serif mb-6">Submit a Prayer Request</h2>
              
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl text-green-800 font-serif mb-2">Thank You for Sharing</h3>
                  <p className="text-green-700">
                    Your prayer request has been received. Our prayer team will be lifting 
                    you up in prayer. God bless you.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-green-600 font-medium hover:text-green-700 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="requestType" className="block text-sm font-medium text-foreground mb-2">
                      Request Type
                    </label>
                    <select
                      id="requestType"
                      name="requestType"
                      value={formData.requestType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    >
                      <option value="personal">Personal</option>
                      <option value="family">Family</option>
                      <option value="health">Health</option>
                      <option value="financial">Financial</option>
                      <option value="relationship">Relationship</option>
                      <option value="guidance">Guidance/Direction</option>
                      <option value="praise">Praise Report</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="prayerRequest" className="block text-sm font-medium text-foreground mb-2">
                      Your Prayer Request
                    </label>
                    <textarea
                      id="prayerRequest"
                      name="prayerRequest"
                      value={formData.prayerRequest}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                      placeholder="Share your prayer request here. Be as specific as you'd like..."
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="isPrivate"
                      name="isPrivate"
                      checked={formData.isPrivate}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
                    />
                    <label htmlFor="isPrivate" className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Keep this request private</span>
                      <br />
                      Only pastoral staff will see this request. Otherwise, it may be shared 
                      with our prayer team.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      'Submitting...'
                    ) : (
                      <>
                        Submit Prayer Request
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-muted-foreground">
                    Note: Replace the form submission with your preferred service (Formspree, 
                    Netlify Forms, etc.) by updating YOUR_FORM_ID in the code.
                  </p>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-muted rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg text-primary font-serif">Your Privacy Matters</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  We treat all prayer requests with the utmost confidentiality and respect. 
                  Your information is never shared outside our prayer ministry without your 
                  explicit permission.
                </p>
              </div>

              <div className="bg-muted rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg text-primary font-serif">Prayer Team</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Our dedicated prayer team meets weekly to pray over all requests. 
                  You're not alone in your journey—our community stands with you in prayer.
                </p>
              </div>

              <div className="bg-primary rounded-xl p-6">
                <h3 className="text-lg text-white font-serif mb-3">Need Immediate Support?</h3>
                <p className="text-white/70 text-sm mb-4">
                  If you're facing an urgent situation or crisis, please reach out directly 
                  to our pastoral care team.
                </p>
                <a
                  href="tel:+1234567890"
                  className="inline-flex items-center text-accent text-sm font-medium hover:text-accent-light transition-colors"
                >
                  Call (123) 456-7890
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PrayerRequests
