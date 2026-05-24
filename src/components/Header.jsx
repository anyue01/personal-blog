import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const linkClass = (path) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      pathname === path
        ? 'bg-bright-orange text-white'
        : 'text-deep-brown hover:bg-bright-orange/10'
    }`

  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-amber-100">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-black text-deep-brown hover:text-bright-orange transition-colors">
          <Sun className="w-7 h-7 text-golden" strokeWidth={2.5} />
          装杯王的博客
        </Link>

        <nav className="hidden sm:flex items-center gap-1">
          <Link to="/" className={linkClass('/')}>首页</Link>
          <Link to="/blog" className={linkClass('/blog')}>博客</Link>
        </nav>

        <button
          className="sm:hidden p-2 rounded-lg hover:bg-amber-50"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="sm:hidden border-t border-amber-100 bg-white px-4 py-3 flex flex-col gap-1">
          <Link to="/" onClick={() => setOpen(false)} className={linkClass('/')}>首页</Link>
          <Link to="/blog" onClick={() => setOpen(false)} className={linkClass('/blog')}>博客</Link>
        </div>
      )}
    </header>
  )
}
