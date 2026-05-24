import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getPostContent } from '../utils/posts'
import { getPostMeta } from '../utils/posts'

export default function BlogPost() {
  const { slug } = useParams()
  const [meta, setMeta] = useState(null)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const m = getPostMeta(slug)
    const c = getPostContent(slug)
    setMeta(m)
    setContent(c)
    setLoading(false)
  }, [slug])

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-warm-gray">
        加载中...
      </div>
    )
  }

  if (!meta) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-warm-gray mb-4">文章未找到</p>
        <Link to="/blog" className="text-bright-orange hover:underline">返回博客列表</Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-warm-gray hover:text-bright-orange transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> 返回博客
      </Link>

      <article>
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-deep-brown mb-4 leading-tight">
            {meta.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-warm-gray/70">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {meta.date}
            </span>
            {meta.readingTime && (
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {meta.readingTime}
              </span>
            )}
          </div>
          {meta.tags && (
            <div className="flex flex-wrap gap-2 mt-4">
              {meta.tags.map(tag => (
                <span key={tag} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-pop/10 text-teal-pop">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="article-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  )
}
