import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Heart, Menu, Sparkles, X } from 'lucide-react'
import MusicControl from './MusicControl'
import { chapters } from '../chapters'

interface NavbarProps {
  index: number
  still: boolean
  systemReduced: boolean
  toggle: () => void
}

export default function Navbar({ index, still, systemReduced, toggle }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  const effects = systemReduced ? 'Animations off in device settings' :
    still ? 'Enable animations' : 'Disable animations'

  return (
    <header className="masthead" ref={header}>
      <div role="progressbar" aria-label="Reading progress" aria-valuemin={1}
        aria-valuemax={chapters.length} aria-valuenow={index + 1} className="progress-track">
        <div style={{ transform: `scaleX(${(index + 1) / chapters.length})` }} />
      </div>
      <div className="masthead-inner">
        <Link className="wordmark" to="/" onClick={() => setOpen(false)}>
          For Aarya <Heart size={18} strokeWidth={2.2} aria-hidden="true" />
        </Link>
        <div className="utilities flex items-center justify-end">
          <MusicControl />
          <button className="icon-button" type="button" title={effects}
            aria-label={effects} onClick={toggle} disabled={systemReduced}>
            <Sparkles size={20} />
            {still && <span className="disabled-slash" />}
          </button>
          <button ref={menuButton} type="button" className="menu-trigger icon-button"
            aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="chapter-menu" onClick={() => setOpen(value => !value)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <nav id="chapter-menu" className={open ? 'chapters is-open' : 'chapters'} aria-label="Chapters">
          {chapters.map(({ path, label }, i) => (
            <Link key={path} to={path} aria-current={index === i ? 'page' : undefined}
              onClick={() => setOpen(false)}>
              <span className="menu-number" aria-hidden="true">0{i + 1}</span>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
