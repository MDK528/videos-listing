import { useEffect, useState } from 'react'
import { Eye, ThumbsUp, MessageCircle, Clock } from 'lucide-react';
import { Loader } from './components/Loader';

function App() {
  const [lists, setLists] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('https://api.freeapi.app/api/v1/public/youtube/videos')
      const data = await response.json()
      console.log(data.data.data[0]);
      setLists([...data.data.data])
    } catch (err) {
      setError('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    
  }, [])

  const formatDuration = (duration) => {
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    const hours = match?.[1]?.replace('H', '') ?? '';
    const minutes = match?.[2]?.replace('M', '') ?? '';
    const seconds = match?.[3]?.replace('S', '') ?? '';

    if (hours) return `${hours}:${minutes?.padStart(2, '0')}:${seconds?.padStart(2, '0')}`;
    return `${minutes}:${seconds?.padStart(2, '0')}`;
  };

  const publishDate = (publishedAt) => {

    return new Date(publishedAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } 

  return (

    <div className="min-h-screen py-0 px-4 sm:px-6 lg:px-8">

    <div className="fixed left-0 right-0 top-0 z-20 bg-slate-950/5 flex justify-center backdrop-blur-sm w-full">
          <h1 className="text-3xl font-semibold text-center tracking-tight text-black py-4">
            YouTube Videos Listing
          </h1>
    </div>

      {
        loading ? (<Loader/> ) : (<div className=' grid grid-cols-3 mx-6 my-6 gap-6 mt-20'>
      {
        lists.map((list, i)=> (
      <div key={i} className="max-w-2xl mx-auto">
        <div className="bg-[#ffffffc2] rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <div className="relative overflow-hidden bg-black aspect-video">
            <img
              src={list.items.snippet.thumbnails.high.url}
              alt={list.items.snippet.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />

            <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-white text-sm font-semibold flex items-center gap-1">
              <Clock size={14} />
              {formatDuration(list.items.contentDetails.duration)}
            </div>
          </div>


          <div className="p-6 sm:p-8">

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight text-balance">
              {list.items.snippet.title}
            </h1>


            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 pb-4 border-b border-gray-200">
              <div>
                <p className="text-gray-700 font-semibold text-lg">{list.items.snippet.channelTitle}</p>
                <p className="text-gray-500 text-sm">{ 
                      new Date(list.items.snippet.publishedAt).toLocaleDateString('en-US', {year: 'numeric',month: 'short',day: 'numeric'})
                  }
              </p>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${list.items.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 sm:mt-0 inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition-colors"
              >
                Watch on YouTube
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-200">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                  <Eye size={18} />
                </div>
                <p className="text-2xl font-bold text-gray-900">{parseInt(list.items.statistics.viewCount).toLocaleString()}</p>
                <p className="text-xs text-gray-500">Views</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                  <ThumbsUp size={18} />
                </div>
                <p className="text-2xl font-bold text-gray-900">{parseInt(list.items.statistics.likeCount).toLocaleString()}</p>
                <p className="text-xs text-gray-500">Likes</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                  <MessageCircle size={18} />
                </div>
                <p className="text-2xl font-bold text-gray-900">{parseInt(list.items.statistics.commentCount).toLocaleString()}</p>
                <p className="text-xs text-gray-500">Comments</p>
              </div>
            </div>

            {
              list.items.snippet.description && <div className="mb-6 pb-6 border-b border-gray-200">
              <p className="text-gray-600 text-sm font-semibold mb-3">Description</p>
              <div className="bg-[#659d6782] rounded-lg p-4 text-[oklch(0 0 0)] text-sm leading-relaxed whitespace-pre-wrap">
                {list.items.snippet.description}
              </div>
            </div>
            }
            

            {
              list.items.snippet.tags && <div className="mb-6">
              <p className="text-gray-600 text-sm font-semibold mb-3">Tags</p>
              <div className="flex flex-wrap gap-2">
                {list.items.snippet.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            }
            
            <div className="flex items-center gap-2">
              <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold uppercase">
                {list.items.contentDetails.definition === 'hd' ? '🎬 HD Quality' : 'SD Quality'}
              </span>
            </div>
          </div>
        </div>
      </div>
        ))
      }
        </div>)
      }
    </div>

  )
}


export default App
