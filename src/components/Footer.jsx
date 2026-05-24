import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-amber-100 bg-white/50">
      <div className="max-w-5xl mx-auto px-4 py-8 text-center">
        <p className="text-warm-gray text-sm flex items-center justify-center gap-1">
          Made with <Heart className="w-4 h-4 text-coral fill-coral" /> by 装杯王 &copy; {new Date().getFullYear()}
        </p>
        <p className="text-warm-gray/50 text-xs mt-1">
          图书情报专硕 · 山西医科大学
        </p>
      </div>
    </footer>
  )
}
