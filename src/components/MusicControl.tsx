import { useRef, useState } from 'react'
import { Music2, Pause, Volume2, VolumeX, X } from 'lucide-react'
import piano from '../assets/piano.mp3'

export default function MusicControl() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState(false)

  async function playPause() {
    const track = audio.current
    if (!track) return
    if (!track.paused) {
      track.pause()
      return
    }
    setError(false)
    try {
      if (!track.src) track.src = piano
      if (track.error) track.load()
      track.volume = 0.38
      await track.play()
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === 'AbortError') return
      setPlaying(false)
      setError(true)
    }
  }

  const label = playing ? 'Pause music' : 'Play music'
  const volumeLabel = muted ? 'Unmute music' : 'Mute music'
  return (
    <>
      <audio ref={audio} preload="none" loop muted={muted}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setError(true) }} />
      <button type="button" className="icon-button" title={label} aria-label={label} onClick={playPause}>
        {playing ? <Pause size={18} fill="currentColor" /> : <Music2 size={20} />}
      </button>
      {(playing || muted) && (
        <button type="button" className="icon-button" aria-label={volumeLabel} title={volumeLabel}
          onClick={() => setMuted(value => !value)}>
          {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
        </button>
      )}
      {error && (
        <div className="audio-error">
          <p role="status">The piano couldn’t play here.</p>
          <a href={piano} download="For-Aarya.mp3" className="underline">Download the music</a>
          <button aria-label="Dismiss audio notice" onClick={() => setError(false)}><X size={18} /></button>
        </div>
      )}
    </>
  )
}
