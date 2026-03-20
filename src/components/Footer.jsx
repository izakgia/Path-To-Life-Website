import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M12 4 L12 20 M6 10 L18 10" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-tight">Path To Life</span>
                <span className="text-accent text-xs tracking-wider uppercase">Ministry</span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              A welcoming Christian community dedicated to sharing God's love, 
              building faith, and walking together on the path to eternal life.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-accent">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/about" className="text-white/70 hover:text-accent transition-colors text-sm">About Us</Link>
              <Link to="/events" className="text-white/70 hover:text-accent transition-colors text-sm">Events</Link>
              <Link to="/sermons" className="text-white/70 hover:text-accent transition-colors text-sm">Sermons</Link>
              <Link to="/prayer-requests" className="text-white/70 hover:text-accent transition-colors text-sm">Prayer Requests</Link>
              <Link to="/give" className="text-white/70 hover:text-accent transition-colors text-sm">Give</Link>
              <Link to="/contact" className="text-white/70 hover:text-accent transition-colors text-sm">Contact</Link>
            </nav>
          </div>

          {/* Service Times */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-accent">Service Times</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium text-sm">Sunday Worship</p>
                  <p className="text-white/70 text-sm">10:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium text-sm">Wednesday Bible Study</p>
                  <p className="text-white/70 text-sm">7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-accent">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <p className="text-white/70 text-sm">
                  123 Faith Avenue<br />
                  Your City, ST 12345
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="tel:+1234567890" className="text-white/70 hover:text-accent transition-colors text-sm">
                  (123) 456-7890
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="mailto:info@pathtolife.church" className="text-white/70 hover:text-accent transition-colors text-sm">
                  info@pathtolife.church
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            &copy; {currentYear} Path To Life Ministry. All rights reserved.
          </p>
          <p className="text-white/60 text-sm">
            Walking together on the path to eternal life.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
