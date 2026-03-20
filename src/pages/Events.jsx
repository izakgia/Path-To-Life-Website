import { useState } from 'react'
import { Calendar, Clock, MapPin, Users, ExternalLink } from 'lucide-react'

const events = [
  {
    id: 1,
    title: 'Sunday Worship Service',
    date: 'Every Sunday',
    time: '10:00 AM',
    location: 'Main Sanctuary',
    description: 'Join us for our weekly worship service featuring praise and worship, prayer, and a message from God\'s Word.',
    recurring: true,
    category: 'worship',
  },
  {
    id: 2,
    title: 'Wednesday Bible Study',
    date: 'Every Wednesday',
    time: '7:00 PM',
    location: 'Fellowship Hall',
    description: 'Dive deeper into Scripture with our midweek Bible study. All ages and Bible knowledge levels welcome.',
    recurring: true,
    category: 'study',
  },
  {
    id: 3,
    title: 'Youth Group',
    date: 'Every Friday',
    time: '6:30 PM',
    location: 'Youth Center',
    description: 'A fun and faith-filled gathering for middle and high school students.',
    recurring: true,
    category: 'youth',
  },
  {
    id: 4,
    title: 'Community Outreach',
    date: 'First Saturday of Each Month',
    time: '9:00 AM',
    location: 'Various Locations',
    description: 'Serve our local community through various outreach projects. Meet at the church to carpool.',
    recurring: true,
    category: 'outreach',
  },
  {
    id: 5,
    title: 'Men\'s Breakfast',
    date: 'Second Saturday of Each Month',
    time: '8:00 AM',
    location: 'Fellowship Hall',
    description: 'Fellowship, food, and faith-building for men of all ages.',
    recurring: true,
    category: 'fellowship',
  },
  {
    id: 6,
    title: 'Women\'s Ministry Meeting',
    date: 'Third Saturday of Each Month',
    time: '10:00 AM',
    location: 'Conference Room',
    description: 'A time for women to connect, study, and support one another in faith.',
    recurring: true,
    category: 'fellowship',
  },
]

const categories = [
  { id: 'all', name: 'All Events' },
  { id: 'worship', name: 'Worship' },
  { id: 'study', name: 'Bible Study' },
  { id: 'youth', name: 'Youth' },
  { id: 'outreach', name: 'Outreach' },
  { id: 'fellowship', name: 'Fellowship' },
]

function Events() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredEvents = activeCategory === 'all'
    ? events
    : events.filter(event => event.category === activeCategory)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Events</p>
            <h1 className="text-4xl md:text-5xl text-white mb-6">
              Upcoming Events
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Stay connected with our church community through worship services, 
              Bible studies, fellowship gatherings, and special events.
            </p>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  activeCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-muted text-muted-foreground hover:bg-primary/10'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="bg-primary p-4">
                  <div className="flex items-center gap-2 text-accent mb-1">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold text-sm">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/80">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{event.time}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl text-primary font-serif mb-3">{event.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{event.description}</p>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendly Integration */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Schedule a Visit</p>
            <h2 className="text-3xl md:text-4xl text-primary mb-6">
              Plan Your Visit
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Want to schedule a time to visit our church or meet with one of our pastors? 
              Use our scheduling tool to find a time that works for you.
            </p>
            
            {/* Calendly Placeholder */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl text-primary font-serif">Schedule an Appointment</h3>
                <p className="text-muted-foreground text-sm max-w-md">
                  Click below to access our scheduling calendar and book a time to visit 
                  or meet with a pastor.
                </p>
                <a
                  href="YOUR_CALENDLY_LINK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Open Scheduling Calendar
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
                <p className="text-muted-foreground/60 text-xs mt-2">
                  Replace YOUR_CALENDLY_LINK with your Calendly URL
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Events CTA */}
      <section className="section-padding bg-accent">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl text-primary mb-6">
            Have Questions About Our Events?
          </h2>
          <p className="text-primary/80 text-lg max-w-2xl mx-auto mb-8">
            We'd love to hear from you! Contact us for more information about any of our 
            events or to get involved.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-200"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}

export default Events
