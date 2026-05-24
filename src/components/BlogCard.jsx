import { Link } from 'react-router-dom'
import { Calendar, ArrowRight } from 'lucide-react'
import TagBadge from './TagBadge'

export default function BlogCard({ post }) {
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-amber-100">
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags?.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
        <Link to={`/blog/${post.slug}`}>
          <h2 className="text-xl font-bold text-deep-brown mb-2 hover:text-bright-orange transition-colors">
            {post.title}
          </h2>
        </Link>
        <p className="text-warm-gray text-sm mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-warm-gray/70">
            <Calendar className="w-3.5 h-3.5" />
            {post.date}
          </span>
          <Link
            to={`/blog/${post.slug}`}
            className="flex items-center gap-1 text-sm font-medium text-bright-orange hover:text-sunset transition-colors"
          >
            阅读 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}
