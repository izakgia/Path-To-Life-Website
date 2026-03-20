import { Link } from 'react-router-dom'
import { Heart, BookOpen, Users, Target, ArrowRight } from 'lucide-react'

function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">About Us</p>
            <h1 className="text-4xl md:text-5xl text-white mb-6">
              Our Story and Mission
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Path To Life Ministry was founded on the belief that everyone deserves to 
              experience God's transforming love and find their purpose in His plan.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent font-medium tracking-wider uppercase mb-4">Our Story</p>
              <h2 className="text-3xl md:text-4xl text-primary mb-6">
                A Community Built on Faith
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Path To Life Ministry began as a small group of believers who shared a vision: 
                  to create a church where everyone could find their path to a deeper relationship 
                  with God and meaningful connections with others.
                </p>
                <p>
                  Over the years, we have grown into a vibrant community united by our love for 
                  Christ and our commitment to serving one another. We believe that faith is not 
                  just a Sunday activity but a daily journey that transforms every aspect of our lives.
                </p>
                <p>
                  Today, we continue to pursue our founding vision, welcoming all who seek to 
                  know God more deeply and walk in His purpose for their lives.
                </p>
              </div>
            </div>
            <div className="bg-muted rounded-xl p-8 min-h-[400px] flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-accent" />
                </div>
                <p className="text-muted-foreground text-sm">Church Photo Placeholder</p>
                <p className="text-muted-foreground/60 text-xs mt-2">Add your church community photo here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Beliefs */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">What We Believe</p>
            <h2 className="text-3xl md:text-4xl text-primary mb-6">
              Our Core Beliefs
            </h2>
            <p className="text-muted-foreground text-lg">
              Our faith is grounded in the timeless truths of Scripture and the transforming 
              power of the Gospel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'The Bible',
                description: 'We believe the Bible is the inspired, infallible Word of God and the ultimate authority for faith and practice.',
              },
              {
                title: 'God',
                description: 'We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit.',
              },
              {
                title: 'Jesus Christ',
                description: 'We believe Jesus Christ is the Son of God, fully divine and fully human, who died for our sins and rose again.',
              },
              {
                title: 'Salvation',
                description: 'We believe salvation is by grace alone, through faith alone, in Christ alone.',
              },
              {
                title: 'The Church',
                description: 'We believe the church is the body of Christ, called to worship, fellowship, and share the Gospel.',
              },
              {
                title: 'Eternal Life',
                description: 'We believe in the resurrection of the dead and eternal life with God for all who believe in Christ.',
              },
            ].map((belief, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl text-primary font-serif mb-3">{belief.title}</h3>
                <p className="text-muted-foreground">{belief.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Our Values</p>
            <h2 className="text-3xl md:text-4xl text-primary mb-6">
              What Guides Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: 'Biblical Foundation',
                description: 'Everything we do is rooted in the truth of God\'s Word, guiding our decisions and direction.',
              },
              {
                icon: Heart,
                title: 'Authentic Love',
                description: 'We strive to love God and love others genuinely, creating a community of acceptance and care.',
              },
              {
                icon: Target,
                title: 'Purposeful Growth',
                description: 'We are committed to helping every person discover and fulfill their God-given purpose.',
              },
            ].map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl text-primary font-serif mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Our Leadership</p>
            <h2 className="text-3xl md:text-4xl text-white mb-6">
              Meet Our Team
            </h2>
            <p className="text-white/70 text-lg">
              Our dedicated leaders are committed to serving our congregation and community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Pastor Name',
                role: 'Senior Pastor',
                bio: 'Leading our congregation with wisdom and compassion for over 10 years.',
              },
              {
                name: 'Associate Name',
                role: 'Associate Pastor',
                bio: 'Dedicated to discipleship, small groups, and pastoral care.',
              },
              {
                name: 'Worship Leader Name',
                role: 'Worship Director',
                bio: 'Leading our congregation in worship and overseeing our music ministry.',
              },
            ].map((leader, index) => (
              <div key={index} className="bg-primary-dark rounded-xl p-6 text-center">
                <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-12 h-12 text-accent" />
                </div>
                <h3 className="text-xl text-white font-serif mb-1">{leader.name}</h3>
                <p className="text-accent text-sm mb-3">{leader.role}</p>
                <p className="text-white/70 text-sm">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-accent">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl text-primary mb-6">
            We Would Love to Meet You
          </h2>
          <p className="text-primary/80 text-lg max-w-2xl mx-auto mb-8">
            Whether you're new to faith or looking for a church family, there's a place for you here.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-200">
            Plan Your Visit
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
