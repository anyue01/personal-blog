import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, GraduationCap, MapPin, ChevronDown } from 'lucide-react'
import { getAllPosts } from '../utils/posts'
import BlogCard from '../components/BlogCard'

export default function Home() {
  const [latestPosts, setLatestPosts] = useState([])

  useEffect(() => {
    setLatestPosts(getAllPosts().slice(0, 3))
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sunset via-golden to-coral opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.3)_0%,transparent_60%)]" />
        {/* Decorative circles */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-white/10 rounded-full blur-2xl" />

        <div className="relative max-w-5xl mx-auto px-4 py-20 md:py-28">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Avatar */}
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-white/90 flex items-center justify-center shadow-xl flex-shrink-0 border-4 border-white">
              <span className="text-5xl md:text-6xl">📚</span>
            </div>

            <div className="text-center md:text-left text-white">
              <h1 className="text-3xl md:text-5xl font-black mb-3 drop-shadow-sm">
                装杯王
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-4 font-medium">
                保持好奇，保持记录。
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start text-sm">
                <span className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <GraduationCap className="w-4 h-4" />
                  图书情报 专硕
                </span>
                <span className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <MapPin className="w-4 h-4" />
                  山西医科大学
                </span>
                <span className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <BookOpen className="w-4 h-4" />
                  信息管理 · 文献学
                </span>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce text-white/60">
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-brown mb-1">最新文章</h2>
            <p className="text-warm-gray text-sm">近期的一些学习与记录</p>
          </div>
          <Link
            to="/blog"
            className="flex items-center gap-1.5 text-bright-orange font-medium hover:text-sunset transition-colors"
          >
            查看全部 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-amber-100">
            <BookOpen className="w-12 h-12 text-amber-200 mx-auto mb-4" />
            <p className="text-warm-gray">还没有文章，敬请期待</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
