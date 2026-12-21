export default function ScrollIndicator({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute z-30 left-1/2 -translate-x-1/2 top-[88%] flex flex-col items-center gap-3 group"
      aria-label="Scroll to next section"
    >
      <span className="block w-px h-16 md:h-20 bg-gradient-to-b from-white/80 to-transparent" />
    </button>
  )
}
