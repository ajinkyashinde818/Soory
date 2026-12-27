import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, Heart, RotateCcw } from 'lucide-react'
import { chapters } from '../chapters'

interface TransitionProps {
  children: ReactNode
  index: number
  still: boolean
}

export default function PageTransition({ children, index, still }: TransitionProps) {
  const main = useRef<HTMLElement>(null)
  const prev = chapters[index - 1]
  const next = chapters[index + 1]

  useLayoutEffect(() => {
    document.title = `${chapters[index].label} • For Aarya`
    window.scrollTo({ top: 0, behavior: 'instant' })
    main.current?.focus({ preventScroll: true })
  }, [index])

  return (
    <motion.main ref={main} tabIndex={-1} id="reading" className="page"
      initial={still ? false : { opacity: 0, y: 10, rotateY: -7 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      exit={still ? {} : { opacity: 0, y: -7, rotateY: 9 }}
      transition={{ duration: still ? 0 : 0.34, ease: 'easeOut' }}
      style={{ transformPerspective: 1100 }}>
      {children}
      {prev && (
        <nav aria-label="Turn the page" className="page-turns flex items-center justify-between gap-3">
          <Link to={prev.path}><ArrowLeft size={17} /> {prev.label}</Link>
          <Heart className="page-heart" size={15} fill="currentColor" aria-hidden="true" />
          {next ? <Link to={next.path}>{next.label} <ArrowRight size={17} /></Link> :
            <Link to="/">Welcome <RotateCcw size={16} /></Link>}
        </nav>
      )}
    </motion.main>
  )
}
