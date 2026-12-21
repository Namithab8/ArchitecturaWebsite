export default function SectionDivider({ children, className = '' }) {
  // Fine vertical ruler lines along the top edge, subtle alternating heights
  const lines = Array.from({ length: 90 })
  return (
    <section className={`relative bg-[#F4F1ED] text-[#202020] ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-6 flex items-end justify-between px-0 overflow-hidden pointer-events-none">
        {lines.map((_, i) => (
          <span
            key={i}
            className="block w-px bg-[#202020]/15"
            style={{ height: i % 3 === 0 ? '100%' : i % 3 === 1 ? '55%' : '75%' }}
          />
        ))}
      </div>
      {children}
    </section>
  )
}
