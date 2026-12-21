export default function SlideProgress({ index, barRef }) {
  return (
    <div className="flex items-center gap-6">
      <div className="w-[225px] max-w-[30vw] h-[3px] bg-white/[0.35] overflow-hidden">
        <div
          ref={barRef}
          className="w-full h-full bg-white origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  )
}
