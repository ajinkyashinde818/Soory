import { Children, useRef, type ReactNode } from 'react'
import { useInView } from 'framer-motion'
import { Feather, Heart } from 'lucide-react'
import Envelope from './Envelope'

interface LetterProps {
  heading: string
  children: ReactNode
  final?: boolean
  still: boolean
}

export default function LetterCard({ heading, children, final, still }: LetterProps) {
  const end = useRef<HTMLDivElement>(null)
  const visible = useInView(end, { once: true, amount: 0.5 })
  return (
    <article className="stationery">
      <Feather aria-hidden="true" className="quill mx-auto" size={28} strokeWidth={1.45} />
      <h1>{heading}</h1>
      <div className="handwriting">
        {Children.map(children, (paragraph, i) =>
          <div style={{ animationDelay: Math.min(i * 0.14, 0.95) + 's' }}>
            {paragraph}
          </div>
        )}
      </div>
      <div className="letter-end" ref={end} aria-hidden="true">
        {final && <Envelope state={visible && !still ? 'closing' : 'sealed'} />}
        <Heart className={final && visible ? 'heart-farewell' : 'small-heart'}
          size={23} fill="currentColor" stroke="none" />
      </div>
    </article>
  )
}
