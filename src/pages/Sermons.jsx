import { useState } from 'react'
import { Play, Calendar, User, BookOpen, Search, ExternalLink } from 'lucide-react'

const sermons = [
  {
    id: 1,
    title: 'Walking in Faith: Trusting God\'s Plan',
    speaker: 'Pastor Name',
    date: 'March 17, 2024',
    series: 'Faith Series',
    scripture: 'Proverbs 3:5-6',
    description: 'Discover what it means to truly trust in God\'s plan for your life, even when the path ahead seems uncertain.',
    videoUrl: '#',
  },
  {
    id: 2,
    title: 'The Power of Prayer',
    speaker: 'Pastor Name',
    date: 'March 10, 2024',
    series: 'Faith Series',
    scripture: 'Matthew 6:5-13',
    description: 'Learn how prayer can transform your relationship with God and impact every area of your life.',
    videoUrl: '#',
  },
  {
    id: 3,
    title: 'Finding Purpose in Christ',
    speaker: 'Associate Pastor',
    date: 'March 3, 2024',
    series: 'Purpose Series',
    scripture: 'Ephesians 2:10',
    description: 'Explore how God has uniquely created you for a purpose and how to discover your calling.',
    videoUrl: '#',
  },
  {
    id: 4,
    title: 'Living with Hope',
    speaker: 'Pastor Name',
    date: 'February 25, 2024',
    series: 'Hope Series',
    scripture: 'Romans 15:13',
    description: 'In challenging times, discover the unwavering hope we have in Christ.',
    videoUrl: '#',
  },
  {
    id: 5,
    title: 'The Heart of Worship',
    speaker: 'Pastor Name',
    date: 'February 18, 2024',
    series: 'Worship Series',
    scripture: 'John 4:23-24',
    description: 'Understanding true worship and how it transforms our relationship with God.',
    videoUrl: '#',
  },
  {
    id: 6,
    title: 'Community and Connection',
    speaker: 'Associate Pastor',
    date: 'February 11, 2024',
    series: 'Community Series',
    scripture: 'Hebrews 10:24-25',
    description: 'Why community matters and how we can build meaningful connections in the body of Christ.',
    videoUrl: '#',
  },
]

const series = ['All Series', 'Faith Series', 'Purpose Series', 'Hope Series', 'Worship Series', 'Community Series']

function Sermons() {
  const [activeSeries, setActiveSeries] = useState('All Series')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSermons = sermons.filter(sermon => {
    const matchesSeries = activeSeries === 'All Series' || sermon.series === activeSeries
    const matchesSearch = sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sermon.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sermon.scripture.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSeries && matchesSearch
  })

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container-custom px-4 md:px-8">
          <div className="max-w-3xl">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">Sermons</p>
            <h1 className="text-4xl md:text-5xl text-white mb-6">
              Messages from God's Word
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Explore our library of sermons and messages. Whether you missed a Sunday 
              or want to revisit a message, you'll find encouragement and teaching here.
            </p>
          </div>
        </div>
      </section>

      {/* Latest Sermon Featured */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="bg-primary-dark rounded-xl aspect-video flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-10 h-10 text-accent" />
                </div>
                <p className="text-white/60 text-sm">Latest Sermon Video</p>
                <p className="text-white/40 text-xs mt-2">Embed your sermon video here</p>
              </div>
            </div>
            <div>
              <p className="text-accent font-medium tracking-wider uppercase mb-2">Latest Message</p>
              <h2 className="text-3xl text-primary font-serif mb-4">{sermons[0].title}</h2>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-accent" />
                  <span>{sermons[0].speaker}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span>{sermons[0].date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-accent" />
                  <span>{sermons[0].scripture}</span>
                </div>
              </div>
              <p className="text-muted-foreground mb-6">{sermons[0].description}</p>
              <button className="btn-primary">
                Watch Now
                <Play className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sermon Library */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <h2 className="text-2xl text-primary font-serif">Sermon Library</h2>
            
            {/* Search */}
            <div className="relative w-full md:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search sermons..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>
          </div>

          {/* Series Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {series.map((s) => (
              <button
                key={s}
                onClick={() => setActiveSeries(s)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  activeSeries === s
                    ? 'bg-primary text-white'
                    : 'bg-muted text-muted-foreground hover:bg-primary/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Sermons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSermons.map((sermon) => (
              <div
                key={sermon.id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="bg-primary-dark aspect-video flex items-center justify-center relative group cursor-pointer">
                  <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                    <Play className="w-7 h-7 text-accent group-hover:text-primary transition-colors duration-300" />
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-accent text-xs font-medium uppercase tracking-wider mb-2">
                    {sermon.series}
                  </p>
                  <h3 className="text-lg text-primary font-serif mb-2">{sermon.title}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{sermon.speaker}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{sermon.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-accent">
                    <BookOpen className="w-3 h-3" />
                    <span>{sermon.scripture}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredSermons.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No sermons found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* External Links */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-accent font-medium tracking-wider uppercase mb-4">More Ways to Listen</p>
            <h2 className="text-3xl md:text-4xl text-white mb-6">
              Subscribe and Stay Connected
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Access our sermons wherever you are. Subscribe to our podcast or follow us 
              on YouTube to never miss a message.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="YOUR_YOUTUBE_CHANNEL"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                YouTube Channel
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
              <a
                href="YOUR_PODCAST_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-white"
              >
                Podcast
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
            <p className="text-white/40 text-xs mt-4">
              Replace the links above with your actual YouTube and podcast URLs
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Sermons
