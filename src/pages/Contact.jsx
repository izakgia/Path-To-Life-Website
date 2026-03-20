import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, ExternalLink } from 'lucide-react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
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
      phone: '',
      subject: 'general',
      message: '',
    })
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Contact Us</p>
            <h1 className="text-4xl md:text-5xl text-white mb-6">
              We'd Love to Hear From You
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Whether you have questions, need prayer, or want to learn more about our 
              church, we're here to help. Reach out and let's connect.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-accent py-8">
        <div className="container-custom px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-4 text-primary">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-sm">Address</p>
                <p className="text-primary/80 text-sm">123 Faith Avenue, Your City, ST 12345</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-primary">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-sm">Phone</p>
                <a href="tel:+1234567890" className="text-primary/80 text-sm hover:text-primary transition-colors">
                  (123) 456-7890
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 text-primary">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-sm">Email</p>
                <a href="mailto:info@pathtolife.church" className="text-primary/80 text-sm hover:text-primary transition-colors">
                  info@pathtolife.church
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 text-primary">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-sm">Office Hours</p>
                <p className="text-primary/80 text-sm">Mon-Fri, 9 AM - 5 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl text-primary font-serif mb-6">Send Us a Message</h2>
              
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl text-green-800 font-serif mb-2">Message Sent!</h3>
                  <p className="text-green-700">
                    Thank you for reaching out. We'll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-green-600 font-medium hover:text-green-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Your Name *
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
                        Email Address *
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="(123) 456-7890"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="visit">Planning a Visit</option>
                        <option value="prayer">Prayer Request</option>
                        <option value="volunteer">Volunteer Opportunities</option>
                        <option value="events">Events Information</option>
                        <option value="pastoral">Pastoral Care</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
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

            {/* Map & Visit Info */}
            <div className="space-y-6">
              {/* Map Placeholder */}
              <div className="bg-muted rounded-xl overflow-hidden">
                <div className="aspect-video flex items-center justify-center bg-primary-dark">
                  <div className="text-center p-8">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-8 h-8 text-accent" />
                    </div>
                    <p className="text-white/60 text-sm">Google Map Embed</p>
                    <p className="text-white/40 text-xs mt-2">
                      Replace with your Google Maps embed code
                    </p>
                  </div>
                </div>
              </div>

              {/* Visit Info */}
              <div className="bg-muted rounded-xl p-6">
                <h3 className="text-lg text-primary font-serif mb-4">Plan Your Visit</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-medium text-foreground text-sm">Sunday Worship</p>
                    <p className="text-muted-foreground text-sm">10:00 AM in the Main Sanctuary</p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Wednesday Bible Study</p>
                    <p className="text-muted-foreground text-sm">7:00 PM in the Fellowship Hall</p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">What to Expect</p>
                    <p className="text-muted-foreground text-sm">
                      Come as you are! Our services typically last about an hour and include 
                      contemporary and traditional worship, prayer, and a message from God's Word.
                    </p>
                  </div>
                </div>
              </div>

              {/* Calendly Link */}
              <div className="bg-primary rounded-xl p-6">
                <h3 className="text-lg text-white font-serif mb-3">Schedule a Meeting</h3>
                <p className="text-white/70 text-sm mb-4">
                  Want to meet with a pastor or schedule a tour of our facilities? 
                  Book a time that works for you.
                </p>
                <a
                  href="YOUR_CALENDLY_LINK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-accent font-medium text-sm hover:text-accent-light transition-colors"
                >
                  Schedule Now
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
                <p className="text-white/40 text-xs mt-3">
                  Replace YOUR_CALENDLY_LINK with your Calendly URL
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="section-padding bg-muted">
        <div className="container-custom text-center">
          <h2 className="text-2xl text-primary font-serif mb-4">Stay Connected</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Follow us on social media to stay up to date with church news, events, 
            and inspirational content.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="YOUR_FACEBOOK_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary-light transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="YOUR_INSTAGRAM_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary-light transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="YOUR_YOUTUBE_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary-light transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
          <p className="text-muted-foreground/60 text-xs mt-4">
            Replace the social media URLs with your actual profiles
          </p>
        </div>
      </section>
    </div>
  )
}

export default Contact
