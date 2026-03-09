import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, ExternalLink, Youtube } from 'lucide-react'
import { searchYouTube } from '../../services/api'

const YouTubePanel = ({ subject, grade, topic }) => {
  const [query, setQuery] = useState('')
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  useEffect(() => {
    if (topic) {
      setQuery(topic)
      handleSearch(topic)
    }
  }, [topic])

  const handleSearch = async (searchQuery = query) => {
    if (!searchQuery.trim()) return
    setLoading(true)
    try {
      const { data } = await searchYouTube(searchQuery)
      setVideos(data || [])
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="pb-3 border-b border-border mb-3">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-text-primary flex items-center gap-2">
            <Youtube className="w-4 h-4 text-red-500" />
            Related Videos
          </h3>
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="text-text-secondary hover:text-text-primary"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
        {isSearchOpen && (
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search videos..."
              className="flex-1 bg-bg-secondary rounded-lg px-3 py-1.5 text-sm text-text-primary focus:border-primary outline-none"
            />
            <button
              onClick={handleSearch}
              className="bg-primary text-white px-3 py-1.5 rounded-lg text-sm"
            >
              Search
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-bg-card rounded-xl p-3 animate-pulse">
                <div className="aspect-video bg-bg-secondary rounded-lg mb-2" />
                <div className="h-3 bg-bg-secondary rounded w-3/4 mb-1" />
                <div className="h-2 bg-bg-secondary rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : videos.length > 0 ? (
          videos.slice(0, 6).map((video, i) => (
            <motion.a
              key={video.video_id}
              href={`https://youtube.com/watch?v=${video.video_id}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="block bg-bg-card rounded-xl overflow-hidden hover:bg-bg-hover transition-all group"
            >
              <div className="relative aspect-video bg-bg-secondary">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
                  {video.duration}
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-text-primary text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-text-disabled text-xs">{video.channel}</p>
                  <ExternalLink className="w-3 h-3 text-text-disabled" />
                </div>
              </div>
            </motion.a>
          ))
        ) : (
          <div className="text-center py-8 text-text-disabled">
            <Youtube className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No videos found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default YouTubePanel
