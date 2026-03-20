import { Heart, CreditCard, Building, Repeat, Gift, BookOpen, ExternalLink } from 'lucide-react'

function Give() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Give</p>
            <h1 className="text-4xl md:text-5xl text-white mb-6">
              Generosity Changes Lives
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Your generosity makes a difference. Every gift supports our mission to share 
              God's love, build community, and serve others. Thank you for partnering with 
              us in this important work.
            </p>
          </div>
        </div>
      </section>

      {/* Scripture Section */}
      <section className="bg-accent py-8">
        <div className="container-custom px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">2 Corinthians 9:7</span>
          </div>
          <p className="text-primary/90 font-serif text-lg italic max-w-2xl mx-auto">
            "Each of you should give what you have decided in your heart to give, not 
            reluctantly or under compulsion, for God loves a cheerful giver."
          </p>
        </div>
      </section>

      {/* Giving Options */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl text-primary mb-6">Ways to Give</h2>
            <p className="text-muted-foreground text-lg">
              We offer several convenient ways to give. Choose the option that works best for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Online Giving */}
            <div className="bg-muted rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl text-primary font-serif mb-3">Online Giving</h3>
              <p className="text-muted-foreground mb-6">
                Give securely online using your credit card, debit card, or bank account.
              </p>
              <a
                href="YOUR_GIVING_PLATFORM_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
              >
                Give Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
              <p className="text-muted-foreground/60 text-xs mt-3">
                Replace with your giving platform URL (Tithe.ly, Pushpay, etc.)
              </p>
            </div>

            {/* Recurring Giving */}
            <div className="bg-muted rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Repeat className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl text-primary font-serif mb-3">Recurring Giving</h3>
              <p className="text-muted-foreground mb-6">
                Set up automatic recurring gifts to support our ministry consistently.
              </p>
              <a
                href="YOUR_RECURRING_GIVING_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-center"
              >
                Set Up Recurring
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
              <p className="text-muted-foreground/60 text-xs mt-3">
                Replace with your recurring giving setup URL
              </p>
            </div>

            {/* In-Person */}
            <div className="bg-muted rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl text-primary font-serif mb-3">In-Person Giving</h3>
              <p className="text-muted-foreground mb-6">
                Give during our Sunday worship service or drop off your gift at the church office.
              </p>
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Service Times:</p>
                <p>Sunday at 10:00 AM</p>
                <p className="mt-2 font-medium text-foreground">Office Hours:</p>
                <p>Mon-Fri, 9 AM - 5 PM</p>
              </div>
            </div>
          </div>

          {/* Mail-in Giving */}
          <div className="bg-primary rounded-xl p-8 max-w-2xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Gift className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h3 className="text-xl text-white font-serif mb-2">Give by Mail</h3>
                <p className="text-white/70 text-sm mb-3">
                  Send your check or money order to:
                </p>
                <p className="text-white text-sm">
                  Path To Life Ministry<br />
                  123 Faith Avenue<br />
                  Your City, ST 12345
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where Your Gift Goes */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl text-primary mb-6">Where Your Gift Goes</h2>
            <p className="text-muted-foreground text-lg">
              Your generous contributions support our mission in many ways. Here's how 
              your gifts make a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Worship & Ministry',
                percentage: '40%',
                description: 'Sunday services, music ministry, and spiritual growth programs.',
              },
              {
                title: 'Community Outreach',
                percentage: '25%',
                description: 'Local missions, food pantry, and community service initiatives.',
              },
              {
                title: 'Facilities',
                percentage: '20%',
                description: 'Building maintenance, utilities, and creating welcoming spaces.',
              },
              {
                title: 'Staff & Operations',
                percentage: '15%',
                description: 'Supporting our team who serve the congregation and community.',
              },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-3xl text-accent font-bold mb-2">{item.percentage}</div>
                <h3 className="text-lg text-primary font-serif mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Giving */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl text-primary mb-6">Special Giving Opportunities</h2>
            <p className="text-muted-foreground text-lg">
              Beyond regular tithes and offerings, you can contribute to specific causes 
              and initiatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'Missions Fund',
                description: 'Support local and global mission efforts to spread the Gospel.',
              },
              {
                title: 'Benevolence Fund',
                description: 'Help families in our community facing financial hardship.',
              },
              {
                title: 'Building Fund',
                description: 'Contribute to future facility improvements and expansion.',
              },
            ].map((fund, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg text-primary font-serif mb-2">{fund.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{fund.description}</p>
                <a
                  href="YOUR_SPECIAL_GIVING_LINK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent font-medium text-sm hover:text-accent-dark transition-colors"
                >
                  Contribute to this fund
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tax Information */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="w-12 h-12 text-accent mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl text-white mb-6">Thank You for Your Generosity</h2>
            <p className="text-white/70 text-lg mb-6">
              Path To Life Ministry is a registered 501(c)(3) nonprofit organization. 
              All donations are tax-deductible to the extent allowed by law. You will 
              receive a giving statement for your records.
            </p>
            <p className="text-white/50 text-sm">
              Questions about giving? Contact us at{' '}
              <a href="mailto:giving@pathtolife.church" className="text-accent hover:text-accent-light transition-colors">
                giving@pathtolife.church
              </a>
              {' '}or call (123) 456-7890.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Give
