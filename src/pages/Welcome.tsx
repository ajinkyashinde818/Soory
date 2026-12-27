import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowRight, Heart, Mail } from 'lucide-react'
import { useIsPresent } from 'framer-motion'
import Envelope from '../components/Envelope'
import heart from '../assets/rose-heart.svg'
import { chapters } from '../chapters'

export default function Welcome({ still }: { still: boolean }) {
  const navigate = useNavigate()
  const present = useIsPresent()
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    if (!opening || !present) return
    const timer = window.setTimeout(() => navigate('/apology'), still ? 0 : 1450)
    return () => window.clearTimeout(timer)
  }, [navigate, opening, still, present])

  return (
    <section className="welcome flex flex-col items-center justify-center text-center">
      <div className="welcome-scene">
        <span className="glint" /><span className="glint" />
        <span className="glint" /><span className="glint" />
        <Envelope state={opening ? 'opening' : 'sealed'} />
      </div>
      <h1 className="greeting">Hey Aarya<span className="ellipsis">...</span> <img className="rose-heart" src={heart} alt="❤️" /></h1>
      <p>I made something small, just to say something I should have said properly.</p>
      <button className="open-letter inline-flex items-center justify-center"
        aria-label="Open My Little Letter 💌" onClick={() => setOpening(true)} disabled={opening}>
        <span className="mail-icon"><Mail size={22} strokeWidth={1.65} /><Heart size={10} fill="currentColor" /></span>
        Open My Little Letter
        <ArrowRight size={20} strokeWidth={1.8} />
      </button>
      <nav className="chapter-dots flex items-center justify-center" aria-label="Jump to a chapter">
        {chapters.map(({ label, path }, i) =>
          <Link key={path} to={path} aria-current={i === 0 ? 'page' : undefined}
            aria-label={label} title={label}>
            {i === 0 ? <Heart size={16} strokeWidth={0} fill="currentColor" /> : <span />}
          </Link>
        )}
      </nav>
    </section>
  )
}
