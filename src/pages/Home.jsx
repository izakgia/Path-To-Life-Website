import { Link } from 'react-router-dom'
import { Calendar, BookOpen, Heart, Users, ArrowRight, Clock, MapPin } from 'lucide-react'

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-primary min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-primary opacity-90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23c9a84c\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        
        <div className="container-custom relative z-10 px-4 md:px-8 py-20">
          <div className="max-w-3xl">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Welcome to Path To Life Ministry</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Discover Your Path to Eternal Life
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
              Join our welcoming community as we grow together in faith, share God's love, 
              and walk the path He has set before us.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/about" className="btn-primary">
                Learn More About Us
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link to="/contact" className="btn-outline-white">
                Plan Your Visit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Times Banner */}
      <section className="bg-accent py-6">
        <div className="container-custom px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-primary">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6" />
              <div>
                <p className="font-semibold">Sunday Worship</p>
                <p className="text-sm">10:00 AM</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-primary/20" />
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6" />
              <div>
                <p className="font-semibold">Wednesday Bible Study</p>
                <p className="text-sm">7:00 PM</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-primary/20" />
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6" />
              <div>
                <p className="font-semibold">123 Faith Avenue</p>
                <p className="text-sm">Your City, ST 12345</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Our Mission</p>
            <h2 className="text-3xl md:text-4xl text-primary mb-6">
              Growing Together in Faith and Love
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              At Path To Life Ministry, we are committed to creating a community where everyone 
              can experience God's transforming love, grow in their faith, and find their purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: BookOpen,
                title: 'Biblical Teaching',
                description: 'Sound doctrine rooted in Scripture to guide your spiritual journey.',
              },
              {
                icon: Users,
                title: 'Community',
                description: 'A welcoming family where you belong and can build lasting relationships.',
              },
              {
                icon: Heart,
                title: 'Service',
                description: 'Opportunities to serve others and share God\'s love in practical ways.',
              },
              {
                icon: Calendar,
                title: 'Discipleship',
                description: 'Programs designed to help you grow deeper in your walk with Christ.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group p-6 bg-muted rounded-xl hover:bg-primary transition-colors duration-300"
              >
                <div className="w-14 h-14 bg-accent/10 group-hover:bg-accent rounded-lg flex items-center justify-center mb-4 transition-colors duration-300">
                  <item.icon className="w-7 h-7 text-accent group-hover:text-primary transition-colors duration-300" />
                </div>
                <h3 className="text-xl text-primary group-hover:text-white font-serif mb-2 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-white/80 transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <p className="text-accent font-medium tracking-wider uppercase mb-2">What's Happening</p>
              <h2 className="text-3xl md:text-4xl text-primary">Upcoming Events</h2>
            </div>
            <Link to="/events" className="btn-secondary">
              View All Events
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                date: 'Every Sunday',
                time: '10:00 AM',
                title: 'Sunday Worship Service',
                description: 'Join us for worship, teaching, and fellowship every Sunday morning.',
              },
              {
                date: 'Every Wednesday',
                time: '7:00 PM',
                title: 'Midweek Bible Study',
                description: 'Dive deeper into God\'s Word with our midweek study sessions.',
              },
              {
                date: 'First Saturday',
                time: '9:00 AM',
                title: 'Community Outreach',
                description: 'Serve our local community and share the love of Christ.',
              },
            ].map((event, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="bg-primary p-4">
                  <p className="text-accent font-semibold">{event.date}</p>
                  <p className="text-white/80 text-sm">{event.time}</p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl text-primary font-serif mb-2">{event.title}</h3>
                  <p className="text-muted-foreground">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Sermon */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent font-medium tracking-wider uppercase mb-4">Latest Message</p>
              <h2 className="text-3xl md:text-4xl text-white mb-6">
                Walking in Faith: Trusting God's Plan
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                In this week's message, we explore what it means to truly trust in God's plan 
                for our lives, even when the path ahead seems uncertain. Discover how faith 
                can transform your perspective and bring peace to your journey.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/sermons" className="btn-primary">
                  Watch Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/sermons" className="btn-outline-white">
                  Browse All Sermons
                </Link>
              </div>
            </div>
            <div className="bg-primary-dark rounded-xl p-8 flex items-center justify-center min-h-[300px]">
              <div className="text-center">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-10 h-10 text-accent" />
                </div>
                <p className="text-white/60 text-sm">Sermon Video Placeholder</p>
                <p className="text-white/40 text-xs mt-2">Embed your sermon video here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-accent">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl text-primary mb-6">
            Ready to Take the Next Step?
          </h2>
          <p className="text-primary/80 text-lg max-w-2xl mx-auto mb-8">
            Whether you're exploring faith for the first time or looking for a church family, 
            we'd love to meet you. Plan your visit today and discover how Path To Life Ministry 
            can be part of your spiritual journey.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-200">
              Plan Your Visit
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/prayer-requests" className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors duration-200">
              Submit a Prayer Request
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
