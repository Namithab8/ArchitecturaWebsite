import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function ExploreProjects() {
  return (
    <Link
      to="/projects"
      className="group absolute z-30 left-6 top-[81%] flex items-center gap-5"
    >
      <span className="w-[68px] h-[68px] rounded-full border border-white flex items-center justify-center transition-all duration-500 group-hover:bg-white shrink-0">
        <ArrowUpRight
          size={24}
          strokeWidth={1.5}
          className="text-white transition-all duration-500 group-hover:text-black"
        />
      </span>
    </Link>
  )
}
