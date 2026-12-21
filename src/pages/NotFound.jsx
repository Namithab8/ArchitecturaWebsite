import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Reveal } from '../components/Reveal'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <Reveal className="text-center">
        <p className="font-serif text-[10rem] md:text-[14rem] leading-none text-stone font-light">404</p>
        <h1 className="font-serif text-3xl md:text-4xl font-light -mt-6 mb-8">This page has wandered off</h1>
        <Link
          to="/"
          className="inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase border border-ink/40 px-8 py-4 hover:bg-ink hover:text-cream transition-colors duration-500"
        >
          <ArrowLeft size={14} /> Back Home
        </Link>
      </Reveal>
    </div>
  )
}
