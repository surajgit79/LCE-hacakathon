import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, ExternalLink } from 'lucide-react'
import { searchYouTube } from '../../services/api'

const YouTubeTab = ({ subject, grade, topic }) => {
  const [query, setQuery] = useState(`${topic} ${subject} ${grade} explained`)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    handleSearch()
  }, [])

  const handleSearch = async () => {
    if (!query.trim()) return
    setLoading(true)
    try {
      const { data } = await searchYouTube(query)
      setVideos(data || [])
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="max-w-5xl">
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search for educational videos..."
          className="flex-1 bg-bg-secondary border border-border rounded-xl px-4 py-3 text-text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none"
        />
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSearch}
          disabled={loading}
          className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl font-medium disabled:opacity-50"
        >
          <Search className="w-4 h-4" />
          Search
        </motion.button>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-bg-card border border-border rounded-xl p-4 animate-pulse">
              <div className="aspect-video bg-bg-secondary rounded-lg mb-3" />
              <div className="h-4 bg-bg-secondary rounded w-3/4 mb-2" />
              <div className="h-3 bg-bg-secondary rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : videos.length > 0 ? (
        <motion.div 
          className="grid md:grid-cols-2 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {videos.map((video, i) => (
            <motion.a
              key={video.video_id}
              href={`https://youtube.com/watch?v=${video.video_id}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="bg-bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all group"
            >
              <div className="relative aspect-video bg-bg-secondary">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-text-primary line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-text-secondary text-sm mb-1">{video.channel}</p>
                <p className="text-text-disabled text-xs">{video.view_count}</p>
                {video.description_snippet && (
                  <p className="text-text-disabled text-sm mt-2 line-clamp-2">{video.description_snippet}</p>
                )}
              </div>
            </motion.a>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-12 text-text-disabled">
          <p>No videos found. Try a different search term.</p>
        </div>
      )}
    </div>
  )
}

export default YouTubeTab
