import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllPosts } from '../utils/posts'
import BlogCard from '../components/BlogCard'

export default function BlogList() {
  const [posts, setPosts] = useState([])
  const [allTags, setAllTags] = useState([])
  const [activeTag, setActiveTag] = useState(null)

  useEffect(() => {
    const all = getAllPosts()
    setPosts(all)
    const tags = [...new Set(all.flatMap(p => p.tags || []))]
    setAllTags(tags)
  }, [])

  const filtered = activeTag
    ? posts.filter(p => p.tags?.includes(activeTag))
    : posts

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-deep-brown mb-2">博客文章</h1>
        <p className="text-warm-gray">记录学习与思考</p>
      </div>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveTag(null)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
              activeTag === null
                ? 'bg-bright-orange text-white'
                : 'bg-amber-100 text-deep-brown hover:bg-amber-200'
            }`}
          >
            全部
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                tag === activeTag
                  ? 'bg-teal-pop text-white'
                  : 'bg-teal-pop/10 text-teal-pop hover:bg-teal-pop/20'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-warm-gray">
          暂无文章
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map(post => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
