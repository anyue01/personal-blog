export default function TagBadge({ tag, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition-all ${
        active
          ? 'bg-teal-pop text-white'
          : 'bg-teal-pop/10 text-teal-pop hover:bg-teal-pop/20'
      }`}
    >
      {tag}
    </button>
  )
}
