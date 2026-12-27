import { useState, useSyncExternalStore } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Navigate, useLocation } from 'react-router'
import { chapters } from './chapters'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import FloatingHearts from './components/FloatingHearts'
import PetalAnimation from './components/PetalAnimation'
import Welcome from './pages/Welcome'
import Apology from './pages/Apology'
import Gifts from './pages/Gifts'
import Bracelet from './pages/Bracelet'
import Diary from './pages/Diary'
import Friendship from './pages/Friendship'
import FreshStart from './pages/FreshStart'
import FinalLetter from './pages/FinalLetter'

const pages = [Welcome, Apology, Gifts, Bracelet, Diary, Friendship, FreshStart, FinalLetter]
const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(onChange: () => void) {
  preference.addEventListener('change', onChange)
  return () => preference.removeEventListener('change', onChange)
}

export default function App() {
  const { pathname } = useLocation()
  const index = chapters.findIndex(chapter => chapter.path === pathname)
  const systemReduced = useSyncExternalStore(subscribe, () => preference.matches)
  const [paused, setPaused] = useState(false)
  const still = paused || systemReduced
  const Page = pages[index]
  if (!Page) return <Navigate to="/" replace />

  return (
    <MotionConfig reducedMotion={still ? 'always' : 'never'}>
      <div id="journal" className={still ? 'still' : ''} data-page={pathname.slice(1) || 'welcome'}>
        <a className="skip-link" href="#reading" onClick={event => {
          event.preventDefault()
          document.querySelector('main')?.focus()
        }}>Skip to the letter</a>
        <div className="scenery" aria-hidden="true">
          <FloatingHearts />
          <PetalAnimation />
        </div>
        <Navbar index={index} still={still} systemReduced={systemReduced}
          toggle={() => setPaused(value => !value)} />
        <AnimatePresence mode="wait">
          <PageTransition key={pathname} index={index} still={still}>
            <Page still={still} />
          </PageTransition>
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
